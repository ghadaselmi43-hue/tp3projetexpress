import { describe, it, expect } from "vitest";
import request from "supertest";
import { beforeAll, afterAll } from "vitest";
import { prisma, cleanDatabase } from "../helpers/database.js";
import { generateToken } from "../helpers/tokens.js";

import app from "../../app.js";

describe("API Donors", () => {

    it("GET /api/donors doit retourner une liste de donneurs", async () => {

        const response = await request(app)
            .get("/api/donors");

        expect(response.status).toBe(200);

        expect(response.headers["content-type"])
            .toMatch(/application\/json/);

        expect(Array.isArray(response.body)).toBe(true);

    });
    it("doit rejeter un donneur avec des données invalides", async () => {

    const response = await request(app)
        .post("/api/donors")
        .send({
            name: "",
            email: "adresse-invalide"
        });

    expect(response.status).toBe(400);

    expect(response.body).toHaveProperty("message");

});
it("doit retourner 404 pour un donneur inexistant", async () => {

    const response = await request(app)
        .get("/api/donors/999999");

    expect(response.status).toBe(404);

});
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

it("doit autoriser un administrateur", async () => {

    const token = generateToken({
        id: 1,
        role: "ADMIN"
    });

    const response = await request(app)
        .get("/api/admin/users")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);

});


});

beforeAll(async () => {
    await cleanDatabase();
});

afterAll(async () => {
    await prisma.$disconnect();
});