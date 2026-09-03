// Splat route: anything unmatched 404s and renders root's ErrorBoundary.
export function loader() {
  throw new Response("Not Found", { status: 404 });
}

export default function NotFound() {
  return null;
}
