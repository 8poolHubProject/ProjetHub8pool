import { GetUsersWithoutAcceptedTermsAsync as GetUsersRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetUsersWithoutAcceptedTermsAsync(): Promise<User[]> {
    return await GetUsersRepoAsync();
}