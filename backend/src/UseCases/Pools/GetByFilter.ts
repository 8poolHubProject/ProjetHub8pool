import { GetByFilterAsync as GetByFilterRepoAsync } from "../../Repositories/PoolRepository.js";
import type { Pool } from "../../Entities/Pool.js";

export async function GetByFilterAsync(field: string, operator: FirebaseFirestore.WhereFilterOp, value: any): Promise<Pool[]> {
    if (!field || field.trim() === "") {
        throw new Error("Le champ de filtrage est requis.");
    }

    if (!operator) {
        throw new Error("L'opérateur de filtrage est requis.");
    }

    if (value === undefined) {
        throw new Error("La valeur de filtrage est requise.");
    }

    return await GetByFilterRepoAsync(field, operator, value);
}