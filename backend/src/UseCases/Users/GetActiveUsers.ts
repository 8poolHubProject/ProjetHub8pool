import { GetActiveUsersAsync as GetActiveUsersRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetActiveUsersAsync(): Promise<User[]> {
    return await GetActiveUsersRepoAsync();
}