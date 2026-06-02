const Chamado = require("../models/chamadoModel");

const STATUS_CHAMADO = ["Aberto", "Em Atendimento", "Resolvido", "Fechado"];

function limparTexto(valor) {
  return String(valor || "").trim();
}

function normalizarChamado(body) {
  return {
    titulo: limparTexto(body.titulo),
    descricao: limparTexto(body.descricao),
    status: limparTexto(body.status),
    data_abertura: limparTexto(body.data_abertura)
  };
}

function dataValida(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false;
  }

  const [ano, mes, dia] = valor.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));

  return data.getUTCFullYear() === ano
    && data.getUTCMonth() === mes - 1
    && data.getUTCDate() === dia;
}

function validarChamado(chamado) {
  const erros = [];

  if (chamado.titulo.length < 3) {
    erros.push("Titulo deve ter pelo menos 3 caracteres.");
  }

  if (chamado.descricao.length < 5) {
    erros.push("Descricao deve ter pelo menos 5 caracteres.");
  }

  if (!STATUS_CHAMADO.includes(chamado.status)) {
    erros.push("Status invalido.");
  }

  if (!dataValida(chamado.data_abertura)) {
    erros.push("Data de abertura invalida.");
  }

  return erros;
}

function tratarErroMySQL(error, response) {
  console.error(error);
  return response.status(500).json({ erro: "Erro interno no servidor." });
}

async function listar(request, response) {
  try {
    const chamados = await Chamado.listarChamados();
    return response.json(chamados);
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

    const chamado = await Chamado.buscarChamadoPorId(id);

    if (!chamado) {
      return response.status(404).json({ erro: "Chamado nao encontrado." });
    }

    return response.json(chamado);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function criar(request, response) {
  try {
    const chamado = normalizarChamado(request.body);
    const erros = validarChamado(chamado);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const novoChamado = await Chamado.criarChamado(chamado);
    return response.status(201).json(novoChamado);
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

    const chamado = normalizarChamado(request.body);
    const erros = validarChamado(chamado);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const chamadoAtualizado = await Chamado.atualizarChamado(id, chamado);

    if (!chamadoAtualizado) {
      return response.status(404).json({ erro: "Chamado nao encontrado." });
    }

    return response.json(chamadoAtualizado);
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

    const removido = await Chamado.removerChamado(id);

    if (!removido) {
      return response.status(404).json({ erro: "Chamado nao encontrado." });
    }

    return response.json({ mensagem: "Chamado removido com sucesso." });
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
