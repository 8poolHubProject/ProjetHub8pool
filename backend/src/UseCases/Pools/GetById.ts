import { GetByIdAsync as GetByIdRepoAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";

export async function GetByIdAsync(id: number): Promise<Pool | null> {
    if (id === undefined || id === null) {
        throw new Error("L'ID du pool est requis.");
    }

    return await GetByIdRepoAsync(id);
}