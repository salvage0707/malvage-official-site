import { createFileRoute } from "@tanstack/react-router";

function redirectToOpenGraphPng({ request }: { request: Request }) {
  return Response.redirect(
    new URL("/opengraph-image.png", request.url).toString(),
    301,
  );
}

export const Route = createFileRoute("/opengraph-image")({
  server: {
    handlers: {
      GET: redirectToOpenGraphPng,
      HEAD: redirectToOpenGraphPng,
    },
  },
});
