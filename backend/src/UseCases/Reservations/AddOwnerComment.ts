import { AddOwnerCommentAsync as AddCommentRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function AddOwnerCommentAsync(id: number, comment: string): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    if (!comment || comment.trim() === "") {
        throw new Error("Le commentaire ne peut pas être vide.");
    }

    const success = await AddCommentRepoAsync(id, comment);

    if (!success) {
        throw new Error(`Impossible d'ajouter le commentaire : réservation ${id} introuvable.`);
    }
}