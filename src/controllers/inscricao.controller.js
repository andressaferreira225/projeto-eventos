import * as inscricaoService from "../services/inscricao.service.js";

export function criar(req, res) {
  try {
    const inscricao = inscricaoService.criarInscricao(req.body.evento_id, req.usuario.id);
    res.status(201).json(inscricao);
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao realizar inscrição." });
  }
}

export function listar(req, res) {
  try {
    const lista = inscricaoService.listarInscricoesDoUsuario(req.usuario.id);
    res.status(200).json(lista);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao listar inscrições." });
  }
}

export function atualizar(req, res) {
  try {
    const inscricao = inscricaoService.atualizarStatusInscricao(
      req.params.id,
      req.body.status,
      req.usuario.id
    );
    res.status(200).json(inscricao);
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao atualizar inscrição." });
  }
}