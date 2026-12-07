import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export async function cleanDatabase() {

    // Supprimer d'abord les données dépendantes
    // Adapter selon les modèles de schema.prisma

    // Exemple :
    // await prisma.donation.deleteMany();
    // await prisma.donor.deleteMany();
    // await prisma.user.deleteMany();

}