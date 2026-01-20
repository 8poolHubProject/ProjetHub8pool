import { GetByStatusAsync as GetByStatusRepoAsync } from "../../Repositories/ReservationRepository.js";
import { ReservationStatus } from "../../Entities/Reservation.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetByStatusAsync(status: ReservationStatus): Promise<Reservation[]> {
    if (!Object.values(ReservationStatus).includes(status)) {
        throw new Error("Le statut de réservation fourni est invalide.");
    }

    return await GetByStatusRepoAsync(status);
}