import { GetAllAsync as GetAllRepoAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";

export async function GetAllAsync(): Promise<Pool[]> {
    return await GetAllRepoAsync();
}