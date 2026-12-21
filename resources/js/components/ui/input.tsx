import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-input file:text-foreground placeholder:text-slate-400 selection:bg-primary selection:text-primary-foreground flex h-12 w-full min-w-0 rounded-md border bg-white px-4 py-1 text-base text-foreground transition-[color,border-color,box-shadow] duration-200 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400",
        "focus-visible:border-primary-800 focus-visible:border-[1.5px] focus-visible:ring-4 focus-visible:ring-blue-500/30",
        "aria-invalid:border-danger-solid aria-invalid:border-[1.5px] aria-invalid:ring-0",
        className
      )}
      {...props}
    />
  )
}

export { Input }
