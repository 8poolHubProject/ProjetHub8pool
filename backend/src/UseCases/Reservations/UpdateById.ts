import {
    UpdateByIdAsync as UpdateRepoAsync,
    GetByIdAsync as GetReservationByIdAsync
} from "../../Repositories/ReservationRepository.js";
import { GetByIdAsync as GetUserByIdRepoAsync } from "../../Repositories/UserRepository.js";
import { GetByIdAsync as GetPoolByIdRepoAsync } from "../../Repositories/PoolRepository.js";
import type { ReservationUpdatedPayload } from "../../Entities/Payload/ReservationUpdatedPayload.js";
import type { User } from "../../Entities/User.js";

export async function UpdateByIdAsync(payload: ReservationUpdatedPayload): Promise<void> {
    if (payload.id === undefined || payload.id === null) {
        throw new Error("L'ID de la réservation est requis.");
    }

    const currentReservation = await GetReservationByIdAsync(payload.id);
    if (!currentReservation) {
        throw new Error(`Réservation ${payload.id} introuvable pour la mise à jour.`);
    }

    const updates: any = {};

    const newStartString = payload.startOn !== undefined ? payload.startOn : currentReservation.startOn;
    const newEndString = payload.endOn !== undefined ? payload.endOn : currentReservation.endOn;

    if (payload.startOn || payload.endOn) {
        const startDate = new Date(newStartString);
        const endDate = new Date(newEndString);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            throw new Error("Les dates fournies sont invalides.");
        }

        if (startDate >= endDate) {
            throw new Error("La date de début doit être antérieure à la date de fin.");
        }

        if (payload.startOn) updates.startOn = payload.startOn;
        if (payload.endOn) updates.endOn = payload.endOn;
    }

    if (payload.ownerId !== undefined) {
        if (payload.ownerId !== currentReservation.ownerId) {
            const newOwner = await GetUserByIdRepoAsync(String(payload.ownerId));
            if (!newOwner) {
                throw new Error(`Le nouveau propriétaire (ID ${payload.ownerId}) est introuvable.`);
            }
            updates.ownerId = payload.ownerId;
            updates.owner = newOwner;
        }
    }

    if (payload.poolId !== undefined) {
        if (payload.poolId !== currentReservation.poolId) {
            const newPool = await GetPoolByIdRepoAsync(String(payload.poolId));
            if (!newPool) {
                throw new Error(`La nouvelle piscine (ID ${payload.poolId}) est introuvable.`);
            }
            updates.poolId = payload.poolId;
            updates.pool = newPool;
        }
    }

    if (payload.othersPlayersId !== undefined) {
        let newPlayers: User[] = [];
        if (payload.othersPlayersId.length > 0) {
            const userPromises = payload.othersPlayersId.map(id => GetUserByIdRepoAsync(String(id)));
            const usersResults = await Promise.all(userPromises);
            newPlayers = usersResults.filter((u): u is User => u !== null);
        }
        updates.othersPlayers = newPlayers;
    }

    if (payload.hasAcceptedSettlement !== undefined) {
        updates.hasAcceptedSettlement = payload.hasAcceptedSettlement;
    }

    if (payload.ownerComment !== undefined) {
        updates.ownerComment = payload.ownerComment;
    }

    if (payload.adminComment !== undefined) {
        updates.adminComment = payload.adminComment;
    }

    if (Object.keys(updates).length === 0) {
        return;
    }

    const success = await UpdateRepoAsync(payload.id, updates);

    if (!success) {
        throw new Error(`Une erreur est survenue lors de la mise à jour de la réservation ${payload.id}.`);
    }
}