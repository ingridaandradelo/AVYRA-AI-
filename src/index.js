const corsHeaders = {
  "Access-Control-Allow-Origin": "https://ingridaandradelo.github.io",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return json({
        app: "AVYRA API",
        status: "online",
        generation: "disabled",
        message: "Servidor preparado. Geração de vídeos ainda não está ativada.",
      });
    }

    if (request.method === "POST" && url.pathname === "/generate") {
      return json({
        error: "VIDEO_GENERATION_NOT_CONFIGURED",
        message: "A geração de vídeos ainda não foi ativada.",
      }, 503);
    }

    return json({ error: "NOT_FOUND" }, 404);
  },
};