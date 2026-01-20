import { GetByTypeAsync as GetByTypeRepoAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";
import { PoolType } from "../../Entities/Pool.js";

export async function GetByTypeAsync(type: PoolType): Promise<Pool[]> {
    if (!Object.values(PoolType).includes(type)) {
        throw new Error("Le type de pool est invalide.");
    }

    return await GetByTypeRepoAsync(type);
}