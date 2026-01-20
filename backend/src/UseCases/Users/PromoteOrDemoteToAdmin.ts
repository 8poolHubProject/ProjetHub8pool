import {
    PromoteToAdminAsync as PromoteRepoAsync,
    DemoteFromAdminAsync as DemoteRepoAsync,
    ExistsAsync
} from "../../Repositories/UserRepository.js";
import type { UserAdminUpdatedPayload } from "../../Entities/Payload/UserAdminUpdatedPayload.js";

export async function PromoteOrDemoteToAdminAsync(payload: UserAdminUpdatedPayload): Promise<void> {
    if (!payload.id) {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    if (payload.isAdmin === undefined || payload.isAdmin === null) {
        throw new Error("Le statut administrateur (isAdmin) est requis pour cette opération.");
    }

    // Conversion de l'ID number (payload) vers string (repository)
    const userId = String(payload.id);

    const exists = await ExistsAsync(userId);
    if (!exists) {
        throw new Error(`Utilisateur ${userId} introuvable.`);
    }

    let success: boolean;

    if (payload.isAdmin) {
        success = await PromoteRepoAsync(userId);
    } else {
        success = await DemoteRepoAsync(userId);
    }

    if (!success) {
        throw new Error(`Une erreur est survenue lors de la modification des droits administrateur pour l'utilisateur ${userId}.`);
    }
}