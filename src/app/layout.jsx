import "./globals.css";
import StoreProvider from "./StoreProvider";

export const metadata = {
  title: "Chill Movie App",
  description: "Fullstack Next.js Movie App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
