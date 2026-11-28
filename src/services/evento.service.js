import { carregarDados, salvarDados, proximoId } from "../models/banco.model.js";

function validarTexto(valor) {
  return typeof valor === "string" && valor.trim().length > 0;
}

function validarEvento(dados) {
  if (!validarTexto(dados.titulo)) return "O título do evento é obrigatório.";
  if (!validarTexto(dados.descricao)) return "A descrição do evento é obrigatória.";
  if (!validarTexto(dados.local)) return "O local do evento é obrigatório.";
  if (!validarTexto(dados.data)) return "A data do evento é obrigatória.";

  const dataEvento = new Date(dados.data);
  if (Number.isNaN(dataEvento.getTime())) return "Informe uma data válida.";

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  if (dataEvento <= hoje) return "A data do evento deve ser uma data futura.";

  const vagas = Number(dados.vagas);
  if (!Number.isInteger(vagas) || vagas < 1) {
    return "A quantidade de vagas deve ser maior que zero.";
  }

  return null;
}

export function listarEventos() {
  const dados = carregarDados();
  return dados.eventos;
}

export function buscarEventoPorId(id) {
  const dados = carregarDados();
  const evento = dados.eventos.find(item => item.id === Number(id));
  if (!evento) throw { status: 404, mensagem: "Evento não encontrado." };
  return evento;
}

export function criarEvento(body, usuarioId) {
  const erro = validarEvento(body);
  if (erro) throw { status: 400, mensagem: erro };

  const dados = carregarDados();
  const evento = {
    id: proximoId(dados.eventos),
    titulo: body.titulo.trim(),
    descricao: body.descricao.trim(),
    local: body.local.trim(),
    data: body.data,
    vagas: Number(body.vagas),
    usuario_id: usuarioId
  };

  dados.eventos.push(evento);
  salvarDados(dados);
  return evento;
}

export function atualizarEvento(id, body, usuarioId) {
  const dados = carregarDados();
  const evento = dados.eventos.find(item => item.id === Number(id));

  if (!evento) throw { status: 404, mensagem: "Evento não encontrado." };
  if (evento.usuario_id !== usuarioId) {
    throw { status: 403, mensagem: "Você não pode editar um evento de outro usuário." };
  }

  const dadosAtualizados = {
    titulo: body.titulo ?? evento.titulo,
    descricao: body.descricao ?? evento.descricao,
    local: body.local ?? evento.local,
    data: body.data ?? evento.data,
    vagas: body.vagas ?? evento.vagas
  };

  const erro = validarEvento(dadosAtualizados);
  if (erro) throw { status: 400, mensagem: erro };

  evento.titulo = dadosAtualizados.titulo.trim();
  evento.descricao = dadosAtualizados.descricao.trim();
  evento.local = dadosAtualizados.local.trim();
  evento.data = dadosAtualizados.data;
  evento.vagas = Number(dadosAtualizados.vagas);

  salvarDados(dados);
  return evento;
}

export function excluirEvento(id, usuarioId) {
  const dados = carregarDados();
  const evento = dados.eventos.find(item => item.id === Number(id));

  if (!evento) throw { status: 404, mensagem: "Evento não encontrado." };
  if (evento.usuario_id !== usuarioId) {
    throw { status: 403, mensagem: "Você não pode excluir um evento de outro usuário." };
  }

  dados.eventos = dados.eventos.filter(item => item.id !== Number(id));
  dados.inscricoes = dados.inscricoes.filter(item => item.evento_id !== Number(id));
  salvarDados(dados);
}