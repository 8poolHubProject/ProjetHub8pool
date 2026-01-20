import { GetByStatusAsync as GetByStatusRepoAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";

export async function GetByStatusAsync(status: boolean): Promise<Pool[]> {
    if (status === undefined || status === null) {
        throw new Error("Le statut est requis.");
    }

    return await GetByStatusRepoAsync(status);
}