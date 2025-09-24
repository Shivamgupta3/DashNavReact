import { createContext, useContext, forwardRef } from "react"

const SidebarContext = createContext({})

const SidebarProvider = ({ children, style = {}, ...props }) => {
  return (
    <SidebarContext.Provider value={{}}>
      <div style={style} {...props}>
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

const Sidebar = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border ${className}`}
    {...props}
  />
))
Sidebar.displayName = "Sidebar"

const SidebarContent = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flex-1 overflow-auto ${className}`}
    {...props}
  />
))
SidebarContent.displayName = "SidebarContent"

const SidebarGroup = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`p-4 ${className}`}
    {...props}
  />
))
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`text-xs font-semibold text-sidebar-foreground/70 mb-2 px-2 ${className}`}
    {...props}
  />
))
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupContent = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`${className}`}
    {...props}
  />
))
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`space-y-1 ${className}`}
    {...props}
  />
))
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`${className}`}
    {...props}
  />
))
SidebarMenuItem.displayName = "SidebarMenuItem"

const SidebarMenuButton = forwardRef(({ 
  className = "", 
  asChild = false, 
  isActive = false,
  ...props 
}, ref) => {
  const Comp = asChild ? "div" : "button"
  
  return (
    <Comp
      ref={ref}
      className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-sidebar-foreground hover-elevate active-elevate-2 ${
        isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
      } ${className}`}
      {...props}
    />
  )
})
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarTrigger = forwardRef(({ className = "", ...props }, ref) => (
  <button
    ref={ref}
    className={`inline-flex items-center justify-center rounded-md text-sm font-medium h-9 w-9 hover-elevate active-elevate-2 ${className}`}
    {...props}
  >
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
    >
      <path
        d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  </button>
))
SidebarTrigger.displayName = "SidebarTrigger"

export {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
}