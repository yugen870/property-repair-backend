import { createServer } from "node:http";

import { handleRepairRoutes } from "../modules/repair/controller.js";

const server = createServer(async (request, response) => {
  const handled = await handleRepairRoutes(request, response);
  if (!handled) {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.listen(8080, () => {
  console.log("property repair backend listening on :8080");
});
