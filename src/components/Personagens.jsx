import styles from "./Personagens.module.css";

function Personagens({ nome, titulo, arma, habilidade, semblance, imagem, descricao, item }) {
  return (
    <article className={styles.perfilPersonagem}>
      <div className={styles.perfilPersonagemImagem}>
        <img src={imagem} alt={nome} className={styles.fotoPersonagem} />
      </div>

      <div className={styles.detalhesPersonagem}>
        {titulo && <span className={styles.tituloPersonagem}>{titulo}</span>}
        <h4>{nome}</h4>
        {item && (
          <p className={styles.descricao}>
            <strong>Item:</strong> {item}
          </p>
        )}
        <p className={styles.descricao}>{descricao}</p>

        {(arma || habilidade || semblance) && (
          <ul className={styles.fichaTecnica}>
            {arma && (
              <li>
                <strong>Arma: </strong> {arma}
              </li>
            )}
            {habilidade && (
              <li>
                <strong>Habilidade: </strong> {habilidade}
              </li>
            )}
            {semblance && (
              <li>
                <strong>Semblance: </strong> {semblance}
              </li>
            )}
          </ul>
        )}
      </div>
    </article>
  );
}

export default Personagens;