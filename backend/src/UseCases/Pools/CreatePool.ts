import { CreatePoolAsync as CreatePoolRepoAsync, ExistsAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";
import { PoolType } from "../../Entities/Pool.js";
import type { PoolCreatedPayload } from "../../Entities/Payload/PoolCreatedPayload.js";

export async function CreatePoolAsync(payload: PoolCreatedPayload): Promise<void> {
    if (!payload.id) {
        throw new Error("L'ID du pool est requis.");
    }

    if (!payload.name || payload.name.trim() === "") {
        throw new Error("Le nom du pool est requis.");
    }

    if (!Object.values(PoolType).includes(payload.type)) {
        throw new Error("Le type de pool est invalide.");
    }

    const exists = await ExistsAsync(payload.id);
    if (exists) {
        throw new Error(`Le pool avec l'ID ${payload.id} existe déjà.`);
    }

    const pool: Pool = {
        id: payload.id,
        name: payload.name,
        type: payload.type,
        status: payload.status
    };

    await CreatePoolRepoAsync(pool);
}