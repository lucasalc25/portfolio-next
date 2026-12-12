import { readDesk } from "@/lib/support-desk/database";
import { priorities, type Priority } from "@/lib/support-desk/model";

export const runtime = "nodejs";

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = (params.get("q") ?? "").trim();
  const priority = params.get("priority");
  if (query.length > 80 || (priority !== null && !priorities.includes(priority as Priority))) {
    return Response.json({ error: "Busca ou prioridade inválida." }, { status: 400 });
  }
  return Response.json(readDesk(query, (priority ?? undefined) as Priority | undefined), {
    headers: { "Cache-Control": "public, max-age=60" },
  });
}
