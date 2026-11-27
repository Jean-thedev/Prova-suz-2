import styles from "./Sobre.module.css";
import fotoP from "../assets/Batman.jpg";

function Sobre() {
  return (
    <section className={styles.paginaSobre}>
      <img src={fotoP} alt="Foto de perfil" className={styles.fotoP} />

      <h2>Sobre o autor</h2>
      <p>Projeto feito por alguem que ama muito seus hobbies e hiperfocos</p>

      <a
        href="https://github.com/Jean-thedev"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.linkGithub}
      >
        Veja Meu Goat GitHub
      </a>
    </section>
  );
}

export default Sobre;