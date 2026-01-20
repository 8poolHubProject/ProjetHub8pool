import { ExistsAsync as ExistsRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function ExistsAsync(id: number): Promise<boolean> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    return await ExistsRepoAsync(id);
}