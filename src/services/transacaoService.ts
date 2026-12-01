import { Transacao, ITransacao } from "../models/Transacao";

export function recuperarTransacoes (categoria ?: string){
    const filtro = categoria ? { categoria } : {};
    return Transacao.find(filtro);
}
export function recuperarTransacoesPorId(id: string){
    return Transacao.findById(id);
}
export function cadastrarTransacao(dados: ITransacao){
    return Transacao.create(dados);
}
export function removerTransacaoPorId(id: string){
    return Transacao.findByIdAndDelete(id);
}
export function atualizarTransacaoPorId(id: string, dados: ITransacao){
    return Transacao.findByIdAndUpdate(id, dados);
}
