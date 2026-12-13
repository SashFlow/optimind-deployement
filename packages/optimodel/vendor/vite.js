import { copyFileSync, existsSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';


export function avatarkitVitePlugin() {
    let rootDir;
    return {
        name: 'avatarkit-wasm',
        
        configResolved(config) {
            rootDir = config.root;
        },
        
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url?.endsWith('.wasm')) {
                    res.setHeader('Content-Type', 'application/wasm');
                }
                next();
            });
        },
        
        closeBundle() {
            if (!rootDir)
                return;
            const wasmSourceDir = join(rootDir, 'node_modules/@spatius/avatarkit/dist');
            
            
            
            const wasmJsDest = join(rootDir, 'dist/assets/avatar_core_wasm.js');
            const headersDest = join(rootDir, 'dist/_headers');
            const wasmFiles = existsSync(wasmSourceDir)
                ? readdirSync(wasmSourceDir).filter((f) => f.startsWith('avatar_core_wasm') && f.endsWith('.wasm'))
                : [];
            if (wasmFiles.length === 0) {
                console.warn(`⚠️ [avatarkit] WASM files not found in ${wasmSourceDir}`);
            }
            for (const file of wasmFiles) {
                copyFileSync(join(wasmSourceDir, file), join(rootDir, `dist/assets/${file}`));
                console.log(`✅ [avatarkit] Copied WASM file to dist/assets/${file}`);
            }
            
            if (existsSync(wasmSourceDir)) {
                const files = readdirSync(wasmSourceDir);
                const wasmJsFile = files.find((f) => f.startsWith('avatar_core_wasm') && f.endsWith('.js'));
                if (wasmJsFile) {
                    const wasmJsSource = join(wasmSourceDir, wasmJsFile);
                    copyFileSync(wasmJsSource, wasmJsDest);
                    console.log(`✅ [avatarkit] Copied WASM JS file to dist/assets/avatar_core_wasm.js (from ${wasmJsFile})`);
                }
                else {
                    console.log('ℹ️ [avatarkit] WASM JS file not found (may be handled by Vite):', wasmSourceDir);
                }
            }
            
            const headersContent = '/*.wasm\n  Content-Type: application/wasm\n';
            writeFileSync(headersDest, headersContent);
            console.log('✅ [avatarkit] Created _headers file for Cloudflare Pages');
        },
        
        config() {
            return {
                optimizeDeps: {
                    exclude: ['@spatius/avatarkit']
                },
                assetsInclude: ['**/*.wasm'],
                build: {
                    assetsInlineLimit: 0, 
                    rollupOptions: {
                        output: {
                            assetFileNames: (assetInfo) => {
                                
                                if (assetInfo.name?.endsWith('.wasm')) {
                                    return 'assets/[name][extname]';
                                }
                                
                                return 'assets/[name]-[hash][extname]';
                            }
                        }
                    }
                }
            };
        }
    };
}

export default avatarkitVitePlugin;
