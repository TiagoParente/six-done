import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"
const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata = {
  title: "Six Done - Método Ivy Lee",
  description: "Gerenciador de produtividade minimalista baseado no Método Ivy Lee para focar no que realmente importa.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <div className="flex-1 flex flex-col">
            <main className="flex-1">
              {children}
            </main>
            <footer className="w-full py-8 border-t bg-background/50 backdrop-blur-sm">
              <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                <p>Criado por <span className="font-medium text-foreground">Tiago Parente</span></p>
                <p className="mt-1 text-xs opacity-70">Inspirado no Método Ivy Lee</p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  )
}
