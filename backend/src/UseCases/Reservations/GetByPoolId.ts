import { GetByPoolIdAsync as GetByPoolRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetByPoolIdAsync(poolId: number): Promise<Reservation[]> {
    if (poolId === undefined || poolId === null) {
        throw new Error("L'ID de la piscine est requis.");
    }

    return await GetByPoolRepoAsync(poolId);
}