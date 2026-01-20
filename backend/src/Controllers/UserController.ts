import type { Request, Response } from "express";
import { CreateUserAsync } from "../UseCases/Users/CreateUser.js";
import { GetByIdAsync } from "../UseCases/Users/GetById.js";
import { GetAllAsync } from "../UseCases/Users/GetAll.js";
import { UpdateByIdAsync } from "../UseCases/Users/UpdateById.js";
import { DeleteByIdAsync } from "../UseCases/Users/DeleteById.js";
import type { UserUpdatedPayload } from "../Entities/Payload/UserUpdatedPayload.js";

export class UserController {

    public async create(req: Request, res: Response): Promise<void> {
        try {
            const payload = req.body;

            await CreateUserAsync(payload);

            res.status(201).json({
                message: "Utilisateur créé avec succès."
            });

        } catch (error: any) {
            console.error("Erreur création user:", error.message);
            res.status(400).json({
                error: error.message || "Erreur lors de la création de l'utilisateur."
            });
        }
    }

    public async getById(req: Request, res: Response): Promise<void> {
        try {
            const id = String(req.params.id);
            if (!id) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            const user = await GetByIdAsync(id);

            res.status(200).json(user);

        } catch (error: any) {
            console.error("Erreur getById user:", error.message);
            res.status(404).json({
                error: error.message || "Utilisateur introuvable."
            });
        }
    }

    public async getAll(req: Request, res: Response): Promise<void> {
        try {
            const users = await GetAllAsync();
            res.status(200).json(users);
        } catch (error: any) {
            console.error("Erreur getAll users:", error.message);
            res.status(500).json({
                error: "Erreur interne lors de la récupération des utilisateurs."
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

            const payload: UserUpdatedPayload = {
                id: id,
                ...req.body
            };

            await UpdateByIdAsync(payload);

            res.status(200).json({
                message: "Utilisateur mis à jour avec succès."
            });

        } catch (error: any) {
            console.error("Erreur update user:", error.message);
            res.status(400).json({
                error: error.message || "Erreur lors de la mise à jour."
            });
        }
    }

    public async delete(req: Request, res: Response): Promise<void> {
        try {
            const id = String(req.params.id);
            if (!id) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            await DeleteByIdAsync(id);

            res.status(200).json({
                message: "Utilisateur supprimé avec succès."
            });

        } catch (error: any) {
            console.error("Erreur delete user:", error.message);
            res.status(400).json({
                error: error.message || "Impossible de supprimer l'utilisateur."
            });
        }
    }
}