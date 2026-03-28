"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Send } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { profile } from "@/content/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message should be at least 10 characters"),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  })

  const onSubmit = (data: ContactFormValues) => {
    const subject = encodeURIComponent(`Portfolio contact from ${data.name}`)
    const body = encodeURIComponent(`${data.message}

— ${data.name} <${data.email}>`)
    const href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    const anchor = document.createElement("a")
    anchor.href = href
    anchor.rel = "noopener noreferrer"
    anchor.click()
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border/70 bg-card/45 p-6 shadow-sm md:p-9"
      noValidate
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-xs text-destructive">{errors.name.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            rows={5}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          {errors.message ? (
            <p className="text-xs text-destructive">{errors.message.message}</p>
          ) : null}
        </div>
      </div>
      <Button
        type="submit"
        className="mt-8 w-full cursor-pointer gap-2 shadow-md shadow-primary/15 sm:w-auto"
      >
        <Send className="size-4" aria-hidden />
        Send via email
      </Button>
      {isSubmitSuccessful ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground" role="status">
          Your mail client should open with a draft—adjust the message and send when ready.
        </p>
      ) : null}
    </form>
  )
}
