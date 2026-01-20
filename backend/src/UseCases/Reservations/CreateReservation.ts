import { CreateReservationAsync as CreateReservationRepoAsync } from "../../Repositories/ReservationRepository.js";
import { GetByIdAsync as GetUserByIdRepoAsync } from "../../Repositories/UserRepository.js";
import { GetByIdAsync as GetPoolByIdRepoAsync } from "../../Repositories/PoolRepository.js"; // Import du repo Pool
import { ReservationStatus } from "../../Entities/Reservation.js";
import type { Reservation } from "../../Entities/Reservation.js";
import type { User } from "../../Entities/User.js";
import type { ReservationCreatedPayload } from "../../Entities/Payload/ReservationCreatedPayload.js";

export async function CreateReservationAsync(payload: ReservationCreatedPayload): Promise<void> {
    if (payload.ownerId === undefined || payload.ownerId === null) {
        throw new Error("L'ID du propriétaire est requis.");
    }

    if (payload.poolId === undefined || payload.poolId === null) {
        throw new Error("L'ID du pool est requis.");
    }

    if (!payload.startOn) {
        throw new Error("La date de début est requise.");
    }

    if (!payload.endOn) {
        throw new Error("La date de fin est requise.");
    }

    if (!payload.hasAcceptedSettlement) {
        throw new Error("Le règlement doit être accepté pour créer une réservation.");
    }

    const startDate = new Date(payload.startOn);
    const endDate = new Date(payload.endOn);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new Error("Les dates fournies sont invalides.");
    }

    if (startDate >= endDate) {
        throw new Error("La date de début doit être antérieure à la date de fin.");
    }

    let othersPlayers: User[] = [];

    if (payload.othersPlayersId && payload.othersPlayersId.length > 0) {
        const userPromises = payload.othersPlayersId.map(id => GetUserByIdRepoAsync(String(id)));
        const usersResults = await Promise.all(userPromises);
        othersPlayers = usersResults.filter((u): u is User => u !== null);
    }

    const owner = await GetUserByIdRepoAsync(String(payload.ownerId));
    if (!owner) {
        throw new Error(`Le propriétaire avec l'ID ${payload.ownerId} est introuvable.`);
    }

    const pool = await GetPoolByIdRepoAsync(String(payload.poolId));
    if (!pool) {
        throw new Error(`La piscine avec l'ID ${payload.poolId} est introuvable.`);
    }

    const reservation: Reservation = {
        id: 0,
        ownerId: payload.ownerId,
        owner: owner,
        poolId: payload.poolId,
        pool: pool,
        startOn: payload.startOn,
        endOn: payload.endOn,
        othersPlayers: othersPlayers,
        status: ReservationStatus.Pending,
        hasAcceptedSettlement: payload.hasAcceptedSettlement,
        adminComment: "",
        ownerComment: ""
    };

    await CreateReservationRepoAsync(reservation);
}