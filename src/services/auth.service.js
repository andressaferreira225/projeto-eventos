import crypto from "node:crypto";
import { promisify } from "node:util";
import { carregarDados, salvarDados, proximoId } from "../models/banco.model.js";
import { tokens } from "../middlewares/auth.middleware.js";

const scrypt = promisify(crypto.scrypt);

function validarTexto(valor) {
  return typeof valor === "string" && valor.trim().length > 0;
}

export async function cadastrarUsuario({ nome, email, senha }) {
  if (!validarTexto(nome)) {
    throw { status: 400, mensagem: "O nome é obrigatório." };
  }
  if (!validarTexto(email)) {
    throw { status: 400, mensagem: "O e-mail é obrigatório." };
  }
  if (!validarTexto(senha) || senha.length < 6) {
    throw { status: 400, mensagem: "A senha deve possuir pelo menos 6 caracteres." };
  }

  const dados = carregarDados();
  const emailNormalizado = email.trim().toLowerCase();

  if (dados.usuarios.find(u => u.email === emailNormalizado)) {
    throw { status: 400, mensagem: "Este e-mail já está cadastrado." };
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const senhaHash = await scrypt(senha, salt, 64);

  const usuario = {
    id: proximoId(dados.usuarios),
    nome: nome.trim(),
    email: emailNormalizado,
    senha: `${salt}:${senhaHash.toString("hex")}`
  };

  dados.usuarios.push(usuario);
  salvarDados(dados);

  return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

export async function loginUsuario({ email, senha }) {
  if (!validarTexto(email) || !validarTexto(senha)) {
    throw { status: 400, mensagem: "Informe o e-mail e a senha." };
  }

  const dados = carregarDados();
  const emailNormalizado = email.trim().toLowerCase();
  const usuario = dados.usuarios.find(item => item.email === emailNormalizado);

  if (!usuario) {
    throw { status: 401, mensagem: "E-mail ou senha incorretos." };
  }

  const [salt, hashHex] = usuario.senha.split(":");
  if (!salt || !hashHex) {
    throw { status: 401, mensagem: "E-mail ou senha incorretos." };
  }

  const hashSalvo = Buffer.from(hashHex, "hex");
  const hashDigitado = await scrypt(senha, salt, 64);

  if (hashSalvo.length !== hashDigitado.length || !crypto.timingSafeEqual(hashSalvo, hashDigitado)) {
    throw { status: 401, mensagem: "E-mail ou senha incorretos." };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const usuarioAutenticado = { id: usuario.id, nome: usuario.nome, email: usuario.email };
  tokens.set(token, usuarioAutenticado);

  return { token, usuario: usuarioAutenticado };
}