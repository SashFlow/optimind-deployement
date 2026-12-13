

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFileSync, readFileSync, readdirSync, mkdirSync, copyFileSync, existsSync, } from 'fs';



const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const sdkDir = __dirname;
const sdkDistDir = join(sdkDir, 'dist');




function createLoaderCode(wasmPublicPath) {
    return `module.exports = function(source) {
  // Match the directory expression, not Emscripten's mangled variable names.
  var pattern = /new\\s+URL\\(\\s*(["'])\\.\\1\\s*,\\s*(?:[A-Za-z_$][\\w$]*|import\\s*\\.\\s*meta\\s*\\.\\s*url)\\s*\\)\\s*\\.\\s*href/g;
  var result = source.replace(pattern, function() { return ${JSON.stringify(JSON.stringify(wasmPublicPath))}; });
  if (result === source) {
    throw new Error('[avatarkit] Cannot rewrite WASM directory in ' + this.resourcePath + '. The SDK Next.js loader is incompatible with this WASM glue.');
  }
  return result;
}
`;
}
function ensureLoader(wasmPublicPath) {
    const cacheDir = join(sdkDir, '.cache');
    const loaderPath = join(cacheDir, 'wasm-script-dir-loader.cjs');
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(loaderPath, createLoaderCode(wasmPublicPath));
    return loaderPath;
}


function copyWasmToPublic(projectDir) {
    const publicWasmDir = join(projectDir, 'public', '_avatarkit');
    mkdirSync(publicWasmDir, { recursive: true });
    try {
        const files = readdirSync(sdkDistDir);
        for (const file of files) {
            if (file.startsWith('avatar_core_wasm') && file.endsWith('.wasm')) {
                const src = join(sdkDistDir, file);
                const dest = join(publicWasmDir, file);
                copyFileSync(src, dest);
            }
        }
    }
    catch (err) {
        console.warn('[avatarkit] Failed to copy WASM files:', err.message);
        console.warn('[avatarkit] SDK dist dir:', sdkDistDir);
    }
}





function copyWorkersToPublic(projectDir) {
    const publicAssetsDir = join(projectDir, 'public', 'assets');
    try {
        const workerDir = join(sdkDistDir, 'assets');
        if (!existsSync(workerDir))
            return;
        mkdirSync(publicAssetsDir, { recursive: true });
        
        
        
        
        const queue = readdirSync(workerDir).filter((file) => file.includes('.worker-') && file.endsWith('.js'));
        const copied = new Set();
        while (queue.length > 0) {
            const file = queue.shift();
            if (copied.has(file))
                continue;
            const src = join(workerDir, file);
            if (!existsSync(src)) {
                console.warn('[avatarkit] Worker chunk missing from dist:', file);
                continue;
            }
            copied.add(file);
            copyFileSync(src, join(publicAssetsDir, file));
            const source = readFileSync(src, 'utf8');
            for (const match of source.matchAll(/from\s*["']\.\/([^"']+)["']/g)) {
                if (!copied.has(match[1]))
                    queue.push(match[1]);
            }
        }
    }
    catch (err) {
        console.warn('[avatarkit] Failed to copy Opus workers:', err.message);
    }
}




class CopyWasmPlugin {
    apply(compiler) {
        compiler.hooks.thisCompilation.tap('AvatarkitCopyWasm', (compilation) => {
            compilation.hooks.processAssets.tap({
                name: 'AvatarkitCopyWasm',
                stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
            }, () => {
                try {
                    const files = readdirSync(sdkDistDir);
                    for (const file of files) {
                        if (file.startsWith('avatar_core_wasm') && file.endsWith('.wasm')) {
                            const content = readFileSync(join(sdkDistDir, file));
                            compilation.emitAsset(`static/chunks/${file}`, new compiler.webpack.sources.RawSource(content));
                        }
                    }
                }
                catch (err) {
                    console.warn('[avatarkit] CopyWasmPlugin error:', err.message);
                }
            });
        });
    }
}





function findProjectRoot() {
    let dir = process.cwd(); 
    const configNames = [
        'next.config.mjs',
        'next.config.js',
        'next.config.ts',
        'next.config.cjs',
    ];
    
    for (const name of configNames) {
        if (existsSync(join(dir, name))) {
            return dir;
        }
    }
    
    let searchDir = sdkDir;
    while (searchDir !== dirname(searchDir)) {
        for (const name of configNames) {
            if (existsSync(join(searchDir, name))) {
                return searchDir;
            }
        }
        searchDir = dirname(searchDir);
    }
    return process.cwd();
}

export function withAvatarkit(nextConfig = {}) {
    const basePath = nextConfig.basePath || '';
    const wasmPublicPath = `${basePath}/_avatarkit/`;
    const loaderPath = ensureLoader(wasmPublicPath);
    const projectRoot = findProjectRoot();
    
    copyWasmToPublic(projectRoot);
    copyWorkersToPublic(projectRoot);
    return {
        ...nextConfig,
        
        turbopack: {
            ...nextConfig.turbopack,
            rules: {
                ...nextConfig.turbopack?.rules,
                '**/avatar_core_wasm*.js': {
                    loaders: [loaderPath],
                    as: '*.js',
                },
            },
        },
        
        webpack: (config, context) => {
            
            if (config.module.generator?.asset?.filename) {
                const filename = config.module.generator.asset.filename;
                delete config.module.generator.asset.filename;
                config.module.generator['asset/resource'] = {
                    ...config.module.generator['asset/resource'],
                    filename,
                };
            }
            
            config.module.rules.push({
                test: /avatar_core_wasm.*\.js$/,
                enforce: 'pre',
                use: [{ loader: loaderPath }],
            });
            
            
            
            
            
            config.module.rules.unshift({
                test: /[\\/]assets[\\/].*\.worker-[^/\\]*\.js$/,
                type: 'javascript/auto',
                use: [],
                parser: { javascript: { worker: false } },
            });
            
            if (!context.isServer) {
                config.plugins.push(new CopyWasmPlugin());
            }
            
            if (typeof nextConfig.webpack === 'function') {
                return nextConfig.webpack(config, context);
            }
            return config;
        },
        
        async headers() {
            const userHeaders = typeof nextConfig.headers === 'function' ? await nextConfig.headers() : [];
            return [
                ...userHeaders,
                {
                    source: '/_avatarkit/:path*.wasm',
                    headers: [{ key: 'Content-Type', value: 'application/wasm' }],
                },
            ];
        },
    };
}
export default withAvatarkit;
