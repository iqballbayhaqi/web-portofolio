import content from "@/data.json";

// Serves the repo-root data.json at /data.json (written to out/data.json at build),
// so the content dashboard at /admin.html can still load it.
export const dynamic = "force-static";

export function GET() {
  return Response.json(content);
}
