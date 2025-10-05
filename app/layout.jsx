import LoginPage from "./login/page";
import Home from "./page";
import { AuthProvider } from "./contexts/authContexts";
import "./global.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head></head>
      <AuthProvider>
        <body>{children}</body>
      </AuthProvider>
    </html>
  );
}
