import https from "node:https";
import tls from "node:tls";
import { connection } from "next/server";
import type { NextRequest } from "next/server";

type SpotifyResponse = {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
};

function certificateAuthorities() {
  const getCertificates = (
    tls as typeof tls & {
      getCACertificates?: (type: "default" | "system") => string[];
    }
  ).getCACertificates;

  if (!getCertificates) return undefined;

  try {
    return [...getCertificates("default"), ...getCertificates("system")];
  } catch {
    return undefined;
  }
}

export function spotifyFetch(
  url: string,
  init: { method: string; headers: Record<string, string>; body?: string },
): Promise<SpotifyResponse> {
  return new Promise((resolve, reject) => {
    const target = new URL(url);
    const ca = certificateAuthorities();
    const request = https.request(
      {
        hostname: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        method: init.method,
        headers: init.headers,
        ...(ca ? { ca } : {}),
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          const status = response.statusCode ?? 500;
          resolve({
            ok: status >= 200 && status < 300,
            status,
            json: async () => (text ? JSON.parse(text) : {}),
          });
        });
      },
    );

    request.on("error", reject);
    if (init.body) request.write(init.body);
    request.end();
  });
}

export function spotifyRedirectUri(request: NextRequest) {
  const port = request.nextUrl.port || "80";
  return `http://127.0.0.1:${port}/en/spotify/callback`;
}

export type SpotifyArtist = {
  id: string;
  name: string;
  url: string;
  image: string | null;
  genre: string | null;
};

type SpotifyArtistResponse = {
  items?: Array<{
    id: string;
    name: string;
    external_urls?: { spotify?: string };
    genres?: string[];
    images?: Array<{ url: string }>;
  }>;
};

function configured() {
  return Boolean(
    process.env.SPOTIFY_CLIENT_ID &&
    process.env.SPOTIFY_CLIENT_SECRET &&
    process.env.SPOTIFY_REFRESH_TOKEN,
  );
}

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export async function getTopArtists(): Promise<SpotifyArtist[]> {
  if (!configured()) return [];

  await connection();

  try {
    const credentials = Buffer.from(
      `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`,
    ).toString("base64");

    const tokenResponse = await spotifyFetch(
      "https://accounts.spotify.com/api/token",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: process.env.SPOTIFY_REFRESH_TOKEN ?? "",
        }).toString(),
      },
    );

    if (!tokenResponse.ok) return [];

    const token = (await tokenResponse.json()) as { access_token?: string };
    if (!token.access_token) return [];

    const artistsResponse = await spotifyFetch(
      "https://api.spotify.com/v1/me/top/artists?limit=8&time_range=long_term",
      {
        method: "GET",
        headers: { Authorization: `Bearer ${token.access_token}` },
      },
    );

    if (!artistsResponse.ok) return [];

    const data = (await artistsResponse.json()) as SpotifyArtistResponse;

    return (data.items ?? []).map((artist) => ({
      id: artist.id,
      name: artist.name,
      url: artist.external_urls?.spotify ?? "https://open.spotify.com",
      image: artist.images?.[1]?.url ?? artist.images?.[0]?.url ?? null,
      genre: artist.genres?.[0] ? titleCase(artist.genres[0]) : null,
    }));
  } catch {
    return [];
  }
}
