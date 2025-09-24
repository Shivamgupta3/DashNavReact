import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogOut, Home } from "lucide-react"
import { Link } from "wouter"

export default function Logout() {
  const handleLogout = () => {
    console.log('Logout confirmed')
    // todo: remove mock functionality - implement actual logout logic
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
            <Button variant="destructive" onClick={handleLogout} data-testid="button-confirm-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}