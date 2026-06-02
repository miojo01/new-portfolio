
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools19 from "/assets/tools/mysql.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools14,
    nama: "HTML",
    ket: "Linguagem de Marcação",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools15,
    nama: "CSS",
    ket: "Linguagem de Estilo",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Linguagem",
    dad: "300",
  },
  {
    id: 4,
    gambar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    nama: "Python",
    ket: "Linguagem",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Runtime Javascript",
    dad: "700",
  },
  {
    id: 8,
    gambar: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
    nama: "SQL",
    ket: "Linguagem de Consulta",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools19,
    nama: "MySQL",
    ket: "Banco de Dados",
    dad: "900",
  },
];

import LinnaArq from "/assets/proyek/linna-arquitetura.png";
import LoyalSkins from "/assets/proyek/loyal-skins-website.png";
import MiettaCafe from "/assets/proyek/mietta-cafe-website.png";
import PresskitDJ from "/assets/proyek/presskit-dj-nascimento.png";

import Bandeiras from "/assets/proyek/bandeiras.png";
import CalcSimples from "/assets/proyek/calculadora-simples.png";
import Darkmode from "/assets/proyek/darkmode.png";
import JogoMemoria from "/assets/proyek/jogo-da-memoria.png";
import JogoVelha from "/assets/proyek/jogo-da-velha.png";
import ToDoApp from "/assets/proyek/to-do-app.png";


export const listProyekProfissionais = [
  {
    id: 1,
    image: LinnaArq,
    title: "Linna Arquitetura",
    subtitle: "Website para escritório de arquitetura...",
    fullDescription:"Redesign e modernização completa do site institucional utilizando Next.js, React e TypeScript. Desenvolvido com foco em alta performance, animações 3D interativas, portfólio dinâmico e experiência de navegação moderna e responsiva.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/miojo01/linna-arquitetura",
    dad: "100",
  },
  {
    id: 2,
    image: LoyalSkins,
    title: "Loyal Skins Website",
    subtitle: "Plataforma web para skins...",
    fullDescription:"Landing page desenvolvida para divulgação dos serviços de compra de inventários e skins de CS2. O projeto foi criado com foco em conversão, credibilidade e experiência do usuário, apresentando um design moderno, responsivo e otimizado para dispositivos móveis, além de seções estratégicas para destacar serviços, depoimentos e formas de contato.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/miojo01/loyalskins-website",
    dad: "200",
  },
  {
    id: 3,
    image: MiettaCafe,
    title: "Mietta Café Website",
    subtitle: "Site institucional para cafeteria...",
    fullDescription:"Site institucional desenvolvido para uma cafeteria, com foco em fortalecer a presença digital da marca e transmitir a identidade acolhedora do ambiente. O projeto apresenta um design moderno e responsivo, destacando o cardápio, a história da cafeteria, informações de contato e localização, proporcionando uma experiência agradável e intuitiva para os visitantes.",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(145deg, #8B5CF6, #000)",
    url: "https://github.com/miojo01/mietta-cafe",
    dad: "300",
  },
  {
    id: 4,
    image: PresskitDJ,
    title: "Presskit DJ Nascimento",
    subtitle: "Material de divulgação online...",
    fullDescription:"Press kit digital desenvolvido para apresentar a trajetória, identidade visual e trabalhos do DJ Nascimento de forma profissional. O projeto reúne informações sobre apresentações, mídias, fotos, vídeos e formas de contato em uma interface moderna, responsiva e otimizada para divulgação a contratantes, produtores e organizadores de eventos.",
    borderColor: "#EC4899",
    gradient: "linear-gradient(180deg, #EC4899, #000)",
    url: "https://github.com/miojo01/djnascimento-presskit",
    dad: "400",
  }
];

export const listProyekPessoais = [
  {
    id: 5,
    image: ToDoApp,
    title: "To-Do App",
    subtitle: "Aplicativo de lista de tarefas...",
    fullDescription:"Uma aplicação para gerenciamento de tarefas do dia a dia. Edite esta descrição com as tecnologias que usou.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/miojo01/to-do-app",
    dad: "100",
  },
  {
    id: 6,
    image: JogoVelha,
    title: "Jogo da Velha",
    subtitle: "O clássico jogo da velha...",
    fullDescription:"Desenvolvimento da lógica do jogo da velha utilizando JavaScript e estruturação com HTML/CSS.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/miojo01/jogo-da-velha",
    dad: "200",
  },
  {
    id: 7,
    image: JogoMemoria,
    title: "Jogo da Memória",
    subtitle: "Jogo interativo para testar a memória...",
    fullDescription:"Projeto prático que envolve manipulação de arrays e DOM para criar um jogo da memória divertido. Feita em HTML, CSS e JavaScript",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(145deg, #8B5CF6, #000)",
    url: "https://github.com/miojo01/web-memory-simple-game",
    dad: "300",
  },
  {
    id: 8,
    image: CalcSimples,
    title: "Calculadora Simples",
    subtitle: "Calculadora funcional web...",
    fullDescription:"Uma calculadora web que realiza as operações matemáticas básicas. Feita em HTML, CSS e JavaScript",
    borderColor: "#EC4899",
    gradient: "linear-gradient(180deg, #EC4899, #000)",
    url: "https://github.com/miojo01/simple-calculator",
    dad: "400",
  },
  {
    id: 9,
    image: Darkmode,
    title: "Alternador Dark Mode",
    subtitle: "Implementação de tema claro/escuro...",
    fullDescription:"Estudo focado na troca de variáveis CSS para criar a funcionalidade de Dark Mode. Feito através de um curso em React utilizando Vite",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(145deg, #F59E0B, #000)",
    url: "https://github.com/miojo01/dark-mode",
    dad: "500",
  },
  {
    id: 10,
    image: Bandeiras,
    title: "Bandeiras dos Países",
    subtitle: "Consumo de API de países...",
    fullDescription:"Projeto que consome uma API externa para buscar informações e bandeiras de diferentes países. Feito através de um curso em React utilizando Vite",
    borderColor: "#14B8A6",
    gradient: "linear-gradient(180deg, #14B8A6, #000)",
    url: "https://github.com/miojo01/flag-game",
    dad: "600",
  }
];
