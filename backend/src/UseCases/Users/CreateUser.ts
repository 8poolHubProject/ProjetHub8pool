import {
    CreateUserAsync as CreateUserRepoAsync,
    GenerateIdAsync,
    GetByEmailAsync,
    GetByPhoneNumberAsync
} from "../../Repositories/UserRepository.js";
import type { User } from "../../Entities/User.js";
import type { UserCreatedPayload } from "../../Entities/Payload/UserCreatedPayload.js";

export async function CreateUserAsync(payload: UserCreatedPayload): Promise<void> {
    if (!payload.firstName || payload.firstName.trim() === "") {
        throw new Error("Le prénom est requis.");
    }

    if (!payload.lastName || payload.lastName.trim() === "") {
        throw new Error("Le nom est requis.");
    }

    if (!payload.email || payload.email.trim() === "") {
        throw new Error("L'email est requis.");
    }

    if (!payload.phoneNumber || payload.phoneNumber.trim() === "") {
        throw new Error("Le numéro de téléphone est requis.");
    }

    const existingEmailUser = await GetByEmailAsync(payload.email);
    if (existingEmailUser) {
        throw new Error(`L'email ${payload.email} est déjà utilisé.`);
    }

    const existingPhoneUser = await GetByPhoneNumberAsync(payload.phoneNumber);
    if (existingPhoneUser) {
        throw new Error(`Le numéro de téléphone ${payload.phoneNumber} est déjà utilisé.`);
    }

    const id = await GenerateIdAsync();

    const user: User = {
        id: id,
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        phoneNumber: payload.phoneNumber,
        isAdmin: false,
        isActive: true,
        hasAcceptedTerms: payload.hasAcceptedTerms,
        participatedReservations: []
    };

    await CreateUserRepoAsync(user);
}