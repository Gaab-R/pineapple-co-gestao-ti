const { pool } = require("../db");

async function contarTabela(tabela) {
  const [rows] = await pool.execute(`SELECT COUNT(*) AS total FROM ${tabela}`);
  return Number(rows[0].total);
}

async function obterResumo() {
  const [equipamentos, servidores, chamados, usuarios] = await Promise.all([
    contarTabela("equipamentos"),
    contarTabela("servidores"),
    contarTabela("chamados"),
    contarTabela("usuarios")
  ]);

  return {
    equipamentos,
    servidores,
    chamados,
    usuarios
  };
}

module.exports = {
  obterResumo
};
