/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";

const projects = [
  {
    img: "/images/zetta.webp",
    alt: "Página inicial da Zetta Soluções Digitais com os projetos da empresa",
    title: "Zetta Soluções Digitais",
    desc: "Site da agência que cofundei, com captação por formulário e WhatsApp, CRM em Kanban com indicadores e prospecção no Google Maps e Instagram via Apify.",
    validation: "busca de perfis e sites com SerpApi.",
    planned: "buscas agendadas e follow-up automático.",
    src: "https://zettasolucoes.online/",
    label: "Visitar site",
  },
  {
    img: "/images/pokedex.png",
    alt: "Pokedex API",
    title: "Pokedex API",
    desc: "Um projeto que utiliza uma API para fornecer informações detalhadas sobre diversos Pokémon. Permite que os usuários visualizem dados como fotos, nomes e tipos de diferentes Pokémon, ideal para fãs e entusiastas.",
    src: "/projects/pokedex/index.html",
  },
  {
    img: "/images/tmdb-explorer.png",
    alt: "Explorador de filmes - TMDB API",
    title: "Explorador de filmes - TMDB API",
    desc: "Aplicação desenvolvida com Next.js, React e Tailwind CSS que consome a API do The Movie Database (TMDB). O projeto permite explorar filmes de forma interativa, oferecendo busca por título, filtros por gênero e ano de lançamento, opções de ordenação por popularidade, nota e data, além de páginas de detalhes completos de cada filme.",
    src: "/tmdb-explorer",
  },
  {
    img: "/images/deskops.webp",
    alt: "DeskOps: painel de chamados de TI com indicadores e detalhes do atendimento",
    title: "DeskOps | Central de suporte",
    desc: "Demonstração de triagem de chamados de TI com filtros, prioridades, prazos de atendimento e histórico. Feita com Next.js, React e TypeScript, consulta dados fictícios em uma API com SQLite e salva alterações da demo no navegador.",
    src: "/support-desk",
  },
  {
    img: "/images/easylog.png",
    alt: "Easylog",
    title: "Easylog",
    desc: "Uma aplicação desktop desenvolvida em Python para automatizar tarefas em um sistema privado, utilizando Tkinter, PyAutoGUI, Pandas, OpenCV, e outras bibliotecas para agilizar processos e reduzir o esforço manual da equipe.",
    src: "https://github.com/lucasalc25/easylog",
  },
];

export default function Projects() {
  return (
    <section className="sections second-pad">
      <div className="section-container">
        <h2 id="projetos" className="section-title">
          Projetos
        </h2>
        <p className="description" style={{ textAlign: "center" }}>
          Aqui você encontrará meus principais projetos. Espero que goste!
        </p>

        <div>
          {projects.map(({ img, alt, title, desc, validation, planned, src, label }) => (
            <div
              key={title}
              className="grid grid-cols-2 gap-[5rem] mb-[11rem] last:mb-0 max-[620px]:grid-cols-1 max-[620px]:gap-[1rem]"
            >
              <div
                className={`border-[10px] border-[#eee] rounded-[10px] overflow-hidden${label ? " self-center" : ""}`}
              >
                <img
                  src={img}
                  alt={alt}
                  className="w-full h-full block object-cover"
                />
              </div>
              <div className="flex flex-col justify-center items-start p-8">
                <h3 className="font-bold text-[2.8rem] mb-8  max-[620px]:mx-auto">
                  {title}
                </h3>
                <div className="text-[1.8rem] text-[#eee] max-w-[60rem] leading-[1.7] mb-12">
                  <p className={label ? "text-left" : "text-justify"}>{desc}</p>
                  {(validation || planned) && (
                    <p className="mt-4 text-left">
                      {validation && <><strong>Em validação:</strong> {validation}</>}
                      {validation && planned && " "}
                      {planned && <><strong>Planejado:</strong> {planned}</>}
                    </p>
                  )}
                </div>
                <div className="max-[620px]:mx-auto">
                  <Link href={src} target="_blank" rel="noopener noreferrer" className="btn btn-average">
                    {label ?? "Link do Projeto"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
