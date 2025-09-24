import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect } from "react"

export default function Home() {
  const [stats, setStats] = useState([
    { title: "Total Users", value: "0", description: "Active users this month" },
    { title: "Revenue", value: "$0", description: "Monthly recurring revenue" },
    { title: "Orders", value: "0", description: "Orders processed today" },
    { title: "Growth", value: "0%", description: "Compared to last month" },
  ])

  const [activityLog, setActivityLog] = useState([])

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => prevStats.map((stat, index) => {
        switch(index) {
          case 0: // Users
            return { ...stat, value: Math.floor(Math.random() * 2000 + 1000).toString() }
          case 1: // Revenue
            return { ...stat, value: `$${(Math.random() * 20000 + 10000).toFixed(0)}` }
          case 2: // Orders
            return { ...stat, value: Math.floor(Math.random() * 100 + 50).toString() }
          case 3: // Growth
            return { ...stat, value: `${(Math.random() * 20 + 5).toFixed(1)}%` }
          default:
            return stat
        }
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleQuickAction = (action) => {
    const timestamp = new Date().toLocaleTimeString()
    setActivityLog(prev => [
      { action, timestamp, id: Date.now() },
      ...prev.slice(0, 4) // Keep only last 5 activities
    ])
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Welcome to Admin Dashboard</h1>
        <p className="text-muted-foreground" data-testid="text-welcome-message">
          Monitor your application performance and manage your data from this central dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} data-testid={`card-stat-${index}`} className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground" data-testid={`text-stat-description-${index}`}>
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks you can perform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: "Manage Users", desc: "Add, edit, or remove user accounts", action: "manage_users" },
                { title: "View Reports", desc: "Generate and download analytics reports", action: "view_reports" },
                { title: "System Settings", desc: "Configure application preferences", action: "system_settings" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="p-4 border rounded-lg hover-elevate cursor-pointer" 
                  data-testid={`card-quick-action-${item.action}`}
                  onClick={() => handleQuickAction(item.title)}
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions performed</CardDescription>
          </CardHeader>
          <CardContent>
            {activityLog.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No recent activity. Click on quick actions to see updates here.
              </p>
            ) : (
              <div className="space-y-3">
                {activityLog.map((activity) => (
                  <div key={activity.id} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span className="text-sm font-medium">{activity.action}</span>
                    <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}