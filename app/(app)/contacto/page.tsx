"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { ContentPage } from "@/components/common/content-page";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Escribe tu nombre"),
  email: z.string().email("Correo inválido"),
  message: z.string().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)"),
});

type FormValues = z.infer<typeof schema>;

export default function ContactoPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Mensaje enviado. Te responderemos pronto.");
    reset();
  }

  return (
    <ContentPage title="Contacto" subtitle="¿Dudas o comentarios? Escríbenos.">
      <div className="mb-6 flex flex-col gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <Mail className="size-4" /> soporte@azaria.mx
        </span>
        <span className="flex items-center gap-2">
          <Phone className="size-4" /> 800 000 0000
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="size-4" /> Ciudad de México, México
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3" noValidate>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Nombre</Label>
          <Input id="name" {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="message">Mensaje</Label>
          <Textarea id="message" rows={5} {...register("message")} />
          {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
        </div>
        <Button type="submit" className="w-fit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          Enviar mensaje
        </Button>
      </form>
    </ContentPage>
  );
}
