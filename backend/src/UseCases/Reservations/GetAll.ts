import { GetAllAsync as GetAllRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

export async function GetAllAsync(): Promise<Reservation[]> {
    return await GetAllRepoAsync();
}