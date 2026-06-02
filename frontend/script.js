const DASHBOARD_API_URL = "/api/dashboard";

const screens = document.querySelectorAll(".app-screen");
const navigationButtons = document.querySelectorAll("[data-screen-target]");
const navButtons = document.querySelectorAll(".main-nav .nav-button");

function byId(id) {
  return document.getElementById(id);
}

function limparTexto(valor) {
  return String(valor || "").trim();
}

function escaparHTML(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function classeStatus(status) {
  return limparTexto(status)
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function statusPill(status) {
  return `<span class="status ${classeStatus(status)}">${escaparHTML(status)}</span>`;
}

function formatarData(dataISO) {
  if (!dataISO) {
    return "-";
  }

  const partes = dataISO.split("-");
  if (partes.length !== 3) {
    return escaparHTML(dataISO);
  }

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function dataHoje() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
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

async function tratarResposta(response) {
  const dados = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(dados?.erro || "Nao foi possivel concluir a operacao.");
  }

  return dados;
}

function acoesTabela(modulo, id) {
  return `
    <div class="cell-actions">
      <button type="button" class="btn btn-edit" data-module="${modulo}" data-action="edit" data-id="${id}">Editar</button>
      <button type="button" class="btn btn-delete" data-module="${modulo}" data-action="delete" data-id="${id}">Remover</button>
    </div>
  `;
}

const dashboard = {
  equipamentos: byId("dashboardEquipamentos"),
  servidores: byId("dashboardServidores"),
  chamados: byId("dashboardChamados"),
  usuarios: byId("dashboardUsuarios")
};

const modulos = {
  equipamentos: {
    api: "/api/equipamentos",
    singular: "equipamento",
    plural: "equipamentos",
    form: byId("equipamentoForm"),
    idInput: byId("equipamentoId"),
    title: byId("equipamentoFormTitle"),
    hint: byId("equipamentoFormHint"),
    table: byId("equipamentosTabela"),
    counter: byId("equipamentoContador"),
    alert: byId("equipamentoAlerta"),
    resetButton: byId("btnLimparEquipamento"),
    reloadButton: byId("btnRecarregarEquipamentos"),
    items: [],
    loaded: false,
    getData() {
      return {
        nome: limparTexto(byId("equipamentoNome").value),
        tipo: limparTexto(byId("equipamentoTipo").value),
        ip: limparTexto(byId("equipamentoIp").value),
        status: limparTexto(byId("equipamentoStatus").value)
      };
    },
    validate(equipamento) {
      if (equipamento.nome.length < 2) return "Informe o nome do equipamento.";
      if (equipamento.tipo.length < 2) return "Informe o tipo do equipamento.";
      if (!ipValido(equipamento.ip)) return "Informe um IPv4 valido.";
      if (!equipamento.status) return "Selecione o status.";
      return "";
    },
    reset(focar = true) {
      this.form.reset();
      this.idInput.value = "";
      byId("equipamentoStatus").value = "Ativo";
      this.title.textContent = "Novo equipamento";
      this.hint.textContent = "";
      if (focar) byId("equipamentoNome").focus();
    },
    fill(equipamento) {
      this.idInput.value = equipamento.id;
      byId("equipamentoNome").value = equipamento.nome;
      byId("equipamentoTipo").value = equipamento.tipo;
      byId("equipamentoIp").value = equipamento.ip;
      byId("equipamentoStatus").value = equipamento.status;
      this.title.textContent = "Editar equipamento";
      this.hint.textContent = `Alterando registro #${equipamento.id}.`;
      byId("equipamentoNome").focus();
    },
    render() {
      this.counter.textContent = `${this.items.length} equipamento${this.items.length === 1 ? "" : "s"} cadastrado${this.items.length === 1 ? "" : "s"}`;

      if (this.items.length === 0) {
        this.table.innerHTML = '<tr><td colspan="6" class="empty">Nenhum equipamento cadastrado.</td></tr>';
        return;
      }

      this.table.innerHTML = this.items.map((equipamento) => `
        <tr>
          <td>${equipamento.id}</td>
          <td>${escaparHTML(equipamento.nome)}</td>
          <td>${escaparHTML(equipamento.tipo)}</td>
          <td>${escaparHTML(equipamento.ip)}</td>
          <td>${statusPill(equipamento.status)}</td>
          <td>${acoesTabela("equipamentos", equipamento.id)}</td>
        </tr>
      `).join("");
    }
  },

  servidores: {
    api: "/api/servidores",
    singular: "servidor",
    plural: "servidores",
    form: byId("servidorForm"),
    idInput: byId("servidorId"),
    title: byId("servidorFormTitle"),
    hint: byId("servidorFormHint"),
    table: byId("servidoresTabela"),
    counter: byId("servidorContador"),
    alert: byId("servidorAlerta"),
    resetButton: byId("btnLimparServidor"),
    reloadButton: byId("btnRecarregarServidores"),
    items: [],
    loaded: false,
    getData() {
      return {
        nome: limparTexto(byId("servidorNome").value),
        funcao: limparTexto(byId("servidorFuncao").value),
        sistema_operacional: limparTexto(byId("servidorSistema").value),
        ip: limparTexto(byId("servidorIp").value)
      };
    },
    validate(servidor) {
      if (servidor.nome.length < 2) return "Informe o nome do servidor.";
      if (servidor.funcao.length < 3) return "Informe a funcao do servidor.";
      if (servidor.sistema_operacional.length < 2) return "Informe o sistema operacional.";
      if (!ipValido(servidor.ip)) return "Informe um IPv4 valido.";
      return "";
    },
    reset(focar = true) {
      this.form.reset();
      this.idInput.value = "";
      this.title.textContent = "Novo servidor";
      this.hint.textContent = "";
      if (focar) byId("servidorNome").focus();
    },
    fill(servidor) {
      this.idInput.value = servidor.id;
      byId("servidorNome").value = servidor.nome;
      byId("servidorFuncao").value = servidor.funcao;
      byId("servidorSistema").value = servidor.sistema_operacional;
      byId("servidorIp").value = servidor.ip;
      this.title.textContent = "Editar servidor";
      this.hint.textContent = `Alterando registro #${servidor.id}.`;
      byId("servidorNome").focus();
    },
    render() {
      this.counter.textContent = `${this.items.length} servidor${this.items.length === 1 ? "" : "es"} cadastrado${this.items.length === 1 ? "" : "s"}`;

      if (this.items.length === 0) {
        this.table.innerHTML = '<tr><td colspan="6" class="empty">Nenhum servidor cadastrado.</td></tr>';
        return;
      }

      this.table.innerHTML = this.items.map((servidor) => `
        <tr>
          <td>${servidor.id}</td>
          <td>${escaparHTML(servidor.nome)}</td>
          <td>${escaparHTML(servidor.funcao)}</td>
          <td>${escaparHTML(servidor.sistema_operacional)}</td>
          <td>${escaparHTML(servidor.ip)}</td>
          <td>${acoesTabela("servidores", servidor.id)}</td>
        </tr>
      `).join("");
    }
  },

  usuarios: {
    api: "/api/usuarios",
    singular: "usuario",
    plural: "usuarios",
    form: byId("usuarioForm"),
    idInput: byId("usuarioId"),
    title: byId("usuarioFormTitle"),
    hint: byId("usuarioFormHint"),
    table: byId("usuariosTabela"),
    counter: byId("usuarioContador"),
    alert: byId("usuarioAlerta"),
    resetButton: byId("btnLimparUsuario"),
    reloadButton: byId("btnRecarregarUsuarios"),
    items: [],
    loaded: false,
    getData() {
      return {
        nome: limparTexto(byId("usuarioNome").value),
        email: limparTexto(byId("usuarioEmail").value).toLowerCase(),
        cargo: limparTexto(byId("usuarioCargo").value),
        departamento: limparTexto(byId("usuarioDepartamento").value)
      };
    },
    validate(usuario) {
      if (usuario.nome.length < 3) return "Informe o nome do usuario.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(usuario.email)) return "Informe um email valido.";
      if (usuario.cargo.length < 2) return "Informe o cargo.";
      if (usuario.departamento.length < 2) return "Informe o departamento.";
      return "";
    },
    reset(focar = true) {
      this.form.reset();
      this.idInput.value = "";
      this.title.textContent = "Novo usuario";
      this.hint.textContent = "";
      if (focar) byId("usuarioNome").focus();
    },
    fill(usuario) {
      this.idInput.value = usuario.id;
      byId("usuarioNome").value = usuario.nome;
      byId("usuarioEmail").value = usuario.email;
      byId("usuarioCargo").value = usuario.cargo;
      byId("usuarioDepartamento").value = usuario.departamento;
      this.title.textContent = "Editar usuario";
      this.hint.textContent = `Alterando registro #${usuario.id}.`;
      byId("usuarioNome").focus();
    },
    render() {
      this.counter.textContent = `${this.items.length} usuario${this.items.length === 1 ? "" : "s"} cadastrado${this.items.length === 1 ? "" : "s"}`;

      if (this.items.length === 0) {
        this.table.innerHTML = '<tr><td colspan="6" class="empty">Nenhum usuario cadastrado.</td></tr>';
        return;
      }

      this.table.innerHTML = this.items.map((usuario) => `
        <tr>
          <td>${usuario.id}</td>
          <td>${escaparHTML(usuario.nome)}</td>
          <td>${escaparHTML(usuario.email)}</td>
          <td>${escaparHTML(usuario.cargo)}</td>
          <td>${escaparHTML(usuario.departamento)}</td>
          <td>${acoesTabela("usuarios", usuario.id)}</td>
        </tr>
      `).join("");
    }
  },

  chamados: {
    api: "/api/chamados",
    singular: "chamado",
    plural: "chamados",
    form: byId("chamadoForm"),
    idInput: byId("chamadoId"),
    title: byId("chamadoFormTitle"),
    hint: byId("chamadoFormHint"),
    table: byId("chamadosTabela"),
    counter: byId("chamadoContador"),
    alert: byId("chamadoAlerta"),
    resetButton: byId("btnLimparChamado"),
    reloadButton: byId("btnRecarregarChamados"),
    items: [],
    loaded: false,
    getData() {
      return {
        titulo: limparTexto(byId("chamadoTitulo").value),
        descricao: limparTexto(byId("chamadoDescricao").value),
        status: limparTexto(byId("chamadoStatus").value),
        data_abertura: limparTexto(byId("chamadoData").value)
      };
    },
    validate(chamado) {
      if (chamado.titulo.length < 3) return "Informe o titulo do chamado.";
      if (chamado.descricao.length < 5) return "Informe a descricao do chamado.";
      if (!chamado.status) return "Selecione o status.";
      if (!dataValida(chamado.data_abertura)) return "Informe uma data valida.";
      return "";
    },
    reset(focar = true) {
      this.form.reset();
      this.idInput.value = "";
      byId("chamadoStatus").value = "Aberto";
      byId("chamadoData").value = dataHoje();
      this.title.textContent = "Novo chamado";
      this.hint.textContent = "";
      if (focar) byId("chamadoTitulo").focus();
    },
    fill(chamado) {
      this.idInput.value = chamado.id;
      byId("chamadoTitulo").value = chamado.titulo;
      byId("chamadoDescricao").value = chamado.descricao;
      byId("chamadoStatus").value = chamado.status;
      byId("chamadoData").value = chamado.data_abertura;
      this.title.textContent = "Editar chamado";
      this.hint.textContent = `Alterando registro #${chamado.id}.`;
      byId("chamadoTitulo").focus();
    },
    render() {
      this.counter.textContent = `${this.items.length} chamado${this.items.length === 1 ? "" : "s"} cadastrado${this.items.length === 1 ? "" : "s"}`;

      if (this.items.length === 0) {
        this.table.innerHTML = '<tr><td colspan="6" class="empty">Nenhum chamado cadastrado.</td></tr>';
        return;
      }

      this.table.innerHTML = this.items.map((chamado) => `
        <tr>
          <td>${chamado.id}</td>
          <td>${escaparHTML(chamado.titulo)}</td>
          <td>${escaparHTML(chamado.descricao)}</td>
          <td>${statusPill(chamado.status)}</td>
          <td>${formatarData(chamado.data_abertura)}</td>
          <td>${acoesTabela("chamados", chamado.id)}</td>
        </tr>
      `).join("");
    }
  }
};

function mostrarAlerta(nomeModulo, mensagem, tipo = "success") {
  const modulo = modulos[nomeModulo];
  clearTimeout(modulo.alertTimer);
  modulo.alert.textContent = mensagem;
  modulo.alert.className = `alert show ${tipo}`;

  modulo.alertTimer = setTimeout(() => {
    modulo.alert.className = "alert";
    modulo.alert.textContent = "";
  }, 3500);
}

async function carregarDashboard() {
  try {
    const response = await fetch(DASHBOARD_API_URL);
    const dados = await tratarResposta(response);

    dashboard.equipamentos.textContent = dados.equipamentos ?? 0;
    dashboard.servidores.textContent = dados.servidores ?? 0;
    dashboard.chamados.textContent = dados.chamados ?? 0;
    dashboard.usuarios.textContent = dados.usuarios ?? 0;
  } catch (error) {
    dashboard.equipamentos.textContent = "0";
    dashboard.servidores.textContent = "0";
    dashboard.chamados.textContent = "0";
    dashboard.usuarios.textContent = "0";
  }
}

async function carregarModulo(nomeModulo, forcar = false) {
  const modulo = modulos[nomeModulo];

  if (!forcar && modulo.loaded) {
    modulo.render();
    return;
  }

  try {
    modulo.counter.textContent = "Carregando...";
    const response = await fetch(modulo.api);
    modulo.items = await tratarResposta(response);
    modulo.loaded = true;
    modulo.render();
  } catch (error) {
    modulo.items = [];
    modulo.loaded = false;
    modulo.render();
    mostrarAlerta(nomeModulo, error.message, "error");
  }
}

function mostrarTela(nomeTela) {
  screens.forEach((screen) => {
    screen.hidden = screen.id !== `tela-${nomeTela}`;
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.screenTarget === nomeTela);
  });

  if (nomeTela === "dashboard") {
    carregarDashboard();
    return;
  }

  if (modulos[nomeTela]) {
    carregarModulo(nomeTela);
  }
}

async function salvarModulo(nomeModulo, event) {
  event.preventDefault();

  const modulo = modulos[nomeModulo];
  const dados = modulo.getData();
  const erro = modulo.validate(dados);

  if (erro) {
    mostrarAlerta(nomeModulo, erro, "error");
    return;
  }

  const id = modulo.idInput.value;
  const editando = Boolean(id);

  try {
    const response = await fetch(editando ? `${modulo.api}/${id}` : modulo.api, {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });

    await tratarResposta(response);
    modulo.reset();
    await carregarModulo(nomeModulo, true);
    await carregarDashboard();
    mostrarAlerta(nomeModulo, `${modulo.singular[0].toUpperCase()}${modulo.singular.slice(1)} salvo com sucesso.`);
  } catch (error) {
    mostrarAlerta(nomeModulo, error.message, "error");
  }
}

async function removerModulo(nomeModulo, id) {
  const modulo = modulos[nomeModulo];

  if (!confirm(`Remover ${modulo.singular} #${id}?`)) {
    return;
  }

  try {
    const response = await fetch(`${modulo.api}/${id}`, {
      method: "DELETE"
    });

    await tratarResposta(response);
    modulo.reset();
    await carregarModulo(nomeModulo, true);
    await carregarDashboard();
    mostrarAlerta(nomeModulo, `${modulo.singular[0].toUpperCase()}${modulo.singular.slice(1)} removido com sucesso.`);
  } catch (error) {
    mostrarAlerta(nomeModulo, error.message, "error");
  }
}

function registrarModulo(nomeModulo) {
  const modulo = modulos[nomeModulo];

  modulo.form.addEventListener("submit", (event) => salvarModulo(nomeModulo, event));
  modulo.resetButton.addEventListener("click", () => modulo.reset());
  modulo.reloadButton.addEventListener("click", () => carregarModulo(nomeModulo, true));

  modulo.table.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);

    if (button.dataset.action === "edit") {
      const item = modulo.items.find((registro) => Number(registro.id) === id);

      if (item) {
        modulo.fill(item);
      }

      return;
    }

    if (button.dataset.action === "delete") {
      removerModulo(nomeModulo, id);
    }
  });
}

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mostrarTela(button.dataset.screenTarget);
  });
});

byId("btnRecarregarDashboard").addEventListener("click", carregarDashboard);

Object.keys(modulos).forEach((nomeModulo) => {
  registrarModulo(nomeModulo);
});

document.addEventListener("DOMContentLoaded", () => {
  modulos.equipamentos.reset(false);
  modulos.chamados.reset(false);
  mostrarTela("dashboard");
});
