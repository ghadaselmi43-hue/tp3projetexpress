import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../app.js";

describe("Tests de sécurité - GET /api/users/me", () => {

    it("doit refuser l'accès sans token", async () => {

        const response = await request(app)
            .get("/api/users/me");

        expect([401, 403]).toContain(response.status);

    });

    it("doit refuser un token invalide", async () => {

        const response = await request(app)
            .get("/api/users/me")
            .set("Authorization", "Bearer faux-token");

        expect([401, 403]).toContain(response.status);

    });

});