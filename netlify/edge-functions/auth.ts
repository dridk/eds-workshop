import type { Config, Context } from "@netlify/edge-functions";

// Protection du site par Basic Auth (offre Netlify gratuite).
// Identifiants à définir dans Netlify : Site configuration → Environment variables
//   BASIC_AUTH_USER, BASIC_AUTH_PASSWORD
export default async (req: Request, context: Context) => {
  const user = Netlify.env.get("BASIC_AUTH_USER");
  const pass = Netlify.env.get("BASIC_AUTH_PASSWORD");

  if (!user || !pass) {
    return new Response("Identifiants non configurés sur Netlify", { status: 500 });
  }

  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Basic ")) {
    const decoded = atob(auth.slice(6));
    const i = decoded.indexOf(":");
    if (i !== -1 && decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) {
      return context.next();
    }
  }

  return new Response("Authentification requise", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="EDS Workshop", charset="UTF-8"' },
  });
};

export const config: Config = { path: "/*" };
