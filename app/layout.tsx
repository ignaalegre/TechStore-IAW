import "../styles/globals.css";
import Navbar from "@/components/navBar/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";
import { Toaster } from "react-hot-toast";
import { getServerSession } from "next-auth";
import SessionProvider from "@/lib/SessionProvider";
import { authOptions } from "@/lib/authOptions";
import { ChatbotPopup } from "@/components/chatbot/chatbot-popup";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Toaster />
        <SessionProvider session={session}>
          <Header />

          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="">{children}</main>
            <ChatbotPopup />
            <Footer />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
