import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { OG_IMAGE } from "@/lib/og";
import { siteName, siteDescription, siteUrl } from "@/lib/site";
import { CONSENT_KEY } from "@/lib/analytics";
import { StaleBuildGuard } from "@/components/stale-build-guard";

// Inter for body text (crisp, neutral), Plus Jakarta Sans for headings
// (modern, geometric, distinctive). Geist Mono for code/kbd.
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Only a keyboard hint uses it: loaded when needed, not up front.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Resource Base — Resources, Companies & CVs",
    template: "%s · Resource Base",
  },
  description: siteDescription,
  // Static files in public/ are served by the assets binding, never the Worker.
  icons: { icon: { url: "/icon.svg", type: "image/svg+xml" } },
  // Only what every page shares. Pages set their own title/description/URL
  // (lib/og.ts); inheriting the home page's would mislabel every share.
  openGraph: { type: "website", siteName, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Defines loadAnalytics() and runs it only if the visitor already
            accepted; otherwise ConsentGate calls it on "Accept". Nothing is
            requested from Google before that (as the privacy policy says). */}
        {gaId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.loadAnalytics=function(){if(window.gaLoaded)return;window.gaLoaded=true;gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${gaId}');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${gaId}';document.head.appendChild(s);};try{var c=localStorage.getItem('${CONSENT_KEY}');if(c)document.documentElement.dataset.consent=c;if(c==='granted')loadAnalytics();}catch(e){}`,
            }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <StaleBuildGuard />
        </ThemeProvider>
      </body>
    </html>
  );
}
