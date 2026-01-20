import type { Request, Response } from "express";
import { CreateReservationAsync } from "../UseCases/Reservations/CreateReservation.js";
import { GetByIdAsync } from "../UseCases/Reservations/GetById.js";
import { GetAllAsync } from "../UseCases/Reservations/GetAll.js";
import { UpdateByIdAsync } from "../UseCases/Reservations/UpdateById.js";
import { DeleteByIdAsync } from "../UseCases/Reservations/DeleteById.js";
import { GetByOwnerIdAsync } from "../UseCases/Reservations/GetByOwnerId.js";
import { GetByPoolIdAsync } from "../UseCases/Reservations/GetByPoolId.js";
import { GetByDateRangeAsync } from "../UseCases/Reservations/GetByDateRange.js";
import { GetUnsettledReservationsAsync } from "../UseCases/Reservations/GetUnsettledReservations.js";
import { UpdateStatusAsync } from "../UseCases/Reservations/UpdateStatus.js";
import { GetByFilterAsync } from "../UseCases/Reservations/GetByFilter.js";
import { GetByStatusAsync } from "../UseCases/Reservations/GetByStatus.js";

import type { ReservationUpdatedPayload } from "../Entities/Payload/ReservationUpdatedPayload.js";
import type { ReservationConfirmPayload } from "../Entities/Payload/ReservationConfirmPayload.js";
import { ReservationStatus } from "../Entities/Reservation.js";

export class ReservationController {

    public async create(req: Request, res: Response): Promise<void> {
        try {
            const payload = req.body;

            await CreateReservationAsync(payload);

            res.status(201).json({
                message: "Réservation créée avec succès."
            });

        } catch (error: any) {
            console.error("Erreur création réservation:", error.message);
            res.status(400).json({
                error: error.message || "Erreur lors de la création de la réservation."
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

            const reservation = await GetByIdAsync(id);

            res.status(200).json(reservation);

        } catch (error: any) {
            console.error("Erreur getById réservation:", error.message);
            res.status(404).json({
                error: error.message || "Réservation introuvable."
            });
        }
    }

    public async getAll(req: Request, res: Response): Promise<void> {
        try {
            const reservations = await GetAllAsync();
            res.status(200).json(reservations);
        } catch (error: any) {
            console.error("Erreur getAll réservations:", error.message);
            res.status(500).json({
                error: "Erreur interne lors de la récupération des réservations."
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

            const payload: ReservationUpdatedPayload = {
                id: id,
                ...req.body
            };

            await UpdateByIdAsync(payload);

            res.status(200).json({
                message: "Réservation mise à jour avec succès."
            });

        } catch (error: any) {
            console.error("Erreur update réservation:", error.message);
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
                message: "Réservation supprimée avec succès."
            });

        } catch (error: any) {
            console.error("Erreur delete réservation:", error.message);
            res.status(400).json({
                error: error.message || "Impossible de supprimer la réservation."
            });
        }
    }

    public async getByOwner(req: Request, res: Response): Promise<void> {
        try {
            const ownerId = Number(req.params.ownerId);

            if (isNaN(ownerId)) {
                res.status(400).json({ error: "L'ID du propriétaire est invalide." });
                return;
            }

            const reservations = await GetByOwnerIdAsync(ownerId);
            res.status(200).json(reservations);

        } catch (error: any) {
            console.error("Erreur getByOwner:", error.message);
            res.status(400).json({ error: error.message });
        }
    }

    public async getByPool(req: Request, res: Response): Promise<void> {
        try {
            const poolId = Number(req.params.poolId);

            if (isNaN(poolId)) {
                res.status(400).json({ error: "L'ID de la piscine est invalide." });
                return;
            }

            const reservations = await GetByPoolIdAsync(poolId);
            res.status(200).json(reservations);

        } catch (error: any) {
            console.error("Erreur getByPool:", error.message);
            res.status(400).json({ error: error.message });
        }
    }

    public async getByDateRange(req: Request, res: Response): Promise<void> {
        try {
            const { start, end } = req.query;

            if (typeof start !== 'string' || typeof end !== 'string') {
                res.status(400).json({ error: "Les paramètres start et end sont requis au format string." });
                return;
            }

            const reservations = await GetByDateRangeAsync(start, end);
            res.status(200).json(reservations);

        } catch (error: any) {
            console.error("Erreur getByDateRange:", error.message);
            res.status(400).json({ error: error.message });
        }
    }

    public async getUnsettled(req: Request, res: Response): Promise<void> {
        try {
            const reservations = await GetUnsettledReservationsAsync();
            res.status(200).json(reservations);
        } catch (error: any) {
            console.error("Erreur getUnsettled:", error.message);
            res.status(500).json({ error: "Erreur lors de la récupération des réservations non réglées." });
        }
    }

    public async updateStatus(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const status = req.body.status as ReservationStatus;

            if (isNaN(id)) {
                res.status(400).json({ error: "L'ID fourni n'est pas valide." });
                return;
            }

            if (!status) {
                res.status(400).json({ error: "Le statut est requis." });
                return;
            }

            const payload: ReservationConfirmPayload = {
                reservationId: id,
                reservationStatus: status
            };

            await UpdateStatusAsync(payload);

            res.status(200).json({
                message: "Statut de la réservation mis à jour avec succès."
            });

        } catch (error: any) {
            console.error("Erreur updateStatus:", error.message);
            res.status(400).json({ error: error.message });
        }
    }

    public async getByStatus(req: Request, res: Response): Promise<void> {
        try {
            // @ts-ignore
            const status = req.params.status as ReservationStatus;

            const reservations = await GetByStatusAsync(status);
            res.status(200).json(reservations);

        } catch (error: any) {
            console.error("Erreur getByStatus:", error.message);
            res.status(400).json({ error: error.message });
        }
    }

    public async search(req: Request, res: Response): Promise<void> {
        try {
            const { field, operator, value } = req.query;

            if (typeof field !== 'string' || typeof operator !== 'string' || value === undefined) {
                res.status(400).json({ error: "Les paramètres field, operator et value sont requis." });
                return;
            }

            const reservations = await GetByFilterAsync(field, operator, value);
            res.status(200).json(reservations);

        } catch (error: any) {
            console.error("Erreur search:", error.message);
            res.status(400).json({ error: error.message });
        }
    }
}