const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const dashboardRoutes = require("./routes/dashboardRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");
const equipamentoRoutes = require("./routes/equipamentoRoutes");
const servidorRoutes = require("./routes/servidorRoutes");
const chamadoRoutes = require("./routes/chamadoRoutes");
const { testConnection } = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const frontendPath = path.join(__dirname, "..", "frontend");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(frontendPath));

app.get("/api/health", (request, response) => {
  response.json({ status: "ok", projeto: "Pineapple Co Gestao de TI" });
});

app.use("/api/dashboard", dashboardRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/equipamentos", equipamentoRoutes);
app.use("/api/servidores", servidorRoutes);
app.use("/api/chamados", chamadoRoutes);

app.use((request, response) => {
  response.status(404).json({ erro: "Rota não encontrada." });
});

app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ erro: "Erro interno no servidor." });
});

async function iniciarServidor() {
  try {
    await testConnection();
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao conectar no MySQL.");
    console.error(error.message);
    process.exit(1);
  }
}

iniciarServidor();
