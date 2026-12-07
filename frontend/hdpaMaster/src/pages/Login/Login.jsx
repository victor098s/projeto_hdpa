<<<<<<< Updated upstream
import React, { useEffect, useState } from "react";
=======
// Importa React e o hook useState, usado para guardar valores que mudam na tela.
import React, { useState } from "react";
// Carrega os estilos isolados desta página.
>>>>>>> Stashed changes
import styles from "./Login.module.css";
// Aplica também os estilos globais compartilhados pelo aplicativo.
import "../../index.css";
<<<<<<< Updated upstream
import logo from "../../assets/logo.png";
import emailImg from "../../assets/email.png";
import senhaImg from "../../assets/padlock.png";
import { useNavigate } from "react-router-dom";
import { getToken, isTokenExpired, setToken } from "../../utils/auth";

// Tela de autenticação: coleta e-mail/senha, chama a API e salva o token retornado.
function Login() {
  // Estados ligados aos inputs do formulário.
=======
// Importa as imagens usadas no formulário.
import logo from "../../assets/LOGO2.png";
import emailImg from "../../assets/email.png";
import senhaImg from "../../assets/padlock.png";
// Importa ferramentas de navegação; useNavigate permite ir para outra rota.
import { Navigate, useNavigate } from "react-router-dom";

// Define a página e todo o comportamento do formulário de login.
function Login() {
  // Guarda o e-mail digitado e atualiza o componente a cada mudança.
>>>>>>> Stashed changes
  const [email, setEmail] = useState("");
  // Guarda a senha digitada e atualiza o componente a cada mudança.
  const [password, setPassword] = useState("");
<<<<<<< Updated upstream
  const navigate = useNavigate();

  // Se já existir um token válido, evita mostrar o login novamente.
  useEffect(() => {
    const token = getToken();
    if (token && !isTokenExpired(token)) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  // Envia as credenciais para o backend e trata sucesso ou erro de autenticação.
=======

  // Cria a função usada para navegar entre as páginas do aplicativo.
  const navigate = useNavigate();

  // Envia as credenciais ao servidor quando o formulário é submetido.
>>>>>>> Stashed changes
  async function handleLogin(event) {
    // Evita que o navegador recarregue a página ao enviar o formulário.
    event.preventDefault();

<<<<<<< Updated upstream
    // Validação simples para não chamar a API com campos vazios.
=======
    // Confere se os dois campos foram preenchidos antes de chamar a API.
>>>>>>> Stashed changes
    if (!email || !password) {
      // Informa ao usuário que faltam dados.
      alert("Preencha e-mail e senha.");
      // Interrompe o envio enquanto houver campos vazios.
      return;
    }

<<<<<<< Updated upstream
// Fiz a alteração da URL para a versão que foi hospedada o bcakend


    try {
      const response = await fetch("https://project-hdpavictor098s.onrender.com/auth/login", {
=======
    // Captura falhas de rede, respostas inválidas e outros erros do login.
    try {
      // Faz uma requisição HTTP POST para a rota de autenticação do backend.
      const response = await fetch("http://localhost:3000/auth/login", {
        // Informa que o corpo da requisição será enviado em formato JSON.
>>>>>>> Stashed changes
        method: "POST",
        // Define o tipo de conteúdo enviado ao servidor.
        headers: { "Content-Type": "application/json" },
        // Converte e-mail e senha em JSON para enviar no corpo da requisição.
        body: JSON.stringify({ email, password }),
      });

      // Trata respostas HTTP que indicam falha no login.
      if (!response.ok) {
        // Lê a mensagem devolvida pelo servidor.
        const data = await response.json();
<<<<<<< Updated upstream
        throw new Error(data.message || data.mensagem || "Falha no login");
=======
        // Lança um erro para exibir a mensagem no bloco catch.
        throw new Error(data.mensagem || "Falha no login");
>>>>>>> Stashed changes
      }

      // Lê os dados da resposta de sucesso, incluindo o token de acesso.
      const data = await response.json();
<<<<<<< Updated upstream
      setToken(data.token);
      navigate("/home");
=======
      // Guarda o token no armazenamento local para uso em próximas requisições.
      localStorage.setItem("jwtToken", data.token);
      // Leva o usuário autenticado à página inicial.
      navigate("/home")
>>>>>>> Stashed changes

    // Exibe ao usuário qualquer erro ocorrido durante o processo.
    } catch (error) {
      // Mostra para o usuário a mensagem enviada pela API ou o erro padrão.
      alert(error.message);
    }
  }

  // Desenha os elementos visuais da página de login.
  return (
    // Agrupa a tela em áreas esquerda e direita, estilizadas pelo CSS Module.
    <div className={styles.container}>
      {/* Área esquerda reservada para a imagem definida no CSS. */}
      <div className={styles.left}></div>
      {/* Área direita que contém o logotipo e o formulário. */}
      <div className={styles.right}>
<<<<<<< Updated upstream
        {/* Área visual do logo acima do formulário. */}
=======
        {/* Agrupa e posiciona o logotipo. */}
>>>>>>> Stashed changes
        <div className={styles.alignLogo}>
          <div className={styles.logo}>
            {/* Mostra a imagem da marca. */}
            <img src={logo} alt="logo" />
          </div>
        </div>

<<<<<<< Updated upstream
        {/* Formulário controlado: cada input atualiza seu respectivo estado. */}
=======
        {/* O evento onSubmit chama a função que autentica o usuário. */}
>>>>>>> Stashed changes
        <form className={styles.LoginBox} id="loginForm" onSubmit={handleLogin}>
          {/* Título apresentado acima dos campos. */}
          <h2>Acesse a plataforma</h2>

          {/* Rótulo e campo para digitar o e-mail. */}
          <label className={styles.label}>
            E-mail
            <div className={styles.inputImg}>
              {/* Ícone que identifica o campo de e-mail. */}
              <img src={emailImg} alt="email" />

              {/* Este campo mostra o estado email e atualiza esse estado ao digitar. */}
              <input
                id="email"
                type="email"
                className={styles.input}
                placeholder="Digite o seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </label>

          {/* Rótulo e campo para digitar a senha. */}
          <label className={styles.label}>
            Senha
            <div className={styles.inputImg}>
              {/* Ícone que identifica o campo de senha. */}
              <img src={senhaImg} alt="senha" />
              {/* Este campo oculta a senha e atualiza o estado password ao digitar. */}
              <input
                id="password"
                type="password"
                className={styles.input}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </label>

          {/* Botão que envia o formulário e inicia o login. */}
          <input className={styles.btnSubmit} type="submit" value="ENTRAR" />
        </form>
      </div>
    </div>
  );
}

export default Login;
