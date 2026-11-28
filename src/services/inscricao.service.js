import { carregarDados, salvarDados, proximoId } from "../models/banco.model.js";

export function criarInscricao(eventoIdRaw, usuarioId) {
  const eventoId = Number(eventoIdRaw);
  if (!Number.isInteger(eventoId) || eventoId < 1) {
    throw { status: 400, mensagem: "Informe um evento válido." };
  }

  const dados = carregarDados();
  const evento = dados.eventos.find(item => item.id === eventoId);
  if (!evento) throw { status: 404, mensagem: "Evento não encontrado." };

  const jaInscrito = dados.inscricoes.find(
    item => item.evento_id === eventoId && item.usuario_id === usuarioId && item.status === "ativa"
  );
  if (jaInscrito) throw { status: 400, mensagem: "Você já está inscrito neste evento." };

  const inscricoesAtivas = dados.inscricoes.filter(
    item => item.evento_id === eventoId && item.status === "ativa"
  ).length;
  if (inscricoesAtivas >= evento.vagas) {
    throw { status: 400, mensagem: "Não há vagas disponíveis para este evento." };
  }

  const inscricao = {
    id: proximoId(dados.inscricoes),
    evento_id: eventoId,
    usuario_id: usuarioId,
    data_inscricao: new Date().toISOString().split("T")[0],
    status: "ativa"
  };

  dados.inscricoes.push(inscricao);
  salvarDados(dados);
  return inscricao;
}

export function listarInscricoesDoUsuario(usuarioId) {
  const dados = carregarDados();
  return dados.inscricoes
    .filter(item => item.usuario_id === usuarioId)
    .map(inscricao => {
      const evento = dados.eventos.find(item => item.id === inscricao.evento_id);
      return { ...inscricao, evento: evento || null };
    });
}

export function atualizarStatusInscricao(id, status, usuarioId) {
  const dados = carregarDados();
  const inscricao = dados.inscricoes.find(item => item.id === Number(id));

  if (!inscricao) throw { status: 404, mensagem: "Inscrição não encontrada." };
  if (inscricao.usuario_id !== usuarioId) {
    throw { status: 403, mensagem: "Você não pode alterar a inscrição de outro usuário." };
  }

  const novoStatus = status || "cancelada";
  if (novoStatus !== "ativa" && novoStatus !== "cancelada") {
    throw { status: 400, mensagem: "Status inválido: use 'ativa' ou 'cancelada'." };
  }

  inscricao.status = novoStatus;
  salvarDados(dados);
  return inscricao;
}