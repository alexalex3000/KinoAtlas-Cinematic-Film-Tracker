import {
    DeleteObjectCommand,
    PutObjectCommand,
    S3Client,
} from "@aws-sdk/client-s3";
import crypto from "node:crypto";
import path from "node:path";

interface UploadableFile {
    buffer: Buffer;
    mimetype: string;
    originalname: string;
}

class S3Service {
    private client: S3Client | null = null;

    private getConfig() {
        const endpoint = process.env.S3_ENDPOINT || "http://localhost:9000";
        const region = process.env.S3_REGION || "us-east-1";
        const bucket = process.env.S3_BUCKET || "kinoatlas";
        const accessKeyId = process.env.S3_ACCESS_KEY || "minioadmin";
        const secretAccessKey = process.env.S3_SECRET_KEY || "minioadmin";
        const publicUrl = (
            process.env.S3_PUBLIC_URL || `${endpoint}/${bucket}`
        ).replace(/\/+$/, "");

        return { endpoint, region, bucket, accessKeyId, secretAccessKey, publicUrl };
    }

    private getClient() {
        if (!this.client) {
            const { endpoint, region, accessKeyId, secretAccessKey } = this.getConfig();

            this.client = new S3Client({
                endpoint,
                region,
                credentials: {
                    accessKeyId,
                    secretAccessKey,
                },
                forcePathStyle: true,
            });
        }

        return this.client;
    }

    async uploadFile(file: UploadableFile, folder: string): Promise<string> {
        const { bucket, publicUrl } = this.getConfig();
        const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
        const key = `${folder}/${crypto.randomUUID()}${ext}`;

        await this.getClient().send(
            new PutObjectCommand({
                Bucket: bucket,
                Key: key,
                Body: file.buffer,
                ContentType: file.mimetype,
            })
        );

        return `${publicUrl}/${key}`;
    }

    async deleteByUrl(fileUrl: string | null | undefined): Promise<void> {
        if (!fileUrl) return;

        const { bucket, publicUrl } = this.getConfig();
        const prefix = `${publicUrl}/`;

        if (!fileUrl.startsWith(prefix)) return;

        const key = fileUrl.slice(prefix.length);
        if (!key) return;

        await this.getClient().send(
            new DeleteObjectCommand({
                Bucket: bucket,
                Key: key,
            })
        );
    }
}

export const s3Service = new S3Service();