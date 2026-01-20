import { UpdateStatusAsync as UpdateStatusRepoAsync } from "../../Repositories/ReservationRepository.js";
import { ReservationStatus } from "../../Entities/Reservation.js";
import type { ReservationConfirmPayload } from "../../Entities/Payload/ReservationConfirmPayload.js";

export async function UpdateStatusAsync(payload: ReservationConfirmPayload): Promise<void> {
    if (payload.reservationId === undefined || payload.reservationId === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    if (!Object.values(ReservationStatus).includes(payload.reservationStatus)) {
        throw new Error("Le statut fourni est invalide.");
    }

    const success = await UpdateStatusRepoAsync(payload.reservationId, payload.reservationStatus);

    if (!success) {
        throw new Error(`Impossible de mettre à jour le statut : réservation ${payload.reservationId} introuvable.`);
    }
}