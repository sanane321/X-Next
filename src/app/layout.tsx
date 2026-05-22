import type { Metadata } from 'next';
import '../index.css';
import Providers from './providers';
import MainLayout from './main-layout';

export const metadata: Metadata = {
  title: "X Elektrik | Heavy-Duty Electrical Engineering & Grid Automation",
  description: "X Elektrik is a premium electrical contracting and heavy industrial power distribution engineer. Partnering with data centers, high-voltage networks, and green infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" />
      </head>
      <body className="antialiased">
        <Providers>
          <MainLayout>{children}</MainLayout>
        </Providers>
      </body>
    </html>
  );
}
