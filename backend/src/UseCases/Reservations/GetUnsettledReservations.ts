import { GetUnsettledReservationsAsync as GetUnsettledRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetUnsettledReservationsAsync(): Promise<Reservation[]> {
    return await GetUnsettledRepoAsync();
}