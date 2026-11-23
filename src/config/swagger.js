import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "SangConnect API",
            version: "1.0.0",
            description: `
                API REST de gestion des dons de sang.

                Cette API permet de gérer les donneurs,
                les utilisateurs, les centres de collecte
                et les opérations liées aux dons de sang.
            `
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Serveur de développement"
            }
        ],

        tags: [
            {
                name: "Donors",
                description: "Gestion des donneurs"
            },
            {
                name: "Authentication",
                description: "Authentification des utilisateurs"
            },
            {
                name: "Users",
                description: "Gestion des utilisateurs"
            },
           
    {
        name: "Centers",
        description: "Gestion des centres de collecte"
    },
    {
        name: "Appointments",
        description: "Gestion des rendez-vous"
    },
    {
        name: "Blood Donations",
        description: "Gestion des dons de sang"
    },
    {
        name: "Statistics",
        description: "Statistiques et tableaux de bord"
    },
    {
        name: "Administration",
        description: "Opérations administratives"
    }
],
        

        // Authentification globale JWT
        security: [
            {
                bearerAuth: []
            }
        ],

        components: {

            schemas: {

                // Schéma Donor
                Donor: {
                    type: "object",

                    properties: {
                        id: {
                            type: "integer",
                            example: 1
                        },

                        firstName: {
                            type: "string",
                            example: "Ahmed"
                        },

                        lastName: {
                            type: "string",
                            example: "Ben Ali"
                        },

                        email: {
                            type: "string",
                            format: "email",
                            example: "ahmed@example.com"
                        },

                        bloodGroup: {
                            type: "string",
                            example: "A+"
                        },

                        phone: {
                            type: "string",
                            example: "+21612345678"
                        }
                    },

                    required: [
                        "firstName",
                        "lastName",
                        "email",
                        "bloodGroup"
                    ]
                },
                ErrorResponse: {
    type: "object",
    properties: {
        message: {
            type: "string",
            example: "Une erreur est survenue"
        },
        statusCode: {
            type: "integer",
            example: 400
        },
        error: {
            type: "string",
            example: "Bad Request"
        }
    },
    required: [
        "message",
        "statusCode",
        "error"
    ]
},
User: {
    type: "object",

    properties: {
        id: {
            type: "integer",
            example: 1
        },

        firstName: {
            type: "string",
            example: "Ahmed"
        },

        lastName: {
            type: "string",
            example: "Ben Ali"
        },

        email: {
            type: "string",
            format: "email",
            example: "admin@sangconnect.tn"
        },

        role: {
            type: "string",
            example: "ADMIN"
        },

        createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-11-23T10:00:00Z"
        }
    },

    required: [
        "id",
        "firstName",
        "lastName",
        "email",
        "role"
    ]
},

                // Schéma CreateDonor
                CreateDonor: {
                    type: "object",

                    properties: {
                        firstName: {
                            type: "string",
                            example: "Ahmed"
                        },

                        lastName: {
                            type: "string",
                            example: "Ben Ali"
                        },

                        email: {
                            type: "string",
                            format: "email",
                            example: "ahmed@example.com"
                        },

                        bloodGroup: {
                            type: "string",
                            example: "A+"
                        },

                        phone: {
                            type: "string",
                            example: "+21612345678"
                        }
                    },

                    required: [
                        "firstName",
                        "lastName",
                        "email",
                        "bloodGroup"
                    ]
                },

                // Schéma LoginRequest
                LoginRequest: {
                    type: "object",

                    properties: {
                        email: {
                            type: "string",
                            format: "email",
                            example: "admin@sangconnect.tn"
                        },

                        password: {
                            type: "string",
                            format: "password",
                            example: "MotDePasseExemple"
                        }
                    },

                    required: [
                        "email",
                        "password"
                    ]
                },

                // Schéma LoginResponse
                LoginResponse: {
                    type: "object",

                    properties: {
                        accessToken: {
                            type: "string",
                            description: "Token JWT d'accès."
                        },

                        tokenType: {
                            type: "string",
                            example: "Bearer"
                        }
                    }
                }

            },

            // Configuration JWT
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Saisir le token JWT obtenu après authentification."
                }
            },
            ErrorResponse: {
    type: "object",

    properties: {
        message: {
            type: "string",
            example: "Donneur introuvable."
        },

        code: {
            type: "string",
            example: "DONOR_NOT_FOUND"
        },

        details: {
            type: "array",
            items: {
                type: "string"
            }
        }
    },

    required: ["message"]
}

        }

    },

    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;