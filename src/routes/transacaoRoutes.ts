import { Router } from "express"; 
import * as transacaoController from "../controllers/transacaoController"

const router = Router();

router.get("/", transacaoController.recuperarTransacoes);
router.get("/:id", transacaoController.recuperarTransacoesPorId);
router.post("/", transacaoController.cadastrarTransacao);
router.put("/:id", transacaoController.atualizarTransacaoPorId);
router.delete("/:id", transacaoController.removerTransacaoPorId);

export default router;
