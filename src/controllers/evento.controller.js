import * as eventoService from "../services/evento.service.js";

export function listar(req, res) {
  try {
    res.status(200).json(eventoService.listarEventos());
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao listar eventos." });
  }
}

export function detalhar(req, res) {
  try {
    const evento = eventoService.buscarEventoPorId(req.params.id);
    res.status(200).json(evento);
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao buscar evento." });
  }
}

export function criar(req, res) {
  try {
    const evento = eventoService.criarEvento(req.body, req.usuario.id);
    res.status(201).json(evento);
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao criar evento." });
  }
}

export function atualizar(req, res) {
  try {
    const evento = eventoService.atualizarEvento(req.params.id, req.body, req.usuario.id);
    res.status(200).json(evento);
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao atualizar evento." });
  }
}

export function remover(req, res) {
  try {
    eventoService.excluirEvento(req.params.id, req.usuario.id);
    res.status(204).send();
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao excluir evento." });
  }
}