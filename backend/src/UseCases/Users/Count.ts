import { CountAsync as CountRepoAsync } from "../../Repositories/UserRepository.js";

export async function CountUsersAsync(): Promise<number> {
    return await CountRepoAsync();
}