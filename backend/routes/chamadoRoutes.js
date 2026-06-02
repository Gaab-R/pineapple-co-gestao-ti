const express = require("express");
const chamadoController = require("../controllers/chamadoController");

const router = express.Router();

router.get("/", chamadoController.listar);
router.get("/:id", chamadoController.buscarPorId);
router.post("/", chamadoController.criar);
router.put("/:id", chamadoController.atualizar);
router.delete("/:id", chamadoController.remover);

module.exports = router;
