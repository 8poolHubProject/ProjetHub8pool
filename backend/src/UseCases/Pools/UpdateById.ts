import { UpdateByIdAsync as UpdatePoolRepoAsync } from "../../Repositories/PoolRepository.js";
import { PoolType } from "../../Entities/Pool.js";
import type { PoolUpdatedPayload } from "../../Entities/Payload/PoolUpdatedPayload.js";

export async function UpdateByIdAsync(id: number, payload: PoolUpdatedPayload): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID du pool est requis.");
    }

    if (payload.type !== undefined && !Object.values(PoolType).includes(payload.type)) {
        throw new Error("Le type de pool est invalide.");
    }

    const updated = await UpdatePoolRepoAsync(id, payload);

    if (!updated) {
        throw new Error(`Le pool avec l'ID ${id} est introuvable pour la mise à jour.`);
    }
}