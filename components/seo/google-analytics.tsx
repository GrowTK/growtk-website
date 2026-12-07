import Script from "next/script";

/** Google Tag Manager container. Container ids are public; override with NEXT_PUBLIC_GTM_ID. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NNTCGSLN";

/** Only the production deploy sends data, so local dev and preview builds stay out of the reports. */
const isProduction = process.env.VERCEL_ENV === "production";

/** Loads Tag Manager (and GA4 directly too, if NEXT_PUBLIC_GA_ID is ever set). */
export function GoogleAnalytics() {
  if (!isProduction) return null;
  const gtm = /^GTM-[A-Z0-9]+$/.test(GTM_ID) ? GTM_ID : null;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const gaId = ga && /^G-[A-Z0-9]+$/.test(ga) ? ga : null;
  return (
    <>
      {gtm && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
      )}
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
    </>
  );
}

/** Tag Manager fallback for visitors with JavaScript off. Goes first inside <body>. */
export function GoogleTagManagerNoScript() {
  if (!isProduction || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
