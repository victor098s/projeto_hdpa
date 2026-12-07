<<<<<<< Updated upstream
import { useState } from "react";
=======
// Importação de Hooks essenciais do React para gerenciamento de estado
import { useState, useEffect } from "react";
// Importação do Hook do react-router-dom para gerenciar o redirecionamento de páginas
import { useNavigate } from "react-router-dom";

// Importações de estilização (CSS Modules) e arquivos de imagens/logos locais
>>>>>>> Stashed changes
import styles from "./home.module.css";

// CORREÇÃO: Adicionado o nome do arquivo 'LOGO2.png' ao final do caminho
import logoImage from "../../assets/LOGO2.png";
import banner from "../../assets/banner2.png";
import enemLogo from "../../assets/enem.png";
import uspLogo from "../../assets/usp.png";
import unicampLogo from "../../assets/unicamp.png";
// import unespLogo from '../../assets/unesp.png';
import pucLogo from "../../assets/puc.png";

import tupiImage from "../../assets/tupi.png";
<<<<<<< Updated upstream

=======

import Enem from "../Faculdades/Enem/Enem";

// Importação dos componentes das páginas internas de cada faculdade
import Usp from "../Faculdades/Usp/Usp";
import Unicamp from "../Faculdades/Unicamp/Unicamp";
import Unesp from "../Faculdades/Unesp/Unesp";
import Puccamp from "../Faculdades/Puccamp/Puccamp";

// Importação de ícones vetoriais da biblioteca lucide-react

import pdfSimulado from "../../assets/SIMULADOS.pdf";
import manualDoUsuario from "../../assets/MANUAL DO USUÁRIO.pdf";

>>>>>>> Stashed changes
import {
  BookOpen,
  ClipboardPen,
  BarChart3,
  UserCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

<<<<<<< Updated upstream
=======
// Array de objetos contendo as informações que preencherão os cards do carrossel
>>>>>>> Stashed changes
  const universityCards = [
    { nome: "ENEM", logo: enemLogo },
    { nome: "USP", logo: uspLogo },
    { nome: "UNICAMP", logo: unicampLogo },
    // { nome: 'UNESP', logo: unespLogo },
    { nome: "PUC", logo: pucLogo },
  ];

  const visibleCards = universityCards.slice(currentSlide, currentSlide + 3);

<<<<<<< Updated upstream
=======
  // Função para redirecionar o usuário até a rota do Banco de Questões
// Funções de navegação do carrossel (Avançar e Voltar) com validação de limites

  const irParaBancoDeQuestoes = () => {
    navigate("/bq");
  };

  const irParaDesempenho = () => {
    navigate("/desempenho");
  };

  const irParaSimulado = () => {
    window.open(pdfSimulado, "_blank", "noopener,noreferrer");
  };

  const abrirManualDoUsuario = () => {
    window.open(manualDoUsuario, "_blank", "noopener,noreferrer");
    setPerfilAberto(false);
  };

>>>>>>> Stashed changes
  const nextSlide = () => {
    if (currentSlide < universityCards.length - 3) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoArea}>
          <img src={logoImage} alt="Logo" className={styles.logoImage} />
        </div>

        <div className={styles.menu}>
          <div className={styles.menuItem}>
            <BookOpen size={24} />
            <span>Banco de Questões</span>
          </div>

          <div className={styles.menuItem}>
            <ClipboardPen size={24} />
            <span>Simulados</span>
          </div>

          <div className={styles.menuItem}>
            <BarChart3 size={24} />
            <span>Meu Desempenho</span>
          </div>
        </div>

        <button className={styles.profileButton}>
          <UserCircle2 size={34} />
        </button>
      </header>

      <section className={styles.hero}>
        <img src={banner} alt="Banner" className={styles.heroImage} />
      </section>

      <section className={styles.section}>
        <h2>Escolas Universitárias</h2>

        <div className={styles.carouselWrapper}>
          <button className={styles.arrowButton} onClick={prevSlide}>
            <ChevronLeft size={22} />
          </button>

          <div className={styles.carousel}>
            {visibleCards.map((university) => (
              <div key={university.nome} className={styles.uniCard}>
                <img
                  src={university.logo}
                  alt={university.nome}
                  className={styles.uniLogo}
                />
              </div>
            ))}
          </div>

          <button className={styles.arrowButton} onClick={nextSlide}>
            <ChevronRight size={22} />
          </button>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Visão Geral</h2>
        <div className={styles.overview}>
          <div className={styles.card}>
            <h3>ABRIL</h3>
            <div className={styles.pieChart}></div>
            <div className={styles.progressArea}>
              <div className={styles.progress}>
                <span>ACERTOS</span>
                <strong>87%</strong>
              </div>
              <div className={`${styles.progress} ${styles.progressDark}`}>
                <span>ERROS</span>
                <strong>13%</strong>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <h3>GRÁFICO DE EVOLUÇÃO</h3>

            <div className={styles.barChart}>
              <div className={styles.barRow}>
                <span>ABR</span>
                <div className={`${styles.bar} ${styles.bar1}`} />
              </div>

              <div className={styles.barRow}>
                <span>MAR</span>
                <div className={`${styles.bar} ${styles.bar2}`} />
              </div>

              <div className={styles.barRow}>
                <span>FEV</span>
                <div className={`${styles.bar} ${styles.bar3}`} />
              </div>

              <div className={styles.barRow}>
                <span>JAN</span>
                <div className={`${styles.bar} ${styles.bar4}`} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Avaliações</h2>
        <div className={styles.reviewCard}>
          <img src={tupiImage} alt="Usuário" />
          <div className={styles.reviewContent}>
            <div className={styles.reviewTop}>
              <h4>ANTÔNIO TUPINAMBÁ</h4>
              <div className={styles.stars}>★★★★★</div>
            </div>
            <p>
              Usei recentemente um site de questões de vestibulares focado em
              Linguagens e tive uma experiência muito positiva. A plataforma é
              bem organizada, com exercícios atualizados e separados por temas.
            </p>
          </div>
        </div>
      </section>
      <footer className={styles.footer}></footer>
    </div>
  );
}
