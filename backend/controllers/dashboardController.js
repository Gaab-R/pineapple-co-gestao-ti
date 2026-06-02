const Dashboard = require("../models/dashboardModel");

async function resumo(request, response) {
  try {
    const dados = await Dashboard.obterResumo();
    return response.json(dados);
  } catch (error) {
    console.error(error);
    return response.status(500).json({ erro: "Erro interno no servidor." });
  }
}

module.exports = {
  resumo
};
