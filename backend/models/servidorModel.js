const { pool } = require("../db");

async function listarServidores() {
  const [rows] = await pool.execute(
    `SELECT id, nome, funcao, sistema_operacional, ip
     FROM servidores
     ORDER BY nome ASC`
  );

  return rows;
}

async function buscarServidorPorId(id) {
  const [rows] = await pool.execute(
    `SELECT id, nome, funcao, sistema_operacional, ip
     FROM servidores
     WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
}

async function criarServidor(servidor) {
  const { nome, funcao, sistema_operacional, ip } = servidor;

  const [result] = await pool.execute(
    `INSERT INTO servidores (nome, funcao, sistema_operacional, ip)
     VALUES (?, ?, ?, ?)`,
    [nome, funcao, sistema_operacional, ip]
  );

  return buscarServidorPorId(result.insertId);
}

async function atualizarServidor(id, servidor) {
  const { nome, funcao, sistema_operacional, ip } = servidor;

  const [result] = await pool.execute(
    `UPDATE servidores
     SET nome = ?, funcao = ?, sistema_operacional = ?, ip = ?
     WHERE id = ?`,
    [nome, funcao, sistema_operacional, ip, id]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return buscarServidorPorId(id);
}

async function removerServidor(id) {
  const [result] = await pool.execute(
    "DELETE FROM servidores WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

module.exports = {
  listarServidores,
  buscarServidorPorId,
  criarServidor,
  atualizarServidor,
  removerServidor
};
