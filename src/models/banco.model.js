import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const arquivoDados = path.join(__dirname, "..", "..", "dados.json");

export function carregarDados() {
  if (!fs.existsSync(arquivoDados)) {
    const dadosIniciais = {
      usuarios: [],
      eventos: [],
      inscricoes: []
    };

    fs.writeFileSync(
      arquivoDados,
      JSON.stringify(dadosIniciais, null, 2),
      "utf8"
    );

    return dadosIniciais;
  }

  try {
    const conteudo = fs.readFileSync(arquivoDados, "utf8");
    const dados = JSON.parse(conteudo);

    return {
      usuarios: Array.isArray(dados.usuarios) ? dados.usuarios : [],
      eventos: Array.isArray(dados.eventos) ? dados.eventos : [],
      inscricoes: Array.isArray(dados.inscricoes) ? dados.inscricoes : []
    };
  } catch {
    throw new Error("Não foi possível ler o arquivo de dados.");
  }
}

export function salvarDados(dados) {
  fs.writeFileSync(arquivoDados, JSON.stringify(dados, null, 2), "utf8");
}

export function proximoId(lista) {
  if (lista.length === 0) return 1;
  return Math.max(...lista.map(item => Number(item.id) || 0)) + 1;
}