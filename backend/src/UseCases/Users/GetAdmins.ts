import { GetAdminsAsync as GetAdminsRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetAdminsAsync(): Promise<User[]> {
    return await GetAdminsRepoAsync();
}