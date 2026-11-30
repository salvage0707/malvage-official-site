import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { ErrorPage } from "#/components/feedback/ErrorPage";
import { NotFoundPage } from "#/components/feedback/NotFoundPage";
import { siteDescription, siteName, siteUrl } from "#/data/site";
import appCss from "../styles.css?url";

const GTM_ID = "GTM-XYZ";
const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export const Route = createRootRoute({
  head: ({ matches }) => {
    // Automatic 404s are marked on the root match; status remains success.
    const isNotFound = matches.some((match) => match._notFound);

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: isNotFound ? `404 Not Found | ${siteName}` : siteName },
        { name: "description", content: siteDescription },
        { property: "og:image", content: `${siteUrl}/opengraph-image.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${siteUrl}/opengraph-image.png` },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", href: "/icon.png" },
        { rel: "icon", type: "image/png", href: "/malvageee/icon.png" },
        { rel: "apple-touch-icon", type: "image/png", href: "/apple-icon.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Geist+Mono&family=M+PLUS+Rounded+1c:wght@300;400;500;700&display=swap",
        },
      ],
      scripts: import.meta.env.PROD ? [{ children: gtmScript }] : [],
    };
  },
  errorComponent: ErrorPage,
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <HeadContent />
      </head>
      <body className="antialiased">
        {import.meta.env.PROD && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              sandbox="allow-scripts"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {children}
        <Scripts />
      </body>
    </html>
  );
}
