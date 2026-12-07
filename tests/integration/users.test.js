it("doit refuser l'accès à un agent non administrateur", async () => {

    const token = generateToken({
        id: 2,
        role: "AGENT_CENTRE"
    });

    const response = await request(app)
        .get("/api/admin/users")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(403);

});

it("doit autoriser l'accès à un administrateur", async () => {

    const token = generateToken({
        id: 1,
        role: "ADMIN"
    });

    const response = await request(app)
        .get("/api/admin/users")
        .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);

});