import { useState } from "react"
import type { ComponentProps } from "react"
import { Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface PasswordInputProps extends Omit<ComponentProps<typeof Input>, "type"> {
  wrapperClassName?: string
}

export function PasswordInput({
  className,
  wrapperClassName,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className={cn("relative", wrapperClassName)}>
      <Input
        type={visible ? "text" : "password"}
        className={cn("pr-12", className)}
        {...props}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={visible ? "Parolni yashirish" : "Parolni ko‘rsatish"}
        aria-pressed={visible}
        onClick={() => setVisible((value) => !value)}
        className="absolute top-1 right-1 size-10 rounded-lg"
      >
        {visible ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  )
}
