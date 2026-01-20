import type { Request, Response } from "express";
import { CreatePoolAsync } from "../UseCases/Pools/CreatePool.js";
import { GetByIdAsync } from "../UseCases/Pools/GetById.js";
import { GetAllAsync } from "../UseCases/Pools/GetAll.js";
import { UpdateByIdAsync } from "../UseCases/Pools/UpdateById.js";
import { DeleteByIdAsync } from "../UseCases/Pools/DeleteById.js";
import type { PoolUpdatedPayload } from "../Entities/Payload/PoolUpdatedPayload.js";

export class PoolController {

    public async create(req: Request, res: Response): Promise<void> {
        try {
            const payload = req.body;

            await CreatePoolAsync(payload);

            res.status(201).json({
                message: "Piscine créée avec succès."
            });

        } catch (error: any) {
            console.error("Erreur création pool:", error.message);
            res.status(400).json({
                error: error.message || "Erreur lors de la création de la piscine."
            });
        }
    }

    public async getById(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            if (isNaN(id)) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            const pool = await GetByIdAsync(id);

            res.status(200).json(pool);

        } catch (error: any) {
            console.error("Erreur getById pool:", error.message);
            res.status(404).json({
                error: error.message || "Piscine introuvable."
            });
        }
    }

    public async getAll(req: Request, res: Response): Promise<void> {
        try {
            const pools = await GetAllAsync();
            res.status(200).json(pools);
        } catch (error: any) {
            console.error("Erreur getAll pools:", error.message);
            res.status(500).json({
                error: "Erreur interne lors de la récupération des piscines."
            });
        }
    }

    public async update(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            if (isNaN(id)) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            const payload: PoolUpdatedPayload = {
                id: id,
                ...req.body
            };

            await UpdateByIdAsync(id, payload);

            res.status(200).json({
                message: "Piscine mise à jour avec succès."
            });

        } catch (error: any) {
            console.error("Erreur update pool:", error.message);
            res.status(400).json({
                error: error.message || "Erreur lors de la mise à jour."
            });
        }
    }

    public async delete(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            if (isNaN(id)) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            await DeleteByIdAsync(id);

            res.status(200).json({
                message: "Piscine supprimée avec succès."
            });

        } catch (error: any) {
            console.error("Erreur delete pool:", error.message);
            res.status(400).json({
                error: error.message || "Impossible de supprimer la piscine."
            });
        }
    }
}