const Servidor = require("../models/servidorModel");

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

function normalizarServidor(body) {
  return {
    nome: limparTexto(body.nome),
    funcao: limparTexto(body.funcao),
    sistema_operacional: limparTexto(body.sistema_operacional),
    ip: limparTexto(body.ip)
  };
}

function validarServidor(servidor) {
  const erros = [];

  if (servidor.nome.length < 2) {
    erros.push("Nome deve ter pelo menos 2 caracteres.");
  }

  if (servidor.funcao.length < 3) {
    erros.push("Funcao deve ter pelo menos 3 caracteres.");
  }

  if (servidor.sistema_operacional.length < 2) {
    erros.push("Sistema operacional deve ter pelo menos 2 caracteres.");
  }

  if (!ipValido(servidor.ip)) {
    erros.push("IP deve ser um IPv4 valido.");
  }

  return erros;
}

function tratarErroMySQL(error, response) {
  if (error && error.code === "ER_DUP_ENTRY") {
    return response.status(409).json({
      erro: "Ja existe um servidor cadastrado com este IP."
    });
  }

  console.error(error);
  return response.status(500).json({ erro: "Erro interno no servidor." });
}

async function listar(request, response) {
  try {
    const servidores = await Servidor.listarServidores();
    return response.json(servidores);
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

    const servidor = await Servidor.buscarServidorPorId(id);

    if (!servidor) {
      return response.status(404).json({ erro: "Servidor nao encontrado." });
    }

    return response.json(servidor);
  } catch (error) {
    return tratarErroMySQL(error, response);
  }
}

async function criar(request, response) {
  try {
    const servidor = normalizarServidor(request.body);
    const erros = validarServidor(servidor);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const novoServidor = await Servidor.criarServidor(servidor);
    return response.status(201).json(novoServidor);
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

    const servidor = normalizarServidor(request.body);
    const erros = validarServidor(servidor);

    if (erros.length > 0) {
      return response.status(400).json({ erro: erros.join(" ") });
    }

    const servidorAtualizado = await Servidor.atualizarServidor(id, servidor);

    if (!servidorAtualizado) {
      return response.status(404).json({ erro: "Servidor nao encontrado." });
    }

    return response.json(servidorAtualizado);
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

    const removido = await Servidor.removerServidor(id);

    if (!removido) {
      return response.status(404).json({ erro: "Servidor nao encontrado." });
    }

    return response.json({ mensagem: "Servidor removido com sucesso." });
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
