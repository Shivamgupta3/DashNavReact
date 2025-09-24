import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  //todo: remove mock functionality
  const stats = [
    { title: "Total Users", value: "1,234", description: "Active users this month" },
    { title: "Revenue", value: "$12,345", description: "Monthly recurring revenue" },
    { title: "Orders", value: "456", description: "Orders processed today" },
    { title: "Growth", value: "+12%", description: "Compared to last month" },
  ]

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
          <Card key={index} data-testid={`card-stat-${index}`}>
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

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks you can perform</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg hover-elevate" data-testid="card-quick-action-users">
              <h3 className="font-medium">Manage Users</h3>
              <p className="text-sm text-muted-foreground">Add, edit, or remove user accounts</p>
            </div>
            <div className="p-4 border rounded-lg hover-elevate" data-testid="card-quick-action-reports">
              <h3 className="font-medium">View Reports</h3>
              <p className="text-sm text-muted-foreground">Generate and download analytics reports</p>
            </div>
            <div className="p-4 border rounded-lg hover-elevate" data-testid="card-quick-action-settings">
              <h3 className="font-medium">System Settings</h3>
              <p className="text-sm text-muted-foreground">Configure application preferences</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}