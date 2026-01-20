import { GetByIdAsync as GetUserRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function GetByIdAsync(id: string): Promise<User | null> {
    if (!id || id.trim() === "") {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    return await GetUserRepoAsync(id);
}