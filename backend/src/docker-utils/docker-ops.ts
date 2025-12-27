import { docker } from "..";
import { apiResponse } from "../utils";

const IMAGE_NAME = process.env.IMAGE_NAME || "contaier-code:v1";
const NETWORK_NAME = process.env.NETWORK_NAME || "ops_sandbox-net";
const AGENT_PORT = process.env.AGENT_PORT || 3000;
const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || "http://minio:9000";
const MINIO_KEY = process.env.MINIO_KEY
const MINIO_SECRET = process.env.MINIO_SECRET
const WORKSPACE_DIR = process.env.WORKSPACE_DIR || "/workspace";


export async function spawnDockerContainer(name: string) {
    const container = await docker.createContainer({
        name,
        Image: IMAGE_NAME,

        ExposedPorts: {
            [`${AGENT_PORT}/tcp`]: {}
        },

        Env: [
            `PROJECT_ID=${name}`,
            `AGENT_PORT=${AGENT_PORT}`,
            `WORKSPACE_DIR=${WORKSPACE_DIR}`,
            `MINIO_ENDPOINT=${MINIO_ENDPOINT}`,
            `MINIO_KEY=${MINIO_KEY}`,
            `MINIO_SECRET=${MINIO_SECRET}`
        ],

        HostConfig: {
            NetworkMode: NETWORK_NAME,

            // Optional but recommended
            AutoRemove: false,

            // (optional safety limits)
            Memory: 512 * 1024 * 1024, // 512MB
            NanoCpus: 1_000_000_000     // 1 CPU
        }
    });

    await container.start();

    return apiResponse(
        201,
        "Agent container spawned",
        { containerId: container.id, name },
        null
    );
}


export async function removeDockerContainer(name: string) {
    try {
        const container = docker.getContainer(name);
        await container.stop();
        await container.remove();
        return apiResponse(200, `Container ${name} removed successfully`);
    } catch (error) {
        console.error(`Error removing container ${name}:`, error);
        return apiResponse(500, `Failed to remove container ${name}`, null, null);
    }
}