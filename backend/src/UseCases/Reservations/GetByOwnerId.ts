import { GetByOwnerIdAsync as GetByOwnerRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetByOwnerIdAsync(ownerId: number): Promise<Reservation[]> {
    if (ownerId === undefined || ownerId === null) {
        throw new Error("L'ID du propriétaire est requis.");
    }

    return await GetByOwnerRepoAsync(ownerId);
}