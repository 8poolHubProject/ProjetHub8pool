import {
    UpdateByIdAsync as UpdateRepoAsync,
    GetByEmailAsync,
    GetByPhoneNumberAsync,
    ExistsAsync
} from "../../Repositories/UserRepository.js";
import type { UserUpdatedPayload } from "../../Entities/Payload/UserUpdatedPayload.js";

export async function UpdateByIdAsync(payload: UserUpdatedPayload): Promise<void> {
    if (!payload.id) {
        throw new Error("L'ID de l'utilisateur est requis.");
    }

    const userId = String(payload.id);

    const exists = await ExistsAsync(userId);
    if (!exists) {
        throw new Error(`Utilisateur ${userId} introuvable pour la mise à jour.`);
    }

    if (payload.email) {
        const existingEmailUser = await GetByEmailAsync(payload.email);
        if (existingEmailUser && existingEmailUser.id !== userId) {
            throw new Error(`L'email ${payload.email} est déjà utilisé par un autre utilisateur.`);
        }
    }

    if (payload.phoneNumber) {
        const existingPhoneUser = await GetByPhoneNumberAsync(payload.phoneNumber);
        if (existingPhoneUser && existingPhoneUser.id !== userId) {
            throw new Error(`Le numéro de téléphone ${payload.phoneNumber} est déjà utilisé par un autre utilisateur.`);
        }
    }

    // Utilisation de any pour permettre l'ajout de passwordHash qui est dans le payload mais pas dans l'interface User
    const updates: any = {};

    if (payload.firstName) updates.firstName = payload.firstName;
    if (payload.lastName) updates.lastName = payload.lastName;
    if (payload.email) updates.email = payload.email;
    if (payload.phoneNumber) updates.phoneNumber = payload.phoneNumber;
    if (payload.passwordHash) updates.passwordHash = payload.passwordHash;

    const success = await UpdateRepoAsync(userId, updates);

    if (!success) {
        throw new Error(`Une erreur est survenue lors de la mise à jour de l'utilisateur ${userId}.`);
    }
}