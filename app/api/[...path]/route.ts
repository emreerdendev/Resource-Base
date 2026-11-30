import { NextResponse } from "next/server";

/** Unknown API paths answer with JSON, not the site's HTML 404 page. */
const notFound = () =>
  NextResponse.json({ error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });

export {
  notFound as GET,
  notFound as POST,
  notFound as PUT,
  notFound as PATCH,
  notFound as DELETE,
};
