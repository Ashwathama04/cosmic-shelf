"use client"

export type ToastOptions = {
  title: string
  description?: string
  variant?: "default" | "destructive"
}

export function useToast() {
  function toast({
    title,
    description,
    variant = "default",
  }: ToastOptions) {
    const message = description
      ? `${title}\n\n${description}`
      : title

    if (variant === "destructive") {
      console.error(message)
    }

    window.alert(message)
  }

  return { toast }
}