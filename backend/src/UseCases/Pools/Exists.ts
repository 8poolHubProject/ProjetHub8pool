import { ExistsAsync as ExistsRepoAsync } from "../../Repositories/PoolRepository.js";

export async function ExistsAsync(id: number): Promise<boolean> {
    if (id === undefined || id === null) {
        throw new Error("L'ID du pool est requis.");
    }

    return await ExistsRepoAsync(id);
}