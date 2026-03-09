import "./globals.css";

export const metadata = {
  title: "Weather Dashboard",
  description: "Real-time weather dashboard with 5-day forecast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
