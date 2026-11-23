import express from "express";

import {
    getAll,
    getById,
    create,
    update,
    remove
} from "../controllers/donneur.controller.js";

import {
    donneurSchema,
    idSchema,
    donneurQuerySchema,
    updateDonneurSchema
} from "../validators/donneur.validator.js";

import { validate } from "../middlewares/validate.js";

const router = express.Router();

/**
 * @openapi
 * /api/donors:
 *   get:
 *     summary: Lister les donneurs
 *     tags:
 *       - Donors
 *     parameters:
 *       - name: nom
 *         in: query
 *         schema:
 *           type: string
 *       - name: prenom
 *         in: query
 *         schema:
 *           type: string
 *       - name: groupeSanguin
 *         in: query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des donneurs.
 */
router.get("/", validate(donneurQuerySchema, "query"), getAll);

/**
 * @openapi
 * /api/donors:
 *   post:
 *     summary: Créer un donneur
 *     tags:
 *       - Donors
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Donneur créé.
 */
router.post("/", validate(donneurSchema, "body"), create);

/**
 * @openapi
 * /api/donors/{id}:
 *   get:
 *     summary: Consulter un donneur
 *     tags:
 *       - Donors
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Donneur trouvé.
 *       404:
 *         description: Donneur introuvable.
 */
router.get("/:id", validate(idSchema, "params"), getById);

router.put(
    "/:id",
    validate(idSchema, "params"),
    validate(donneurSchema, "body"),
    update
);

router.patch(
    "/:id",
    validate(idSchema, "params"),
    validate(updateDonneurSchema, "body"),
    update
);

router.delete("/:id", validate(idSchema, "params"), remove);

export default router;
/**
 * @openapi
 * /api/statistics:
 *   get:
 *     summary: Consulter les statistiques
 *     description: Retourne les statistiques de SangConnect.
 *     tags:
 *       - Statistics
 *     responses:
 *       200:
 *         description: Statistiques récupérées.
 *       401:
 *         description: Authentification nécessaire.
 */
/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Récupérer tous les utilisateurs
 *     description: Retourne la liste des utilisateurs enregistrés.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Liste des utilisateurs récupérée.
 *       401:
 *         description: Authentification nécessaire.
 *       500:
 *         description: Erreur interne du serveur.
 */
/**
 * @openapi
 * /api/centers:
 *   get:
 *     summary: Récupérer les centres de collecte
 *     description: Retourne la liste des centres disponibles.
 *     tags:
 *       - Centers
 *     responses:
 *       200:
 *         description: Liste des centres récupérée.
 *       500:
 *         description: Erreur interne du serveur.
 */

/**
 * @openapi
 * /api/appointments:
 *   get:
 *     summary: Consulter les rendez-vous
 *     description: Retourne les rendez-vous enregistrés.
 *     tags:
 *       - Appointments
 *     responses:
 *       200:
 *         description: Liste des rendez-vous.
 *       401:
 *         description: Authentification nécessaire.
 */
/**
 * @openapi
 * /api/donations:
 *   get:
 *     summary: Consulter les dons de sang
 *     description: Retourne les dons de sang enregistrés.
 *     tags:
 *       - Blood Donations
 *     responses:
 *       200:
 *         description: Liste des dons.
 *       401:
 *         description: Authentification nécessaire.
 */