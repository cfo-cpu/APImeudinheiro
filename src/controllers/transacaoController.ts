import { Request, Response} from "express";
import * as transacaoService from "../services/transacaoService";

export async function recuperarTransacoes(req: Request, res: Response){
    const categoria = req.query.categoria;
    const transacoes = await transacaoService.recuperarTransacoes(
        categoria ? String(categoria) : undefined
    );
    return res.status(200).json(transacoes)
}
export async function recuperarTransacoesPorId(req: Request, res: Response){
    const transacao = await transacaoService.removerTransacaoPorId(String(req.params.id));
    if(!transacao){
        return res.status(404).json({
            mensagem: "Transação não encontrada!"
        });
    }
    return res.status(200).json(transacao);
}
export async function cadastrarTransacao(req: Request, res: Response){
    const transacao = await transacaoService.cadastrarTransacao( req.body);
    return res.status(201).json(transacao);
}
export async function removerTransacaoPorId(req: Request, res: Response){
    const transacao = await transacaoService.removerTransacaoPorId(String(req.params.id));
    if(!transacao){
        return res.status(404).json({mensagem: "Transação não encontrada!"});
    }
    return res.status(204).send();
}
export async function atualizarTransacaoPorId(req:Request, res: Response) {
    const id = String(req.params.id);
    const transacao = await transacaoService.atualizarTransacaoPorId(id, req.body);
    if(!transacao){
        return res.status(404).json({ mensagem: "Transação não encontrada!"});
    }
    return res.status(200).json(transacao);
    
}