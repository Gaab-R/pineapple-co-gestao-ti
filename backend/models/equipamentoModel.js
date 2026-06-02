const { pool } = require("../db");

async function listarEquipamentos() {
  const [rows] = await pool.execute(
    `SELECT id, nome, tipo, ip, status
     FROM equipamentos
     ORDER BY tipo ASC, nome ASC`
  );

  return rows;
}

async function buscarEquipamentoPorId(id) {
  const [rows] = await pool.execute(
    `SELECT id, nome, tipo, ip, status
     FROM equipamentos
     WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
}

async function criarEquipamento(equipamento) {
  const { nome, tipo, ip, status } = equipamento;

  const [result] = await pool.execute(
    `INSERT INTO equipamentos (nome, tipo, ip, status)
     VALUES (?, ?, ?, ?)`,
    [nome, tipo, ip, status]
  );

  return buscarEquipamentoPorId(result.insertId);
}

async function atualizarEquipamento(id, equipamento) {
  const { nome, tipo, ip, status } = equipamento;

  const [result] = await pool.execute(
    `UPDATE equipamentos
     SET nome = ?, tipo = ?, ip = ?, status = ?
     WHERE id = ?`,
    [nome, tipo, ip, status, id]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return buscarEquipamentoPorId(id);
}

async function removerEquipamento(id) {
  const [result] = await pool.execute(
    "DELETE FROM equipamentos WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

module.exports = {
  listarEquipamentos,
  buscarEquipamentoPorId,
  criarEquipamento,
  atualizarEquipamento,
  removerEquipamento
};
