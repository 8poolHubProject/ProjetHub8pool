import { AcceptTermsAsync as AcceptTermsRepoAsync } from "../../Repositories/UserRepository.js";

export async function AcceptTermsAsync(id: string): Promise<void> {
    if (!id || id.trim() === "") {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    const success = await AcceptTermsRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible d'accepter les conditions : utilisateur ${id} introuvable.`);
    }
}