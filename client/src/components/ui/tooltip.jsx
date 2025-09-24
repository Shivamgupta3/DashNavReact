import { forwardRef } from "react"

const TooltipProvider = ({ children, ...props }) => {
  return <div {...props}>{children}</div>
}

const Tooltip = forwardRef(({ children, ...props }, ref) => {
  return <div ref={ref} {...props}>{children}</div>
})
Tooltip.displayName = "Tooltip"

const TooltipTrigger = forwardRef(({ children, ...props }, ref) => {
  return <div ref={ref} {...props}>{children}</div>
})
TooltipTrigger.displayName = "TooltipTrigger"

const TooltipContent = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md ${className}`}
    {...props}
  />
))
TooltipContent.displayName = "TooltipContent"

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }