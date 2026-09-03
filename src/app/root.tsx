import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Terminal, RefreshCw, ArrowLeft, ArrowRight } from "lucide-react";

import type { Route } from "./+types/root";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import { ChatBotRandom } from "@/components/randomize";
import "@/styles/globals.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.png" },
  { rel: "apple-touch-icon", href: "/favicon.png" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&family=Instrument+Sans:wght@400;500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap",
  },
];

export const meta: Route.MetaFunction = () => [
  { title: "Coldran" },
  {
    name: "description",
    content: "We provide better customer experience with knowledgebase",
  },
  { property: "og:title", content: "Coldran" },
  {
    property: "og:description",
    content: "We provide better customer experience with knowledgebase",
  },
  { property: "og:image", content: "/og.png" },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:image", content: "/og.png" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        {children}
        <ChatBotRandom />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  if (is404) {
    return (
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <div className="w-full py-20 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col items-center justify-center">
          <div className="text-center my-16">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-neutral-100 mb-6">
              <span className="text-4xl font-bold text-neutral-400">404</span>
            </div>
            <h1 className="text-4xl font-semibold text-neutral-800 mb-4">
              You seem lost bro
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8">
              This page doesn't exist but you should play with our features.
            </p>
            <div className="flex justify-center items-center gap-4">
              <a href="/" className="inline-flex">
                <Button variant="lightgray" size="lg">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Home
                </Button>
              </a>
              <a href="/play-with-us" className="inline-flex">
                <Button variant="blue" size="lg">
                  Play with Us
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const details =
    import.meta.env.DEV && error instanceof Error
      ? error.message
      : "Server error encountered";

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <Card className="w-full max-w-md border-dashed border-2 rounded-none shadow-none">
        <CardHeader className="border-b border-dashed pb-4">
          <div className="flex items-center space-x-2">
            <Terminal className="h-5 w-5" />
            <span className="text-sm font-mono">system_failure.sh</span>
          </div>
        </CardHeader>
        <CardContent className="pt-6 pb-0 font-mono">
          <div className="space-y-4">
            <p className="text-3xl font-bold">500</p>
            <p className="text-muted-foreground text-sm truncate">{details}</p>
          </div>
        </CardContent>
        <CardFooter className="pt-6 border-t border-dashed mt-6">
          <Button
            variant="outline"
            className="w-full rounded-none border-dashed"
            onClick={() => window.location.reload()}
          >
            <RefreshCw className="mr-2 h-4 w-4" />$ system_restart
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
