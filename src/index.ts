import express from 'express';
import { PrismaClient } from '../src/generated/prisma'

const app = express();
const prismaClient = new PrismaClient();

// Add JSON middleware
app.use(express.json());

app.get("/", async (req: any, res: any) => {
    try {
        const data = await prismaClient.user.findMany();
        res.json({
            data: data
        });
    } catch (error) {
        res.status(500).json({ error: `Failed to fetch userh h` });
    }
});

app.post("/", async (req: any, res: any) => {
    try {
        const data = await prismaClient.user.create({
            data: {
                name: Math.random() + " PrajapatiP jj",
                email: Math.random() + "@email.com"
            }
        });
        res.json({
            data: data
        });
    } catch (error) {
        res.status(500).json({ error: `Failed to create use` });
    }
});

app.listen(3000, () => {
    console.log("App has started successfully on PORT 3000");
});