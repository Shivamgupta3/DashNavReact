import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function Profile() {
  const { toast } = useToast()
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Administrator",
    department: "IT Operations",
    joinDate: "January 15, 2023"
  })

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({ ...profile })

  const handleSave = () => {
    setProfile({ ...formData })
    setIsEditing(false)
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    })
    console.log('Profile saved:', formData)
  }

  const handleCancel = () => {
    setFormData({ ...profile })
    setIsEditing(false)
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const getInitials = (name) => {
    return name.split(' ').map(part => part[0]).join('').toUpperCase()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" data-testid="text-page-title">Profile Settings</h1>
        <p className="text-muted-foreground" data-testid="text-profile-description">
          Manage your account information and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
            <CardDescription>Update your profile image</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24" data-testid="img-avatar">
              <AvatarImage src="" />
              <AvatarFallback className="text-lg">{getInitials(profile.name)}</AvatarFallback>
            </Avatar>
            <Button 
              variant="outline" 
              size="sm" 
              data-testid="button-change-picture"
              onClick={() => toast({
                title: "Feature Coming Soon",
                description: "Profile picture upload will be available soon.",
              })}
            >
              Change Picture
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={isEditing ? formData.name : profile.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    data-testid="input-name"
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={isEditing ? formData.email : profile.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    data-testid="input-email"
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input 
                    id="role" 
                    value={isEditing ? formData.role : profile.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    data-testid="input-role"
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input 
                    id="department" 
                    value={isEditing ? formData.department : profile.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    data-testid="input-department"
                    disabled={!isEditing}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                {!isEditing ? (
                  <Button 
                    onClick={() => setIsEditing(true)} 
                    data-testid="button-edit"
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      onClick={handleCancel} 
                      data-testid="button-cancel"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSave} 
                      data-testid="button-save"
                    >
                      Save Changes
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>View your account details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium">Member Since</Label>
              <p className="text-sm text-muted-foreground" data-testid="text-join-date">{profile.joinDate}</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Account Status</Label>
              <p className="text-sm text-green-600" data-testid="text-account-status">Active</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}