import express, { type Response } from 'express';
import cors from 'cors';
import { authMiddleware } from './Infrastructure/auth.middleware.js';
import type { AuthRequest } from './Infrastructure/auth.middleware.js';
import dotenv from "dotenv";

// Import des Controllers
import { UserController } from './Controllers/UserController.js';
import { PoolController } from './Controllers/PoolController.js';
import { ReservationController } from './Controllers/ReservationController.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Instanciation des Controllers
const userController = new UserController();
const poolController = new PoolController();
const reservationController = new ReservationController();

// -------------------------------------------------
// ROUTES TEST
// -------------------------------------------------

// Route publique de test
app.get('/api/public', (req, res) => {
    res.send('Ceci est une route PUBLIQUE.');
});

// Route authentifiée de test
app.get('/api/me', authMiddleware, (req: AuthRequest, res: Response) => {
    res.send(`Bonjour, ${req.user?.email} (UID: ${req.user?.uid})`);
});

// -------------------------------------------------
// ROUTES USERS
// -------------------------------------------------
// J'applique authMiddleware sur les routes sensibles si nécessaire.
// Pour la création (inscription), c'est souvent public, à toi de voir.

app.post('/api/users', async (req, res) => await userController.create(req, res));
app.get('/api/users', authMiddleware, async (req, res) => await userController.getAll(req, res));
app.get('/api/users/:id', authMiddleware, async (req, res) => await userController.getById(req, res));
app.put('/api/users/:id', authMiddleware, async (req, res) => await userController.update(req, res));
app.delete('/api/users/:id', authMiddleware, async (req, res) => await userController.delete(req, res));

// -------------------------------------------------
// ROUTES POOLS
// -------------------------------------------------

app.post('/api/pools', authMiddleware, async (req, res) => await poolController.create(req, res));
app.get('/api/pools', authMiddleware, async (req, res) => await poolController.getAll(req, res));
app.get('/api/pools/:id', authMiddleware, async (req, res) => await poolController.getById(req, res));
app.put('/api/pools/:id', authMiddleware, async (req, res) => await poolController.update(req, res));
app.delete('/api/pools/:id', authMiddleware, async (req, res) => await poolController.delete(req, res));

// -------------------------------------------------
// ROUTES RESERVATIONS
// -------------------------------------------------

// Recherches et Filtres spécifiques
app.get('/api/reservations/search', authMiddleware, async (req, res) => await reservationController.search(req, res));
app.get('/api/reservations/unsettled', authMiddleware, async (req, res) => await reservationController.getUnsettled(req, res));
app.get('/api/reservations/date-range', authMiddleware, async (req, res) => await reservationController.getByDateRange(req, res));
app.get('/api/reservations/owner/:ownerId', authMiddleware, async (req, res) => await reservationController.getByOwner(req, res));
app.get('/api/reservations/pool/:poolId', authMiddleware, async (req, res) => await reservationController.getByPool(req, res));
app.get('/api/reservations/status/:status', authMiddleware, async (req, res) => await reservationController.getByStatus(req, res));

// CRUD de base
app.post('/api/reservations', authMiddleware, async (req, res) => await reservationController.create(req, res));
app.get('/api/reservations', authMiddleware, async (req, res) => await reservationController.getAll(req, res));
app.get('/api/reservations/:id', authMiddleware, async (req, res) => await reservationController.getById(req, res));
app.put('/api/reservations/:id', authMiddleware, async (req, res) => await reservationController.update(req, res));
app.delete('/api/reservations/:id', authMiddleware, async (req, res) => await reservationController.delete(req, res));

// Mise à jour spécifique du statut
app.put('/api/reservations/:id/status', authMiddleware, async (req, res) => await reservationController.updateStatus(req, res));

// -------------------------------------------------

const PORT = process.env.PORT || 3000; // Fallback sur 3000 si env vide
app.listen(PORT, () => {
    console.log(`Serveur API démarré sur http://localhost:${PORT}`);
});