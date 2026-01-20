import { AcceptSettlementAsync as AcceptSettlementRepoAsync } from "../../Repositories/ReservationRepository.js";

export async function AcceptSettlementAsync(id: number): Promise<void> {
    if (id === undefined || id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const success = await AcceptSettlementRepoAsync(id);

    if (!success) {
        throw new Error(`Impossible de valider le règlement : réservation ${id} introuvable.`);
    }
}