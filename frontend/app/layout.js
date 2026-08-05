import "./globals.css";

export const metadata = {
  title: "RoutePool — Share the Route, Split the Ride",
  description:
    "A smart route-sharing platform. Publish your route, find matching riders, and join shared rides — powered by AI matching.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
