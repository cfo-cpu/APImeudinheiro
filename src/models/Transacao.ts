import { Schema, model } from "mongoose";
export interface ITransacao {
    descricao: string,
    valor: number;
    tipo: string;
    categoria: string;
    data: string;
    imagem: string
    efetivada: boolean;
}

const transacaoSchema = new Schema<ITransacao>(
    {
    descricao: String,
    valor: Number,
    tipo: String,
    categoria: String,
    data: String,
    imagem: String,
    efetivada: Boolean,

    }
);
export const Transacao = model <ITransacao>("Transação", transacaoSchema);

