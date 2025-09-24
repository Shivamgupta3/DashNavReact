import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogOut, Home } from "lucide-react"
import { Link, useLocation } from "wouter"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function Logout() {
  const [, setLocation] = useLocation()
  const { toast } = useToast()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    
    // Simulate logout process
    setTimeout(() => {
      console.log('User logged out successfully')
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      })
      
      // In a real app, you would clear session/tokens here
      // For now, just redirect to home
      setLocation('/')
      setIsLoggingOut(false)
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
            <LogOut className="w-6 h-6 text-destructive" />
          </div>
          <CardTitle data-testid="text-logout-title">Sign Out</CardTitle>
          <CardDescription data-testid="text-logout-description">
            Are you sure you want to sign out of your account?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-muted-foreground" data-testid="text-logout-warning">
            You will need to sign in again to access the dashboard.
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" asChild data-testid="button-cancel-logout">
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Stay
              </Link>
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleLogout} 
              data-testid="button-confirm-logout"
              disabled={isLoggingOut}
            >
              <LogOut className="w-4 h-4 mr-2" />
              {isLoggingOut ? 'Signing Out...' : 'Sign Out'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}