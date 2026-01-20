import { CancelReservationAsync as CancelRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function CancelReservationAsync(id: number): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const success = await CancelRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible d'annuler la réservation : réservation ${id} introuvable.`);
    }
}