import { SearchByNameAsync as SearchRepoAsync } from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";

export async function SearchByNameAsync(searchTerm: string): Promise<User[]> {
    if (!searchTerm || searchTerm.trim() === "") {
        throw new Error("Le terme de recherche est requis.");
    }

    return await SearchRepoAsync(searchTerm);
}