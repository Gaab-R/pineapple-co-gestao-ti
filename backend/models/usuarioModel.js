const { pool } = require("../db");

async function listarUsuarios() {
  const [rows] = await pool.execute(
    `SELECT id, nome, email, cargo, departamento
     FROM usuarios
     ORDER BY nome ASC`
  );

  return rows;
}

async function buscarUsuarioPorId(id) {
  const [rows] = await pool.execute(
    `SELECT id, nome, email, cargo, departamento
     FROM usuarios
     WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
}

async function criarUsuario(usuario) {
  const { nome, email, cargo, departamento } = usuario;

  const [result] = await pool.execute(
    `INSERT INTO usuarios (nome, email, cargo, departamento)
     VALUES (?, ?, ?, ?)`,
    [nome, email, cargo, departamento]
  );

  return buscarUsuarioPorId(result.insertId);
}

async function atualizarUsuario(id, usuario) {
  const { nome, email, cargo, departamento } = usuario;

  const [result] = await pool.execute(
    `UPDATE usuarios
     SET nome = ?, email = ?, cargo = ?, departamento = ?
     WHERE id = ?`,
    [nome, email, cargo, departamento, id]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return buscarUsuarioPorId(id);
}

async function removerUsuario(id) {
  const [result] = await pool.execute(
    "DELETE FROM usuarios WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

module.exports = {
  listarUsuarios,
  buscarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  removerUsuario
};
