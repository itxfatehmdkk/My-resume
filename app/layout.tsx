import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Fateh Mohammad - Aspiring Software Developer</title>
        <meta name="description" content="Resume of Fateh Mohammad, Aspiring Software Developer specializing in Web & AI Technologies" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}