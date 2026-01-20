import { GetByIdAsync as GetRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetByIdAsync(id: number): Promise<Reservation> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const reservation = await GetRepoAsync(id);

    if (!reservation) {
        throw new Error(`La réservation avec l'ID ${id} est introuvable.`);
    }

    return reservation;
}