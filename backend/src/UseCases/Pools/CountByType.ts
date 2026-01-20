import { CountByTypeAsync } from "../../Repositories/PoolRepository.js";
import { PoolType } from "../../Entities/Pool.js";

export async function CountPoolsByTypeAsync(type: PoolType): Promise<number> {
    return await CountByTypeAsync(type);
}
