"use client";
import { useEffect } from "react";

export default function TagManagerScript() {
  useEffect(() => {
    const loadTagManager = () => {
      const script = document.createElement("script");
      script.innerHTML = `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-NV6XLX9Q');
      `;
      document.head.appendChild(script);

      // Optional: Add noscript iframe for GTM fallback
      const noscript = document.createElement("noscript");
      noscript.innerHTML = `
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NV6XLX9Q"
        height="0" width="0" style="display:none;visibility:hidden"></iframe>
      `;
      document.body.appendChild(noscript);
    };

    setTimeout(loadTagManager, 3000); // Delay GTM loading by 3 seconds
  }, []);

  return null;
}

// // last layout
// import { Oswald } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header/Header";
// import Footer from "@/components/Footer/Footer";
// import ChatScript from "@/components/ChatScript";

// export const metadata = {
//   title: "Ever Cool",
//   description: "Air Conditioning & Heating Experts in Central Florida",
// };

// const oswal = Oswald({
//   weight: ["200", "300", "400", "500", "600", "700"],
//   subsets: ["latin"],
//   display: "swap",
// });

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         {/* Google Tag Manager Script in Head */}
//         <script
//           dangerouslySetInnerHTML={{
//             __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//             new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//             j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//             'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//             })(window,document,'script','dataLayer','GTM-NV6XLX9Q');`,
//           }}
//         />
//       </head>
//       <body className={`${oswal.className} relative`}>
//         {/* Google Tag Manager (noscript) in Body */}
//         <noscript>
//           <iframe
//             src="https://www.googletagmanager.com/ns.html?id=GTM-NV6XLX9Q"
//             height="0"
//             width="0"
//             style={{ display: "none", visibility: "hidden" }}
//           ></iframe>
//         </noscript>
//         <Header />
//         {children}
//         <Footer />
//         <ChatScript />
//       </body>
//     </html>
//   );
// }
