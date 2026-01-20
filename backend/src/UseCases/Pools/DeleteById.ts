import { DeleteByIdAsync as DeletePoolRepoAsync } from "../../Repositories/PoolRepository.js";

export async function DeleteByIdAsync(id: number): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID du pool est requis.");
    }

    const deleted = await DeletePoolRepoAsync(id);

    if (!deleted) {
        throw new Error(`Le pool avec l'ID ${id} est introuvable.`);
    }
}