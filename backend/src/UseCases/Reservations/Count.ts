import { CountAsync as CountRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function CountReservationsAsync(): Promise<number> {
    return await CountRepoAsync();
}