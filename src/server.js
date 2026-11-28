import express from "express";
import authRoutes from "./routes/auth.routes.js";
import eventoRoutes from "./routes/evento.routes.js";
import inscricaoRoutes from "./routes/inscricao.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Gerenciamento de Eventos",
    rotas: [
      "POST /auth/cadastro",
      "POST /auth/login",
      "GET /auth/perfil",
      "GET /eventos",
      "GET /eventos/:id",
      "POST /eventos",
      "PUT /eventos/:id",
      "DELETE /eventos/:id",
      "POST /inscricoes",
      "GET /inscricoes",
      "PUT /inscricoes/:id"
    ]
  });
});

app.use("/auth", authRoutes);
app.use("/eventos", eventoRoutes);
app.use("/inscricoes", inscricaoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

app.use((erro, req, res, next) => {
  console.error(erro);
  if (res.headersSent) return next(erro);
  res.status(500).json({ erro: "Ocorreu um erro interno no servidor." });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});