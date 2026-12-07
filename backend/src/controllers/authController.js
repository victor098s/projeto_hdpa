const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); // Certifique-se de instalar: npm install bcrypt
const pool = require("../config/database");

async function login(req, res) {
  try {
    const { email, password } = req.body;

    // 1. Validação de campos obrigatórios
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Os campos de email e senha são obrigatórios!" });
    }

    // 2. Busca o usuário no banco
    const result = await pool.query(
      "SELECT id, email, senha FROM cliente WHERE email = $1",
      [email],
    );

    const user = result.rows[0];

    // 3. Validação genérica (se o usuário não existir)
    if (!user) {
      return res.status(401).json({ message: "E-mail ou senha inválidos." });
    }

    // 4. Comparação segura da senha usando bcrypt
    // (Isso assume que você salvou a senha usando bcrypt.hash no cadastro)
    const passwordMatch = await bcrypt.compare(password, user.senha);

    if (!passwordMatch) {
      return res.status(401).json({ message: "E-mail ou senha inválidos." });
    }

    // 5. Criação do Payload e Token (incluindo o ID do usuário)
    const payload = { 
      id: user.id,
      email: user.email 
    };
    
    const secret = process.env.CHAVE_JWT;
    
    if (!secret) {
      throw new Error("A chave secreta JWT não está configurada nas variáveis de ambiente.");
    }

    const token = jwt.sign(payload, secret, { expiresIn: "2h" });

    // 6. Retorno de sucesso
    return res.status(200).json({ token });

  } catch (erro) {
    // Evite expor detalhes internos do erro (erro.message) para o cliente em produção
    console.error("Erro no login:", erro); 
    
    return res.status(500).json({
      message: "Não foi possível realizar o login devido a um erro interno.",
    });
  }
}

module.exports = { login };