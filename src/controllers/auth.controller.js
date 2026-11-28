import * as authService from "../services/auth.service.js";

export async function cadastro(req, res) {
  try {
    const usuario = await authService.cadastrarUsuario(req.body);
    res.status(201).json({ mensagem: "Usuário cadastrado com sucesso.", usuario });
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao cadastrar usuário." });
  }
}

export async function login(req, res) {
  try {
    const resultado = await authService.loginUsuario(req.body);
    res.status(200).json({ mensagem: "Login realizado com sucesso.", ...resultado });
  } catch (erro) {
    res.status(erro.status || 500).json({ erro: erro.mensagem || "Erro ao realizar login." });
  }
}

export function perfil(req, res) {
  res.status(200).json({ usuario: req.usuario });
}