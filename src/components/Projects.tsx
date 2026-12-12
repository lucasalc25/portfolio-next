/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";

const projects = [
  {
    img: "./images/to-do.png",
    alt: "Gerenciador de Tarefas",
    title: "Gerenciador de Tarefas",
    type: "html",
    desc: "Um projeto que cria, edita e exclui tarefas. Ideal para ajudar no gerenciamento de atividades diárias, oferecendo uma interface amigável e intuitiva para organizar suas tarefas. Também conta com funções de pesquisa e filtragem.",
    src: "/projects/to-do-avançado/index.html",
  },
  {
    img: "/images/gerador-de-senhas.png",
    alt: "Gerenciador de senhas",
    title: "Gerenciador de senhas",
    type: "html",
    desc: "Um projeto para gerar e copiar senhas com opção de incluir, ou não, símbolos, números ou letras.",
    src: "/projects/gerador-de-senhas/index.html",
  },
  {
    img: "./images/dev-notes.png",
    alt: "DevNotes",
    title: "DevNotes",
    type: "html",
    desc: "Um bloco de notas digital, onde é possível criar, editar e fixar anotações de forma eficiente. Ideal para armazenar códigos, snippets, e informações úteis durante o desenvolvimento de projetos.Também é possível realizar o download das notas em um arquivo CSV.",
    src: "/projects/dev-notes/index.html",
  },
  {
    img: "/images/gerador-qr-code.png",
    alt: "Gerador de QR Code",
    title: "Gerador de QR Code",
    type: "html",
    desc: "Um projeto simples que gera QR Codes a partir de URLs ou textos inseridos pelo usuário. Útil para compartilhar informações de forma rápida e prática.",
    src: "/projects/gerador-qr-code/index.html",
  },
  {
    img: "/images/pokedex.png",
    alt: "Pokedex API",
    title: "Pokedex API",
    type: "html",
    desc: "Um projeto que utiliza uma API para fornecer informações detalhadas sobre diversos Pokémon. Permite que os usuários visualizem dados como fotos, nomes e tipos de diferentes Pokémon, ideal para fãs e entusiastas.",
    src: "/projects/pokedex/index.html",
  },
  {
    img: "/images/spotify-clone.png",
    alt: "Réplica Spotify",
    title: "Réplica Spotify",
    type: "next",
    desc: "Este projeto recria a página pública do Spotify, com foco em responsividade, design moderno e interatividade. Desenvolvido com React e Tailwind CSS, o layout apresenta seções como carrosséis de playlists, destaques musicais e navegação visual, simulando a experiência do site oficial sem funcionalidades de login ou reprodução musical.",
    src: "/spotify-clone",
  },
  {
    img: "/images/tmdb-explorer.png",
    alt: "Explorador de filmes - TMDB API",
    title: "Explorador de filmes - TMDB API",
    type: "next",
    desc: "Aplicação desenvolvida com Next.js, React e Tailwind CSS que consome a API do The Movie Database (TMDB). O projeto permite explorar filmes de forma interativa, oferecendo busca por título, filtros por gênero e ano de lançamento, opções de ordenação por popularidade, nota e data, além de páginas de detalhes completos de cada filme.",
    src: "/tmdb-explorer",
  },
  {
    img: "/images/deskops.webp",
    alt: "DeskOps: painel de chamados de TI com indicadores e detalhes do atendimento",
    title: "DeskOps | Central de suporte",
    type: "next",
    desc: "Demonstração de triagem de chamados de TI com filtros, prioridades, prazos de atendimento e histórico. Feita com Next.js, React e TypeScript, consulta dados fictícios em uma API com SQLite e salva alterações da demo no navegador.",
    src: "/support-desk",
  },
  {
    img: "/images/easylog.png",
    alt: "Easylog",
    title: "Easylog",
    type: "next",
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
          {projects.map(({ img, alt, title, desc, src }) => (
            <div
              key={title}
              className="grid grid-cols-2 gap-[5rem] mb-[11rem] last:mb-0 max-[620px]:grid-cols-1 max-[620px]:gap-[1rem]"
            >
              <div className="border-[10px] border-[#eee] rounded-[10px] overflow-hidden">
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
                <p className="text-[1.8rem] text-justify text-[#eee] max-w-[60rem] leading-[1.7] mb-12">
                  {desc}
                </p>
                <div className="max-[620px]:mx-auto">
                  <Link href={src} target="_blank" className="btn btn-average">
                    Link do Projeto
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
