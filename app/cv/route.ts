import { readFile } from "node:fs/promises";
import me from "@/data/profile.json";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    return new Response(await readFile(process.cwd() + "/public/cv.pdf"), { headers: { "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="Aly-Salem-CV.pdf"' } });
  } catch { return Response.redirect(me.cv); }
}
