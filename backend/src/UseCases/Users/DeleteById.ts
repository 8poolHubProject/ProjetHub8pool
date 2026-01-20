import { DeleteByIdAsync as DeleteUserRepoAsync } from "../../Repositories/UserRepository.js";

export async function DeleteByIdAsync(id: string): Promise<void> {
    if (!id || id.trim() === "") {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    const success = await DeleteUserRepoAsync(id);

    if (!success) {
        throw new Error(`L'utilisateur avec l'ID ${id} est introuvable pour la suppression.`);
    }
}