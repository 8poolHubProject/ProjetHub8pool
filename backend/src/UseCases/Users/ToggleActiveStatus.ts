import { ToggleActiveStatusAsync as ToggleStatusRepoAsync } from "../../Repositories/UserRepository.js";

export async function ToggleActiveStatusAsync(id: string): Promise<void> {
    if (!id || id.trim() === "") {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    const success = await ToggleStatusRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible de changer le statut : utilisateur ${id} introuvable.`);
    }
}