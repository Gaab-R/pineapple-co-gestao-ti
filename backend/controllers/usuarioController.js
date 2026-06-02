const Usuario = require("../models/usuarioModel");

function limparTexto(valor) {
  return String(valor || "").trim();
}

function normalizarUsuario(body) {
  return {
    nome: limparTexto(body.nome),
    email: limparTexto(body.email).toLowerCase(),
    cargo: limparTexto(body.cargo),
    departamento: limparTexto(body.departamento)
  };
}

function validarUsuario(usuario) {
  const erros = [];

  if (usuario.nome.length < 3) {
    erros.push("Nome deve ter pelo menos 3 caracteres.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(usuario.email)) {
    erros.push("Email deve ser valido.");
  }

  if (usuario.cargo.length < 2) {
    erros.push("Cargo deve ter pelo menos 2 caracteres.");
  }

  if (usuario.departamento.length < 2) {
    erros.push("Departamento deve ter pelo menos 2 caracteres.");
  }

  return erros;
}

function tratarErroMySQL(error, response) {
  if (error && error.code === "ER_DUP_ENTRY") {
    return response.status(409).json({
      erro: "Ja existe um usuario cadastrado com este email."
    });
  }

  console.error(error);
  return response.status(500).json({ erro: "Erro interno no servidor." });
}

async function listar(request, response) {
  try {
    const usuarios = await Usuario.listarUsuarios();
    return response.json(usuarios);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function buscarPorId(request, response) {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ erro: "ID invalido." });
    }

    const usuario = await Usuario.buscarUsuarioPorId(id);

    if (!usuario) {
      return response.status(404).json({ erro: "Usuario nao encontrado." });
    }

    return response.json(usuario);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function criar(request, response) {
  try {
    const usuario = normalizarUsuario(request.body);
    const erros = validarUsuario(usuario);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const novoUsuario = await Usuario.criarUsuario(usuario);
    return response.status(201).json(novoUsuario);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function atualizar(request, response) {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ erro: "ID invalido." });
    }

    const usuario = normalizarUsuario(request.body);
    const erros = validarUsuario(usuario);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const usuarioAtualizado = await Usuario.atualizarUsuario(id, usuario);

    if (!usuarioAtualizado) {
      return response.status(404).json({ erro: "Usuario nao encontrado." });
    }

    return response.json(usuarioAtualizado);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function remover(request, response) {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ erro: "ID invalido." });
    }

    const removido = await Usuario.removerUsuario(id);

    if (!removido) {
      return response.status(404).json({ erro: "Usuario nao encontrado." });
    }

    return response.json({ mensagem: "Usuario removido com sucesso." });
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  remover
};
