"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Activity, ArrowLeft, ArrowUpRight, CheckCircle2, Clock3, Database, Headphones, Inbox, RotateCcw, Search, TriangleAlert } from "lucide-react";
import { code, priorities, searchText, statuses, type DeskData, type Status, type Ticket, type TicketEvent } from "@/lib/support-desk/model";

const STORAGE_KEY = "portfolio:deskops:v1";
type Edit = { status?: Status; events: TicketEvent[] };
type Edits = Record<number, Edit>;

function readEdits(): Edits {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function timeLabel() {
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

function slaLabel(ticket: Ticket) {
  if (ticket.status === "Resolvido") return "Encerrado";
  const minutes = Math.abs(ticket.dueIn);
  const duration = minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`;
  return ticket.dueIn < 0 ? `Vencido há ${duration}` : `Vence em ${duration}`;
}

export default function Desk() {
  const [data, setData] = useState<DeskData>();
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [edits, setEdits] = useState<Edits>({});
  const [selectedId, setSelectedId] = useState<number>();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "Todos">("Todos");
  const [priority, setPriority] = useState("");
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const detail = useRef<HTMLElement>(null);

  useEffect(() => {
    setEdits(readEdits());
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/support-desk", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Falha na consulta");
        setData(await response.json());
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Não foi possível carregar a fila.");
      });
    return () => controller.abort();
  }, [attempt]);

  const tickets = (data?.tickets ?? []).map((ticket) => ({
    ...ticket,
    status: edits[ticket.id]?.status ?? ticket.status,
  }));
  const needle = searchText(query);
  const visible = tickets.filter((ticket) =>
    (statusFilter === "Todos" || ticket.status === statusFilter) &&
    (!priority || ticket.priority === priority) &&
    searchText(`${code(ticket.id)} ${ticket.title} ${ticket.category} ${ticket.team}`).includes(needle)
  );
  const selected = visible.find((ticket) => ticket.id === selectedId) ?? visible[0];
  const timeline = selected ? [
    ...(edits[selected.id]?.events ?? []),
    ...(data?.events.filter((event) => event.ticketId === selected.id) ?? []),
  ] : [];
  const metrics = [
    { label: "Abertos", value: tickets.filter((t) => t.status === "Aberto").length, icon: Inbox, color: "violet" },
    { label: "Em atendimento", value: tickets.filter((t) => t.status === "Em atendimento").length, icon: Activity, color: "mint" },
    { label: "SLA vencido", value: tickets.filter((t) => t.status !== "Resolvido" && t.dueIn < 0).length, icon: TriangleAlert, color: "amber" },
    { label: "Resolvidos", value: tickets.filter((t) => t.status === "Resolvido").length, icon: CheckCircle2, color: "blue" },
  ];

  function pick(ticket: Ticket) {
    setSelectedId(ticket.id);
    setNote("");
    if (window.matchMedia("(max-width: 850px)").matches) {
      detail.current?.focus({ preventScroll: true });
      detail.current?.scrollIntoView({ block: "start" });
    }
  }

  function save(next: Edits) {
    setEdits(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setNotice("As alterações ficam nesta sessão; o armazenamento do navegador está indisponível.");
      return false;
    }
    return true;
  }

  function update(ticket: Ticket, label: string, status?: Status) {
    const previous = edits[ticket.id];
    if (save({
      ...edits,
      [ticket.id]: {
        status: status ?? previous?.status,
        events: [{ ticketId: ticket.id, label, time: timeLabel() }, ...(previous?.events ?? [])].slice(0, 25),
      },
    })) setNotice("Alteração salva neste navegador.");
  }

  function addNote(event: FormEvent<HTMLFormElement>, ticket: Ticket) {
    event.preventDefault();
    if (!note.trim()) return;
    update(ticket, note.trim());
    setNote("");
  }

  function reset() {
    if (save({})) setNotice("A demonstração voltou ao estado inicial.");
    setSelectedId(undefined);
    setNote("");
    setQuery("");
    setPriority("");
    setStatusFilter("Todos");
  }

  return (
    <div className="desk-shell">
      <header className="desk-header">
        <div className="desk-wrap desk-header-inner">
          <Link href="/#projetos" className="desk-return"><ArrowLeft size={16} /> Portfólio</Link>
          <span className="desk-brand"><Headphones size={17} /> DeskOps</span>
          <span className="desk-demo"><span /> AMBIENTE DEMO</span>
        </div>
      </header>
      <main className="desk-wrap desk-main">
        <section className="desk-intro" aria-labelledby="desk-heading">
          <div>
            <span className="desk-eyebrow"><Activity size={14} /> OPERAÇÕES DE TI</span>
            <h1 id="desk-heading">Central de suporte<span>.</span></h1>
            <p>Priorize chamados, acompanhe prazos e registre o atendimento em um só lugar.</p>
          </div>
          <a className="desk-api" href="/api/support-desk" target="_blank" rel="noopener noreferrer">
            <Database size={15} /> API SQLite <ArrowUpRight size={14} />
          </a>
        </section>
        <section className="desk-metrics" aria-label="Resumo de chamados">
          {metrics.map(({ label, value, icon: Icon, color }) => (
            <div className="desk-metric" key={label} data-accent={color}>
              <span className="desk-metric-icon"><Icon size={19} /></span>
              <div><b>{data ? value : "–"}</b><span>{label}</span></div>
            </div>
          ))}
        </section>
        <div className="desk-layout">
          <section className="desk-panel" aria-labelledby="queue-title">
            <div className="desk-panel-head">
              <div><span className="desk-kicker">TRIAGEM</span><h2 id="queue-title">Fila de chamados</h2></div>
              <span className="desk-count">{visible.length} chamados</span>
            </div>
            <div className="desk-controls">
              <label className="desk-search"><Search size={17} /><input aria-label="Buscar chamado" maxLength={80} placeholder="Buscar por título ou código" value={query} onChange={(e) => {setQuery(e.target.value); setNote("");}} /></label>
              <select aria-label="Filtrar por prioridade" value={priority} onChange={(e) => {setPriority(e.target.value); setNote("");}}>
                <option value="">Todas as prioridades</option>
                {priorities.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="desk-tabs" aria-label="Filtrar por status">
              {(["Todos", ...statuses] as const).map((status) => (
                <button key={status} type="button" aria-pressed={statusFilter === status} onClick={() => {setStatusFilter(status); setNote("");}}>{status}</button>
              ))}
            </div>
            {error ? (
              <div className="desk-empty" role="alert">{error} <button className="desk-action" onClick={() => {setError(""); setAttempt(attempt + 1);}}>Tentar de novo</button></div>
            ) : !data ? (
              <p className="desk-empty" role="status">Carregando chamados…</p>
            ) : visible.length === 0 ? (
              <p className="desk-empty">Nenhum chamado corresponde aos filtros.</p>
            ) : (
              <ul className="desk-ticket-list">
                {visible.map((ticket) => (
                  <li key={ticket.id}>
                    <button className="desk-ticket" type="button" aria-pressed={selected?.id === ticket.id} onClick={() => pick(ticket)}>
                      <span className="desk-ticket-copy"><small>{code(ticket.id)} <span>·</span> {ticket.category}</small><strong>{ticket.title}</strong><span className="desk-ticket-status">{ticket.status}</span></span>
                      <span className="desk-priority" data-priority={ticket.priority}>{ticket.priority}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className="desk-panel desk-detail" ref={detail} tabIndex={-1} aria-label="Detalhes do chamado">
            {selected ? (
              <>
                <div className="desk-panel-head">
                  <div><span className="desk-kicker">{code(selected.id)} / {selected.category}</span><h2>{selected.title}</h2></div>
                  <span className="desk-priority" data-priority={selected.priority}>{selected.priority}</span>
                </div>
                <div className="desk-detail-body">
                  <p className="desk-description">{selected.description}</p>
                  <dl className="desk-facts">
                    <div><dt>Equipe</dt><dd>{selected.team}</dd></div>
                    <div><dt>Prazo de atendimento</dt><dd className={selected.dueIn < 0 && selected.status !== "Resolvido" ? "desk-overdue" : ""}><Clock3 size={13} />{slaLabel(selected)}</dd></div>
                  </dl>
                  <label className="desk-status-control">Status do chamado
                    <select value={selected.status} onChange={(e) => {const status = e.target.value as Status; update(selected, `Status alterado para ${status.toLowerCase()}`, status);}}>
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </label>
                  <h3>Histórico</h3>
                  {timeline.length ? <ol className="desk-timeline">{timeline.map((event, i) => <li key={`${event.time}-${i}`}><span>{event.label}</span><time>{event.time}</time></li>)}</ol> : <p className="desk-muted">Nenhuma atualização registrada.</p>}
                  <form className="desk-note" onSubmit={(event) => addNote(event, selected)}>
                    <label htmlFor="desk-note">Nota de atendimento</label>
                    <textarea id="desk-note" rows={2} maxLength={280} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: validei a conexão da estação…" />
                    <button type="submit" className="desk-action" disabled={!note.trim()}>Registrar nota</button>
                  </form>
                </div>
              </>
            ) : <p className="desk-empty">Selecione um chamado para ver os detalhes.</p>}
          </section>
        </div>
        <footer className="desk-footer">
          <p>Dados e prazos fictícios. Status e notas são salvos apenas neste navegador.</p>
          <button type="button" className="desk-reset" onClick={reset}><RotateCcw size={15} /> Reiniciar demo</button>
        </footer>
        <p className="desk-announcement" role="status">{notice}</p>
      </main>
    </div>
  );
}
