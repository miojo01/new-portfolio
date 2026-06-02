import { useRef, useState, useEffect } from "react";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import ScrambledText from "./components/ScrambledText/ScrambledText";
import SplitText from "./components/SplitText/SplitText";
import Lanyard from "./components/Lanyard/Lanyard";
import { listTools, listProyekProfissionais, listProyekPessoais } from "./data";
import ProjectCarousel from "./components/ProjectCarousel/ProjectCarousel";
import ToolsMarquee from "./components/ToolsMarquee/ToolsMarquee";
import ProjectModal from "./components/ProjectModal/ProjectModal"; // <-- IMPORT MODAL
import Aurora from "./components/Aurora/Aurora";
import AOS from 'aos';
//import ChatRoom from "./components/ChatRoom";
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init();

function App() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null); // null = modal tertutup

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };
  // -------------------------

  useEffect(() => {
    const isReload =
      performance.getEntriesByType("navigation")[0]?.type === "reload";

    if (isReload) {
      // Ambil path tanpa hash
      const baseUrl = window.location.origin + "/portofolio/";
      window.location.replace(baseUrl);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full -z-10 ">
        <Aurora
          colorStops={["#577870", "#1F97A6", "#127B99"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg bg-zinc-800 w-fit p-4 rounded-2xl">
              <img src="./assets/foto-pequena.jpg" className="w-10 rounded-md" />
              <q>Buscando minha primeira oportunidade profissional</q>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              <ShinyText text="Olá, sou o Leonardo" disabled={false} speed={3} className='custom-class' />
            </h1>
            <BlurText
              text="Desenvolvedor web em formação com foco em full-stack, criando projetos práticos com JavaScript e Python."
              delay={150}
              animateBy="words"
              direction="top"
              className=" mb-6"
            />
            <div className="flex items-center sm:gap-4 gap-2">
              <a href="#project" className="font-semibold bg-[#1a1a1a] p-4 px-6 rounded-full border border-gray-700 hover:bg-[#222] transition-colors">
                <ShinyText text="Explorar Projetos" disabled={false} speed={3} className="custom-class" />
              </a>
            </div>

          </div>
          <div className="md:ml-auto animate__animated animate__fadeInUp animate__delay-4s">
            <ProfileCard
              name="Leonardo"
              title="Web Developer"
              handle="miojo01"
              status="Online"
              contactText="Contate-me"
              avatarUrl="./assets/foto-card.png"
              miniAvatarUrl="./assets/foto-maior.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            />
          </div>
        </div>
        {/* tentang */}
        <div className="mt-15 mx-auto w-full max-w-[1600px] rounded-3xl border-[5px] border-violet-500/40 shadow-[0_0_30px_rgba(168,85,247,0.4)] bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#1a1a1a] p-6" id="about">
          <div className="flex flex-col items-center justify-center pt-0 px-8" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
              {/* Kolom kiri agora centralizada */}
              <div className="w-full max-w-4xl text-left md:text-center flex flex-col items-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 w-full">
                  Sobre Mim
                </h2>

                <BlurText
                  text="Me chamo Leonardo Sigmundo Batschauer, tenho 20 anos e sou desenvolvedor web focado em criar projetos práticos e evoluir constantemente minhas habilidades. Tenho experiência com HTML, CSS, JavaScript e Python. Além de experiência no desenvolvimento de aplicações back-end, APIs e criação de interfaces web com foco em design limpo, organização do código, lógica e boas práticas."
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="text-base md:text-lg leading-relaxed mb-10 text-gray-300 w-full"
                />

                <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between text-center gap-4 mb-4 w-full px-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl mb-1 font-bold">
                      Full<span className="text-violet-500">-Stack</span>
                    </h1>
                    <p className="text-sm">Foco Principal</p>
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-3xl mb-1 font-bold">
                      20<span className="text-violet-500"> Anos</span>
                    </h1>
                    <p className="text-sm">Idade</p>
                  </div>
                  <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600" data-aos-once="true">
                    <h1 className="text-2xl md:text-3xl mb-1 font-bold">
                      Dev<span className="text-violet-500"> Web</span>
                    </h1>
                    <p className="text-sm">Em Formação</p>
                  </div>
                </div>


                <ShinyText
                  text="Sempre em busca de aprender e evoluir."
                  disabled={false}
                  speed={3}
                  className="text-sm md:text-base text-violet-400 mt-4"
                />
              </div>
          </div>

        </div>
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true" >Ferramentas e Tecnologias</h1>
          <p className="w-2/5 text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Minhas Habilidades</p>
          <ToolsMarquee tools={listTools} />
        </div>
        {/* tentang */}

        {/* Proyek */}
        <div className="proyek mt-32 py-10" id="project" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true"></div>
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Projetos</h1>
        <p className="text-base/loose text-center opacity-50 mb-14" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">Apresentando uma seleção de projetos que refletem minhas habilidades e dedicação em construir soluções funcionais.</p>
        
        {/* Profissionais */}
        <h2 className="text-3xl font-bold mb-6 border-l-4 border-violet-500 pl-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Projetos Profissionais</h2>
        <div className="proyek-box mb-20" >
          <div style={{ height: 'auto', position: 'relative' }} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true" >
            <ProjectCarousel
              items={listProyekProfissionais}
              onItemClick={handleProjectClick}
            />
          </div>
        </div>

        {/* Pessoais */}
        <h2 className="text-3xl font-bold mb-6 border-l-4 border-violet-500 pl-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Projetos Pessoais / Acadêmicos</h2>
        <div className="proyek-box" >
          <div style={{ height: 'auto', position: 'relative' }} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true" >
            <ProjectCarousel
              items={listProyekPessoais}
              onItemClick={handleProjectClick}
            />
          </div>
        </div>
        {/* Proyek */}


        {/* Kontak */}
        <div className="kontak mt-32 sm:p-10 p-0" id="contact">
          <h1
            className="text-4xl mb-2 font-bold text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Contato
          </h1>
          <p
            className="text-base/loose text-center mb-10 opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Entre em contato comigo pelas redes ou envie uma mensagem
          </p>

          {/* Container Form */}
          <div className="flex justify-center w-full">
            <div className="w-full max-w-2xl">
              <form
                action="https://formsubmit.co/bats.leco@gmail.com"
                method="POST"
                className="bg-zinc-800 p-10 w-full rounded-md shadow-lg"
                autoComplete="off"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="500"
                data-aos-once="true"
              >
                {/* Configurações extras do FormSubmit */}
                <input type="hidden" name="_subject" value="Novo Contato pelo Portfólio!" />
                <input type="hidden" name="_template" value="box" />
                <input type="hidden" name="_captcha" value="false" />
                
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold">Nome Completo</label>
                    <input
                      type="text"
                      name="Name"
                      placeholder="Seu nome..."
                      className="border border-zinc-500 p-2 rounded-md bg-zinc-900"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-semibold">E-mail</label>
                    <input
                      type="email"
                      name="Email"
                      placeholder="Seu email..."
                      className="border border-zinc-500 p-2 rounded-md bg-zinc-900"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-semibold">Mensagem</label>
                    <textarea
                      name="message"
                      id="message"
                      cols="45"
                      rows="7"
                      placeholder="Escreva sua mensagem aqui..."
                      className="border border-zinc-500 p-2 rounded-md bg-zinc-900"
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="font-semibold bg-[#1a1a1a] p-4 px-6 rounded-full w-full cursor-pointer border border-gray-700 hover:bg-[#222] transition-colors"
                    >
                      <ShinyText text="Enviar Mensagem" disabled={false} speed={3} className="custom-class" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* Kontak */}
      </main>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </>
  )
}

export default App
