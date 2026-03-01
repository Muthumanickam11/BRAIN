"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

/**
 * PasswordInput
 * A controlled input that toggles visibility with an eye/eye-off button.
 * Accepts all native input props. Use value/onChange to control from parent.
 */
type Props = React.InputHTMLAttributes<HTMLInputElement>

const PasswordInput = React.forwardRef<HTMLInputElement, Props>(function PasswordInput({ className, ...props }, ref) {
  const [show, setShow] = React.useState(false)
  const toggle = () => setShow((s) => !s)

  return (
    <div className="relative">
      <Input
        ref={ref}
        type={show ? "text" : "password"}
        className={className}
        {...props}
        aria-label={props["aria-label"] || "Password"}
        autoComplete={props.autoComplete || "current-password"}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        onClick={toggle}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </Button>
    </div>
  )
})

export default PasswordInput
