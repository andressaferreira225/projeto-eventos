export const tokens = new Map();

function obterToken(req) {
  const autorizacao = req.headers.authorization;
  if (!autorizacao || !autorizacao.startsWith("Bearer ")) {
    return null;
  }
  return autorizacao.substring(7).trim();
}

export function autenticar(req, res, next) {
  const token = obterToken(req);

  if (!token || !tokens.has(token)) {
    return res.status(401).json({
      erro: "É necessário fazer login para acessar esta rota."
    });
  }

  req.usuario = tokens.get(token);
  req.token = token;
  next();
}