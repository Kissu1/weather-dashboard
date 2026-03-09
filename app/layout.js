import "./globals.css";

export const metadata = {
  title: "Weather Dashboard",
  description: "Real-time weather dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
