import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Hiperfocos.module.css";
import Personagens from "../components/Personagens";

import lis1 from "../assets/LIS/Life is Strange-1.png";
import lis1Remastered from "../assets/LIS/Life is Strange-1-remastered.png";
import lisBeforeTheStorm from "../assets/LIS/LIS_Before_the_Storm.png";
import lisBeforeTheStormRemastered from "../assets/LIS/Life is Strange-Before-The-Storm-remastered.png.png";
import lis2 from "../assets/LIS/Life is Strange-2.png"
import lisTrueColors from "../assets/LIS/lis-True-Colors.png.jpg"
import lisDoubleExpousure from "../assets/LIS/Life is Strange-Double Expousure.png"
import lisReunion from "../assets/LIS/Life is Strange-reunion.png"

import Batman from "../assets/Batman/Batman.png"

import RWBY from "../assets/RWBY/RWBY.png"

import MaxC from "../assets/LIS/max caulfield icon.jpg"
import ChloeP from "../assets/LIS/Chloe Price.jpg"
import RachelA from "../assets/LIS/Rachel Amber icon.jpg"
import AlexC from "../assets/LIS/alex chen.jpg"
import StephG from "../assets/LIS/steph g.jpg"
import SeanD from "../assets/LIS/Sean D.jpg"
import DanielD from "../assets/LIS/Daniel D.jpg"

import BatmanB from "../assets/Batman/Batman I.jpg"
import RobinDick from "../assets/Batman/Robin Dick G.jpg"
import RobinJason from "../assets/Batman/Jason_Todd.jpg"
import RobinTim from "../assets/Batman/Tim_Drake.jpg"
import RobinSteph from "../assets/Batman/Stephanie Brown.jpg"
import RobinDamian from "../assets/Batman/Damian Wayne.jpg"


import RubyR from "../assets/RWBY/Ruby Rose.jpg";
import WeissS from "../assets/RWBY/Weiss S.png.jpg";
import BlakeB from "../assets/RWBY/Blake b.png.jpg";
import YangX from "../assets/RWBY/Yang pfp.jpg";



const itens = [
  {
    id: "lis-1",
    imagem: lis1,
    titulo: "Life is Strange",
    universo: "Life is Strange",
    duracao:"Quase 20 horas",
    descricao: "O primeiro jogo se passa na cidade de Arcadia Bay em Oregon nos EUA o jogo e perfeito não tenho nem mais o que falar a não ser e o melhor jogo que você poderia jogar. Ele conta a historia da Maxine-Max-Caulfield que depois de salvar uma garota no banheiro descobrindo assim seus poderes de retrossesso (podendo assim voltar no tempo) descobrimos depois que a menina e a sua melhor amiga de infancia Chloe Elizabeth Price assim se reconectando com ela e passa o jo",
    linkSteam: "https://store.steampowered.com/app/319630/Life_is_Strange__Episode_1/",
  },
  {
    id: "lis-1-remastered",
    titulo: "Life is Strange Remastered",
    universo: "Life is Strange",
    duracao:"Quase 20 horas por ser um remaster",
    imagem: lis1Remastered,
    descricao: "Versão remasterizada de Life is Strange 1 mesmo eu ainda preferindo a estetica de Life is Strange 1 ate que gosto do resmater sendo a mesma historia do primeiro melhorando a qualidade.",
    linkSteam: "https://store.steampowered.com/app/1265920/Life_is_Strange_Remastered/",
  },
  {
    id: "lis-bts",
    titulo: "Before the Storm",
    universo: "Life is Strange",
    duracao:"Quase 15 horas",
    imagem: lisBeforeTheStorm,
    descricao: "Conta a historia de Chloe antes de Life is Strange 1 como ela ficou depois que a max foi embora depois que pai dela morre",
    linkSteam: "https://store.steampowered.com/app/554620/Life_is_Strange_Before_the_Storm/",
  },
  {
    id: "lis-bts-remastered",
    titulo: "Before the Storm Remastered",
    universo: "Life is Strange",
    duracao:"Quase 15 horas Tambem por ser um remaster",
    imagem: lisBeforeTheStormRemastered,
    descricao: "Basicamente mesma historia so que com graficos melhores",
    linkSteam: "https://store.steampowered.com/app/1265930/Life_is_Strange_Before_the_Storm_Remastered/",
  },
  {
    id: "lis-2",
    titulo: "Life is Strange 2",
    universo: "Life is Strange",
    duracao:"Quase 20 horas mais umas 1h30 se for jogar a dlc Captain Spirit",
    imagem: lis2,
    descricao: "A jornada dos irmãos Sean e Daniel Diaz que apos uma tragedia tiveram que fugir Sean tem que cuidar do seu irmão e ensinar as coisas pra ele",
    linkSteam: "https://store.steampowered.com/app/532210/Life_is_Strange_2/",
  },
  {
    id: "lis-tc",
    titulo: "Life is Strange: True Colors",
    universo: "Life is Strange",
    duracao:"Quase 13 horas mais umas 3 a 4 horas se for jogar a dlc da Steph",
    imagem: lisTrueColors,
    descricao: "Alex Chen chega em Haven Springs para reencontrar seu irmão Gabe Chen tendo o poder da empatia de poder saber como as pessoas estão se sentindo.",
    linkSteam: "https://store.steampowered.com/app/936790/Life_is_Strange_True_Colors/",
  },
  {
    id: "lis-de",
    titulo: "Life is Strange: Double Exposure",
    universo: "Life is Strange",
    duracao:"Quase 21 horas ",
    imagem: lisDoubleExpousure,
    descricao: "Max volta a ser protagonista infelizmente nesse jogo mesmo tendo a top one max não tem a top one chloe a historia não e tão boa quanto a dos outros",
    linkSteam: "https://store.steampowered.com/app/1874000/Life_is_Strange_Double_Exposure/",
  },
  {
    id: "lis-reunion",
    titulo: "Life is Strange: Reunion",
    duracao:"Quase 12 horas",
    universo: "Life is Strange",
    imagem: lisReunion,
    descricao: "Max volta de novo so que agora o jogo tendo a chloe e a max juntos de novo podendo escolher voltar o relacionamento mais lindo do mundo.",
    linkSteam: "https://store.steampowered.com/app/2624870/Life_is_Strange_Reunion/",
  },
  {
    id: "batman",
    titulo: "Batman",
    universo: "Batman",
    duracao:"Infinito",
    imagem: Batman,
    descrição:  "Bruce Wayne mais conhecido como o heroi Batman literalmente o melhor heroi de todos o universo e basicamente infinito ainda hoje lançando HQs e filmes sobre ele tem os jogos dele que são muito bons.",
  },
  {
    id: "RWBY",
    titulo: "RWBY",
    universo: "RWBY",
    duracao:"9 Temporadas vai ter uma 10 Temporada 2 filmes que junta com o universo da DC comics e 1 jogo",
    imagem: RWBY,
    descricao: "RWBY e uma animação americana que se passo no mundo de Remnant onde tem criaturas chamadas Grimm a historia começa com ruby rose que veio ver sua irmã entrar em Beacon Academy esse e o inicio dessa longa historia esse e meu anime favorito.",
  },
];

const personagensLifeIsStrange = [
  {
    id: "max",
    nome: "Maxine (Max) Caulfield",
    titulo: "Protagonista",
    item: "Câmera Polaroid",
    habilidade: "Rewind",
    imagem: MaxC,
    descricao: "Apos voltar pra sua cidade natal Arcadia Bay tentando se reconectar com sua ammiga chloe alem de estudar com o renomado fotografo Mark Jefferson. Durante umas das aulas do Mr.Jefferson Max ao dormir sonha com uma enorme tempestade chegando pra destruir a cidade."
  },
  {
    id: "chloe",
    nome: "Chloe Elizabeth Price",
    titulo: "Protagonista",
    imagem: ChloeP,
    descricao: "Apos sua amiga de infacia Max se mudar apos a morte de seu pai fica amargurada com a vida e muda completamente com a ajuda de Rachel Amber sua amiga/namorada que desapareceu, sendo assim chloe acha que foi abandonada novamente por outra pessoa de sua vida."
  },
  {
    id: "rachel",
    nome: "Rachel Amber",
    titulo: "Semi Protagonista",
    imagem: RachelA,
    descricao: "Rachel Amber sendo a garota mais popular de Blackwell Academy se tornou melhor amiga da chloe basicamente como chloe a descreve como seu anjo pois achou a chloe em um momento muito ruim da vida dela."
  },
  {
    id: "alex",
    nome: "Alex Chen",
    titulo: "Protagonista",
    item: "Violão",
    habilidade: "Empatia",
    imagem: AlexC,
    descricao: "Alex Chen se muda para Haven Springs querendo se reconectar com seu irmão Gabe, ao mesmo tempo que ela tenta se adaptar a nova vida na cidade conhecendo pessoas novas mesmo sendo introvertida."
  },
  {
    id: "Steph",
    nome: "Steph Gingrich",
    titulo: "Semi Protagonista",
    imagem: StephG,
    descricao: "Steph Gingrich e uma estudante de Blackwell Academy que a muito tempo era amiga da chloe e da rachel depois viajando tendo uma banda e uma namorada izzi depois decide viver em Haven Springs que depois chega a alex que dependendo da escolha se for a certa tu se torna namorada dela pelo menos pra mim e a certa pois elas são um casal muito lindo."
  },
  {
    id: "Sean",
    nome: "Sean Diaz",
    titulo: "Protagonista",
    item: "Caderno de Desenhos",
    imagem: SeanD,
    descricao: "Sean Diaz apos a morte de seu pai que foi morto por um policial racista fugiu com seu irmão Daniel Diaz tendo que ensinar ele a viver cada decisão que você toma ele pode achar que você esta certo mesmo fazendo algumas coisas erradas pra vocês sobreviverem so no mundo e se manterem vivos e juntos."
  },
  {
    id: "Daniel",
    nome: "Daniel Diaz",
    titulo: "Protagonista",
    habilidade: "Telecinese",
    imagem: DanielD,
    descricao: "Daniel Diaz irmão de Sean descobriu seus poderes no inicio do jogo apos ver a morte de seu pai pelo policial acompanhamos o desenvolvimento dele pela visão do Sean"
  }
];

const personagensBatman = [
  {
    id: "batman",
    nome: "Bruce Wayne",
    titulo: "Protagonista",
    item: "Dinheiro",
    habilidade: "Intelecto",
    imagem: BatmanB,
    descricao: "Um milionaria que se torna vililante de gotham city apos a tragica perda de seus pais, com ele se tornando o batman melhor heroi de todos não tem jeito."
  },
  {
    id: "robin",
    nome: "Dick Grayson",
    titulo: "Robin and Nightwing and Ultimo membro dos Graysons Voadores",
    item: "Bastão duplo e Bumerangue",
    habilidade: "Acrobacias e Luta",
    imagem: RobinDick,
    descricao: "Apos perder os pais e adotado por Bruce Wayne se tornando depois de um tempo o primeiro Robin e depois se tornando o Nightwing sendo o ultimo membro dos Graysons Voadores, por sua familia ter morrido."
  },
  {
    id: "robin",
    nome: "Jason Todd",
    titulo: "Robin and Capuz Vermelho",
    item: "Pistolas Duplas, facas e etc",
    habilidade: "Luta, pontaria, furtividade",
    imagem: RobinJason,
    descricao: "Jason e o se tornou o robin apos bruce o encontrar tentando desmontar o batmovel sendo um menino que perdeu os pais e comecou a roubar pra sobreviver. Apos morrer pelo curinga apos reviver buscando entender por que bruce não matou o curinga pela sua morte. Se torna o capuz vermelho"
  },
  {
    id: "robin",
    nome: "Tim Drake",
    titulo: "Robin and Robin Vermelho",
    item: "Bumerang e Bastão",
    habilidade: "Luta",
    imagem: RobinTim,
    descricao: "Tim se tornou o robin quando percebeu que o batman precisava de um parceiro"
  },
  {
    id: "robin",
    nome: "Stephanie Brown",
    titulo: "Robin and Batgirl",
    item: "Bumerang e Bastões Articulados",
    habilidade: "Luta e Intelecto",
    imagem: RobinSteph,
    descricao: "Stephanie se tornou robin apos tim se aposenta sendo parceira do bruce por algum tempo"
  },
  {
    id: "robin",
    nome: "Damian Wayne",
    titulo: "Robin",
    item: "Bumerang e Bastão",
    habilidade: "Luta",
    imagem: RobinDamian,
    descricao: "Damian foi treinado pra ser um assassino pelos Al Ghul filho do Bruce com Thalia Al Ghul "
  }

];

const personagensRWBY = [
  {
    id: "ruby",
    nome: "Ruby Rose",
    titulo: "Protagonista Principal",
    Arma: "Crescent Rose",
    Semblance: "Petal ",
    imagem: RubyR,
    descricao: "Ruby Rose e uma jovem que aos 15 anos foi admitida na melhor academia de caçadores de Remnant, Beacon, tudo isso apos ela enfrentar um bandido em uma loja que fez ela pular 2 anos e ser admitida antes em Beacon sendo lider do time RWBY que tem sua formação com Weiss Schnee, Blake Belladonna e Yang Xiao Long que e sua irmã mais velha."
  },
  {
    id: "weiss",
    nome: "Weiss Schnee",
    titulo: "Protagonista",
    Arma: "Myrtenaster",
    Semblance: "Glyphs",
    imagem: WeissS,
    descricao: "Weiss Schnee e a herdeira da familia Schnee, renomada familia uma das mais ricas de Remnant e a mais poderosa de Atlas, sempre teve o desejo de ser uma caçadora pra se livrar da pressão de sua familia no inicio weiss e uma herdeira mimada mais logo vai se tornando alguem melhor tipo quando ela fez as pazes com a Blake apos ela admitir ser uma faunus mesmo depois de relutar bastante ela decide ser diferente de sua familia racista ela basicamente quebra o ciclo de odio que seu pai colocou em sua familia."
  },

  {
    id: "blake",
    nome: "Blake Belladonna",
    titulo: "Protagonista",
    Arma: "Gambol Shroud",
    Semblance: "Shadow",
    imagem: BlakeB,
    descricao: "Blake Belladonna e uma ex membro da White Fang, antes uma organização que lutava pacificamente pelos direitos dos faunus, saiu apos perceber que White Fang estava virando uma organização terrorista, se candidatou a academia Beacon onde se tornou parte do time RWBY."
  },
  {
    id: "yang",
    nome: "Yang Xiao Long",
    titulo: "Protagonista",
    Arma: "Ember Celica",
    Semblance: "Burn",
    imagem: YangX,
    descricao: "Yang Xiao Long sendo irmã mais velha de Ruby Rose, sendo durona e protetora com sua irmã se candidata a Beacon para se tornar uma caçadora apos a iniciação como todas as outras se tornou parte do time RWBY sendo basicamente a tank do time."
  }



];

const categorias = ["Todos", "Life is Strange", "Batman", "RWBY"];

function Hiperfocos() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  const itensFiltrados =
    categoriaAtiva === "Todos"
      ? itens
      : itens.filter((item) => item.universo === categoriaAtiva);

  const secoesPersonagens = [
    {
      universo: "Life is Strange",
      titulo: "Personagens — Life is Strange",
      lista: personagensLifeIsStrange,
      classeSecao: styles.secaoUniverso,
      classeGrade: styles.gradePersonagens,
    },
    {
      universo: "Batman",
      titulo: "Personagens — Batman",
      lista: personagensBatman,
      classeSecao: styles.secaoUniverso,
      classeGrade: styles.gradePersonagens,
    },
    {
      universo: "RWBY",
      titulo: "Equipe RWBY",
      lista: personagensRWBY,
      classeSecao: styles.secaoRwby,
      classeGrade: styles.gradeRwby,
    },
  ].filter(
    (secao) => categoriaAtiva === "Todos" || secao.universo === categoriaAtiva
  );

  return (
    <section className={styles.paginaHiperfocos}>
      <h2>Meus Hiperfocos</h2>

      <div className={styles.filtros}>
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            onClick={() => setCategoriaAtiva(categoria)}
            className={
              categoriaAtiva === categoria ? styles.botaoAtivo : styles.botaoFiltro
            }
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className={styles.gradeItens}>
        {itensFiltrados.map((item) => (
          <article key={item.id} className={styles.cardItem}>
            <img src={item.imagem} alt={item.titulo} className={styles.capaItem} />
            <div className={styles.conteudoItem}>
              <span className={styles.tagUniverso}>{item.universo}</span>
              <h3>{item.titulo}</h3>
              <p className={styles.duracao}>
                <strong>Duração:</strong> {item.duracao}
              </p>
              <p className={styles.descricao}>
                {item.descricao ?? item.descrição}
              </p>

              {item.linkSteam && (
                <a
                  href={item.linkSteam}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkSteam}
                >
                  Ver na Steam
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {secoesPersonagens.map((secao) => (
        <div key={secao.universo} className={secao.classeSecao}>
          <h3>{secao.titulo}</h3>
          <div className={secao.classeGrade}>
            {secao.lista.map((personagem) => (
              <Personagens key={personagem.id} {...personagem} />
            ))}
          </div>
        </div>
      ))}

      <div style={{ marginTop: "48px", textAlign: "center" }}>
        <Link to="/" className={styles.linkSteam}>
          Voltar para o Início
        </Link>
      </div>
    </section>
  );
}

export default Hiperfocos;