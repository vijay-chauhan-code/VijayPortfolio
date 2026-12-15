import { GeistSans } from "geist/font/sans";

import "./globals.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-theme="light"
      data-scroll-behavior="smooth"
      lang="en"
      className={GeistSans.className}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
