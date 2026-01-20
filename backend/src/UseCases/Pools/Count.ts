import { CountAsync } from "../../Repositories/PoolRepository.js";

export async function CountPoolsAsync(): Promise<number> {
    return await CountAsync();
}