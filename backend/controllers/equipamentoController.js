const Equipamento = require("../models/equipamentoModel");

const STATUS_EQUIPAMENTO = ["Ativo", "Em Manutencao", "Inativo"];

function limparTexto(valor) {
  return String(valor || "").trim();
}

function ipValido(valor) {
  const partes = limparTexto(valor).split(".");

  return partes.length === 4 && partes.every((parte) => {
    if (!/^\d{1,3}$/.test(parte)) {
      return false;
    }

    const numero = Number(parte);
    return numero >= 0 && numero <= 255;
  });
}

function normalizarEquipamento(body) {
  return {
    nome: limparTexto(body.nome),
    tipo: limparTexto(body.tipo),
    ip: limparTexto(body.ip),
    status: limparTexto(body.status)
  };
}

function validarEquipamento(equipamento) {
  const erros = [];

  if (equipamento.nome.length < 2) {
    erros.push("Nome deve ter pelo menos 2 caracteres.");
  }

  if (equipamento.tipo.length < 2) {
    erros.push("Tipo deve ter pelo menos 2 caracteres.");
  }

  if (!ipValido(equipamento.ip)) {
    erros.push("IP deve ser um IPv4 valido.");
  }

  if (!STATUS_EQUIPAMENTO.includes(equipamento.status)) {
    erros.push("Status invalido.");
  }

  return erros;
}

function tratarErroMySQL(error, response) {
  if (error && error.code === "ER_DUP_ENTRY") {
    return response.status(409).json({
      erro: "Ja existe um equipamento cadastrado com este IP."
    });
  }

  console.error(error);
  return response.status(500).json({ erro: "Erro interno no servidor." });
}

async function listar(request, response) {
  try {
    const equipamentos = await Equipamento.listarEquipamentos();
    return response.json(equipamentos);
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

    const equipamento = await Equipamento.buscarEquipamentoPorId(id);

    if (!equipamento) {
      return response.status(404).json({ erro: "Equipamento nao encontrado." });
    }

    return response.json(equipamento);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function criar(request, response) {
  try {
    const equipamento = normalizarEquipamento(request.body);
    const erros = validarEquipamento(equipamento);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const novoEquipamento = await Equipamento.criarEquipamento(equipamento);
    return response.status(201).json(novoEquipamento);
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

    const equipamento = normalizarEquipamento(request.body);
    const erros = validarEquipamento(equipamento);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const equipamentoAtualizado = await Equipamento.atualizarEquipamento(id, equipamento);

    if (!equipamentoAtualizado) {
      return response.status(404).json({ erro: "Equipamento nao encontrado." });
    }

    return response.json(equipamentoAtualizado);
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

    const removido = await Equipamento.removerEquipamento(id);

    if (!removido) {
      return response.status(404).json({ erro: "Equipamento nao encontrado." });
    }

    return response.json({ mensagem: "Equipamento removido com sucesso." });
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
