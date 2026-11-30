import "./globals.css";

export const metadata = {
  title: "My AI Assistant",
  description: "A streaming AI chat app built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
