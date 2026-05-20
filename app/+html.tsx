import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: `
          html, body {
            height: 100%;
            margin: 0;
            padding: 0;
            background-color: #06060A;
          }
          #root {
            height: 100%;
            margin: 0 auto;
            background-color: #0A0A0F;
          }
          @media (min-width: 768px) {
            body {
              display: flex;
              justify-content: center;
              align-items: center;
              background: linear-gradient(135deg, #06060A 0%, #0D0D18 50%, #06060A 100%);
            }
            #root {
              max-width: 430px;
              height: 100vh;
              max-height: 932px;
              border-radius: 24px;
              overflow: hidden;
              box-shadow:
                0 0 0 1px rgba(108,99,255,0.1),
                0 25px 60px rgba(0,0,0,0.6),
                0 0 120px rgba(108,99,255,0.04);
            }
          }
          @media (max-width: 767px) {
            #root {
              max-width: 100%;
            }
          }
          body {
            overflow: hidden;
          }
          * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            box-sizing: border-box;
          }
          ::-webkit-scrollbar { width: 4px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb {
            background: rgba(108,99,255,0.25);
            border-radius: 4px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(108,99,255,0.4);
          }
        `}} />
      </head>
      <body>{children}</body>
    </html>
  );
}

