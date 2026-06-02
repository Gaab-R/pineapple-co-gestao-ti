const express = require("express");
const equipamentoController = require("../controllers/equipamentoController");

const router = express.Router();

router.get("/", equipamentoController.listar);
router.get("/:id", equipamentoController.buscarPorId);
router.post("/", equipamentoController.criar);
router.put("/:id", equipamentoController.atualizar);
router.delete("/:id", equipamentoController.remover);

module.exports = router;
