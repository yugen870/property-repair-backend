import { IncomingMessage, ServerResponse } from "node:http";

import { RepairService } from "./service.js";

const repairService = new RepairService();

export async function handleRepairRoutes(request: IncomingMessage, response: ServerResponse) {
  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ status: "ok", project: "property-repair-backend" }));
    return true;
  }

  if (request.method === "POST" && request.url === "/api/v1/repairs/dispatch-suggestion") {
    const body = await readBody(request);
    const suggestion = repairService.buildDispatchSuggestion(JSON.parse(body));
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(suggestion));
    return true;
  }

  return false;
}

function readBody(request: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    request.on("data", chunk => chunks.push(Buffer.from(chunk)));
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });
}
