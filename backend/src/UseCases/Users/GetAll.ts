import { GetAllAsync as GetAllRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetAllAsync(): Promise<User[]> {
    return await GetAllRepoAsync();
}