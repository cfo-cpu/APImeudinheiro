import mongoose from "mongoose";

export async function conectarBanco() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("Defina MONGODB_URI no arquivo .env.");
    }

    try {
        await mongoose.connect(uri);
        console.log("MongoDB conectado com sucesso!");
    } catch (error) {
        console.error("Erro ao conectar ao MongoDB:", error);
        process.exit(1);
    }
}