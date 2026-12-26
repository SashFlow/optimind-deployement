export type CreateBucketHandler = (
	name: string,
	options?: {
		public?: boolean;
	},
) => Promise<void>;

export type GetSignedUploadUrlHandler = (
	path: string,
	options: {
		bucket: string;
	},
) => Promise<string>;

export type GetSignedUrlHander = (
	path: string,
	options: {
		bucket: string;
		expiresIn?: number;
	},
) => Promise<string>;

export type UploadObjectHandler = (
	path: string,
	body: Uint8Array,
	options: {
		bucket: string;
		contentType?: string;
	},
) => Promise<void>;

export type StorageObjectStream = {
	body: ReadableStream<Uint8Array> | null;
	contentType?: string;
	contentLength?: number;
	contentRange?: string;
	acceptRanges?: string;
	etag?: string;
	status: 200 | 206;
};

export type GetObjectHandler = (
	path: string,
	options: {
		bucket: string;
		range?: string | null;
	},
) => Promise<StorageObjectStream>;
