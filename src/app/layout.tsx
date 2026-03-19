
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase/client-provider';

export const metadata: Metadata = {
  title: 'Mentalidade Digital: Do Zero à Primeira Venda',
  description: 'Desbloqueie seu potencial e conquiste sua primeira venda com nosso treinamento focado em mentalidade digital.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Mentalidade Digital',
  },
};

export const viewport: Viewport = {
  themeColor: '#0D0F14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="dark">
      <body className="font-body antialiased min-h-screen bg-background text-foreground selection:bg-accent/30">
        <FirebaseClientProvider>
          <main>{children}</main>
          <Toaster />
        </FirebaseClientProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(reg) {
                    console.log('PWA: ServiceWorker registrado com sucesso.');
                  }).catch(function(err) {
                    console.log('PWA: Falha no registro do ServiceWorker:', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
