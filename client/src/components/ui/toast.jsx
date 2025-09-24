import { forwardRef } from "react"

const toastVariants = {
  default: "border bg-background text-foreground",
  destructive: "destructive border-destructive bg-destructive text-destructive-foreground",
}

const Toast = forwardRef(({ className = "", variant = "default", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all ${toastVariants[variant]} ${className}`}
      {...props}
    />
  )
})
Toast.displayName = "Toast"

const ToastAction = forwardRef(({ className = "", ...props }, ref) => (
  <button
    ref={ref}
    className={`inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive ${className}`}
    {...props}
  />
))
ToastAction.displayName = "ToastAction"

const ToastClose = forwardRef(({ className = "", ...props }, ref) => (
  <button
    ref={ref}
    className={`absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600 ${className}`}
    toast-close=""
    {...props}
  >
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="m11.7816 4.03157c.0962-.09618.0962-.25207 0-.34825-.0962-.09618-.2521-.09618-.3483 0l-3.4333 3.43331-3.43331-3.43331c-.09618-.09618-.25207-.09618-.34825 0-.09618.09618-.09618.25207 0 .34825l3.43331 3.4333-3.43331 3.4333c-.09618.0962-.09618.2521 0 .3483.09618.0961.25207.0961.34825 0l3.43331-3.4333 3.4333 3.4333c.0962.0961.2521.0961.3483 0 .0962-.0962.0962-.2521 0-.3483l-3.4333-3.4333z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  </button>
))
ToastClose.displayName = "ToastClose"

const ToastTitle = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`text-sm font-semibold ${className}`}
    {...props}
  />
))
ToastTitle.displayName = "ToastTitle"

const ToastDescription = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`text-sm opacity-90 ${className}`}
    {...props}
  />
))
ToastDescription.displayName = "ToastDescription"

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastTitle,
  ToastDescription,
}