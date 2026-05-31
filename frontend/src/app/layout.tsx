// app/layout.tsx
// Root layout — sets dark mode class, fonts, metadata, and html/body shell.

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InsightFlow — Canvas Workspace',
  description: 'AI-powered knowledge visualization engine. Convert any content into interactive diagrams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-background antialiased overflow-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
