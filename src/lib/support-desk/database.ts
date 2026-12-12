import { DatabaseSync } from "node:sqlite";
import { categories, events, teams, tickets } from "./fixtures";
import { searchText, type DeskData, type Priority, type Ticket, type TicketEvent } from "./model";

// Each request uses the same immutable demo fixture. Visitor edits stay in their browser.
export function readDesk(query = "", priority?: Priority): DeskData {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
      CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
      CREATE TABLE tickets (
        id INTEGER PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL,
        priority TEXT NOT NULL, status TEXT NOT NULL, due_in INTEGER NOT NULL,
        search_key TEXT NOT NULL,
        team_id INTEGER NOT NULL REFERENCES teams(id),
        category_id INTEGER NOT NULL REFERENCES categories(id)
      );
      CREATE TABLE events (
        id INTEGER PRIMARY KEY, ticket_id INTEGER NOT NULL REFERENCES tickets(id),
        label TEXT NOT NULL, time TEXT NOT NULL
      );
      BEGIN;
    `);
    const addTeam = db.prepare("INSERT INTO teams VALUES (?, ?)");
    const addCategory = db.prepare("INSERT INTO categories VALUES (?, ?)");
    const addTicket = db.prepare("INSERT INTO tickets VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    const addEvent = db.prepare("INSERT INTO events (ticket_id, label, time) VALUES (?, ?, ?)");
    teams.forEach((name, id) => addTeam.run(id, name));
    categories.forEach((name, id) => addCategory.run(id, name));
    for (const [id, title, description, p, status, team, category, dueIn] of tickets) {
      const key = searchText(`SD-${id} ${title} ${teams[team]} ${categories[category]}`);
      addTicket.run(id, title, description, p, status, dueIn, key, team, category);
    }
    for (const [id, label, time] of events) addEvent.run(id, label, time);
    db.exec("COMMIT;");
    const selected = db.prepare(`
      SELECT t.id, t.title, t.description, t.priority, t.status, t.due_in AS dueIn,
             tm.name AS team, c.name AS category
      FROM tickets t
      JOIN teams tm ON tm.id = t.team_id
      JOIN categories c ON c.id = t.category_id
      WHERE instr(t.search_key, ?) > 0 AND (? IS NULL OR t.priority = ?)
      ORDER BY t.id DESC
    `).all(searchText(query), priority ?? null, priority ?? null) as Ticket[];
    const eventRows = db.prepare(`
      SELECT e.ticket_id AS ticketId, e.label, e.time
      FROM events e
      JOIN tickets t ON t.id = e.ticket_id
      WHERE instr(t.search_key, ?) > 0 AND (? IS NULL OR t.priority = ?)
      ORDER BY e.id DESC
    `).all(searchText(query), priority ?? null, priority ?? null) as TicketEvent[];
    return { tickets: selected, events: eventRows };
  } finally {
    db.close();
  }
}
