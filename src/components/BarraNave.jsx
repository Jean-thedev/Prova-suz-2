import { Link } from "react-router-dom";
import styles from "./BarraNave.module.css";

function BarraNave() {
  return (
    <nav className={styles.barraNave}>
      <Link to="/">Início</Link> | <Link to="/hiperfocos">Hiperfocos</Link> |{" "}
      <Link to="/sobre">Sobre</Link>
    </nav>
  );
}

export default BarraNave;