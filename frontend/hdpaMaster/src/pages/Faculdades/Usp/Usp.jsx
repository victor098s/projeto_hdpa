// Página da USP, que reutiliza o cabeçalho compartilhado.
import React from "react";
import styles from "./Usp.module.css";
import Header from "../../../components/Header/Header";

function Usp() {
  return (
    <div className={styles.container}>
      <Header />
    </div>
  );
}

export default Usp;
