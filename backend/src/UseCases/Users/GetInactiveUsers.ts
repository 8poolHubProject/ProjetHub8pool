import { GetInactiveUsersAsync as GetInactiveUsersRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetInactiveUsersAsync(): Promise<User[]> {
    return await GetInactiveUsersRepoAsync();
}