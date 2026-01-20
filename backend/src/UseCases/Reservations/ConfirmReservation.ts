import { ConfirmReservationAsync as ConfirmRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function ConfirmReservationAsync(id: number): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const success = await ConfirmRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible de confirmer la réservation : réservation ${id} introuvable.`);
    }
}