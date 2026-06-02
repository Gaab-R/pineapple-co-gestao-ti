const express = require("express");
const servidorController = require("../controllers/servidorController");

const router = express.Router();

router.get("/", servidorController.listar);
router.get("/:id", servidorController.buscarPorId);
router.post("/", servidorController.criar);
router.put("/:id", servidorController.atualizar);
router.delete("/:id", servidorController.remover);

module.exports = router;
