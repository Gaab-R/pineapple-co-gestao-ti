const { pool } = require("../db");

async function listarChamados() {
  const [rows] = await pool.execute(
    `SELECT id, titulo, descricao, status,
            DATE_FORMAT(data_abertura, '%Y-%m-%d') AS data_abertura
     FROM chamados
     ORDER BY data_abertura DESC, id DESC`
  );

  return rows;
}

async function buscarChamadoPorId(id) {
  const [rows] = await pool.execute(
    `SELECT id, titulo, descricao, status,
            DATE_FORMAT(data_abertura, '%Y-%m-%d') AS data_abertura
     FROM chamados
     WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
}

async function criarChamado(chamado) {
  const { titulo, descricao, status, data_abertura } = chamado;

  const [result] = await pool.execute(
    `INSERT INTO chamados (titulo, descricao, status, data_abertura)
     VALUES (?, ?, ?, ?)`,
    [titulo, descricao, status, data_abertura]
  );

  return buscarChamadoPorId(result.insertId);
}

async function atualizarChamado(id, chamado) {
  const { titulo, descricao, status, data_abertura } = chamado;

  const [result] = await pool.execute(
    `UPDATE chamados
     SET titulo = ?, descricao = ?, status = ?, data_abertura = ?
     WHERE id = ?`,
    [titulo, descricao, status, data_abertura, id]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return buscarChamadoPorId(id);
}

async function removerChamado(id) {
  const [result] = await pool.execute(
    "DELETE FROM chamados WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

module.exports = {
  listarChamados,
  buscarChamadoPorId,
  criarChamado,
  atualizarChamado,
  removerChamado
};
