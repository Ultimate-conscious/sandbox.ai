import { Client } from "minio";
import fs from "fs";
import path from "path";

const minio = new Client({
  endPoint: "localhost",
  port: 9000,
  useSSL: false,
  accessKey: "minioadmin",
  secretKey: "minioadmin",
});
console.log("MinIO client initialized.");
// Uploads a directory recursively to the specified bucket with the given prefix
async function uploadDir(localDir: string, bucket: string, prefix: string) {
    await ensureBucketExists(bucket);
    const absolutePath = path.resolve(localDir);
    const files = fs.readdirSync(absolutePath, { withFileTypes: true });

    for (const file of files) {
        const fullPath = path.join(absolutePath, file.name);
        const objectName = `${prefix}/${file.name}`;

        if (file.isDirectory()) {
            await uploadDir(fullPath, bucket, objectName);
        } else {
            await minio.fPutObject(bucket, objectName, fullPath);
        }
    }
}

async function ensureBucketExists(bucket: string) {
    const exists = await minio.bucketExists(bucket);
    if (!exists) {
        await minio.makeBucket(bucket, "");
    }
}
// Clones a template from the object store to a new project directory
async function cloneTemplate(projectId: string) {
  const objects = [];

  const stream = minio.listObjectsV2(
    "ai-coder",
    "templates/react/v1",
    true
  );

  for await (const obj of stream) {
    objects.push(obj.name);
  }

  for (const name of objects) {
    const dest = name.replace(
      "templates/react/v1",
      `projects/${projectId}`
    );

    await minio.copyObject(
      "ai-coder",
      dest,
      `/${"ai-coder"}/${name}`
    );
  }
}

export { cloneTemplate };

