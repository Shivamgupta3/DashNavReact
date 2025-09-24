import { ThemeToggle } from '../theme-toggle'
import { ThemeProvider } from "next-themes"

export default function ThemeToggleExample() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="p-4">
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}