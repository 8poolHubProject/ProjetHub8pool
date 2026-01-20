import { CountByStatusAsync as CountByStatusRepoAsync } from "../../Repositories/ReservationRepository.js";
import { ReservationStatus } from "../../Entities/Reservation.js";

export async function CountByStatusAsync(status: ReservationStatus): Promise<number> {
    if (!Object.values(ReservationStatus).includes(status)) {
        throw new Error("Le statut de réservation est invalide.");
    }

    return await CountByStatusRepoAsync(status);
}