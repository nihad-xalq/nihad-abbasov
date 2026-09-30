import { NextResponse, type NextRequest } from "next/server";
import { spotifyRedirectUri } from "@/lib/spotify";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not found", { status: 404 });
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  if (!clientId || !process.env.SPOTIFY_CLIENT_SECRET) {
    return new NextResponse(
      "Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local, then restart the dev server.",
      { status: 500, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: spotifyRedirectUri(request),
    scope: "user-top-read",
  });

  return NextResponse.redirect(
    `https://accounts.spotify.com/authorize?${params}`,
  );
}
