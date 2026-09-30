import { NextResponse, type NextRequest } from "next/server";
import { spotifyFetch, spotifyRedirectUri } from "@/lib/spotify";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not found", { status: 404 });
  }

  const error = request.nextUrl.searchParams.get("error");
  const code = request.nextUrl.searchParams.get("code");

  if (error || !code) {
    return new NextResponse("Spotify authorization was cancelled.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new NextResponse("Missing Spotify client credentials.", { status: 500 });
  }

  let tokenResponse: Awaited<ReturnType<typeof spotifyFetch>>;

  try {
    tokenResponse = await spotifyFetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: spotifyRedirectUri(request),
      }).toString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new NextResponse(`Could not reach Spotify: ${message}`, {
      status: 500,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const token = (await tokenResponse.json()) as {
    refresh_token?: string;
    error?: string;
  };

  if (!tokenResponse.ok || !token.refresh_token) {
    return new NextResponse(
      "Spotify did not return a refresh token. In the Spotify dashboard, remove this app's access and try the login link again.",
      { status: 500, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const safeToken = escapeHtml(token.refresh_token);

  return new NextResponse(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Spotify connected</title>
    <style>
      body { margin: 0; min-height: 100vh; background: #0c0b09; color: #f3efe6; font-family: ui-sans-serif, system-ui, sans-serif; }
      main { max-width: 40rem; margin: 0 auto; padding: 4rem 1.25rem; }
      h1 { font-size: 2rem; letter-spacing: -0.03em; }
      p { color: #a8a093; line-height: 1.6; }
      code { display: block; margin-top: 1.5rem; padding: 1rem; overflow-wrap: anywhere; background: #16140f; color: #ff4d1c; }
    </style>
  </head>
  <body>
    <main>
      <h1>Spotify is connected.</h1>
      <p>Add this line to <strong>.env.local</strong>, then restart the dev server. Do not commit the file.</p>
      <code>SPOTIFY_REFRESH_TOKEN=${safeToken}</code>
    </main>
  </body>
</html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
