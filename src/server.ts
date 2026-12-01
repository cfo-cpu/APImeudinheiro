import "dotenv/config";
import express from "express";
import { conectarBanco } from "./config/database";
import transacaoRoutes from "./routes/transacaoRoutes"

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use ("/transacoes", transacaoRoutes);

async function iniciarServidor() {
    try {
        await conectarBanco();

        app.listen(PORT, () => {
            console.log(`Rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.error("Erro ao iniciar servidor:", error);
        process.exit(1);
    }
}

iniciarServidor();
