import { GetByDateRangeAsync as GetByDateRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetByDateRangeAsync(start: string, end: string): Promise<Reservation[]> {
    if (!start) {
        throw new Error("La date de début est requise.");
    }

    if (!end) {
        throw new Error("La date de fin est requise.");
    }

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new Error("Les dates fournies sont invalides.");
    }

    if (startDate > endDate) {
        throw new Error("La date de début ne peut pas être postérieure à la date de fin.");
    }

    return await GetByDateRepoAsync(start, end);
}