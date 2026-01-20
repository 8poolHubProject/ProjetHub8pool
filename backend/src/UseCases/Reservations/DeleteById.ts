import { DeleteByIdAsync as DeleteRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function DeleteByIdAsync(id: number): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const success = await DeleteRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible de supprimer la réservation : réservation ${id} introuvable.`);
    }
}