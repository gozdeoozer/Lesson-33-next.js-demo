export const metadata = {
  title: "Random Quotes",
  description: "A simple app to display random quotes",
};

import "./globals.css";
import { UserProvider } from "../context/UserContext";
import { QuotesProvider } from "./QuotesContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <QuotesProvider>{children}</QuotesProvider>
        </UserProvider>
      </body>
    </html>
  );
}

