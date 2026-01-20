import { GetByFilterAsync as GetFilterRepoAsync } from "../../Repositories/ReservationRepository.js";
import type { Reservation } from "../../Entities/Reservation.js";

const validOperators = ['<', '<=', '==', '!=', '>=', '>', 'array-contains', 'in', 'not-in', 'array-contains-any'];

export async function GetByFilterAsync(field: string, operator: string, value: any): Promise<Reservation[]> {
    if (!field || field.trim() === "") {
        throw new Error("Le champ de filtrage (field) est requis.");
    }

    if (!validOperators.includes(operator)) {
        throw new Error(`L'opérateur '${operator}' n'est pas valide. Opérateurs acceptés : ${validOperators.join(", ")}`);
    }

    if (value === undefined) {
        throw new Error("La valeur de filtrage ne peut pas être undefined.");
    }

   return await GetFilterRepoAsync(field, operator as any, value);
}