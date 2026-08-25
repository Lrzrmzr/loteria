import type { Metadata } from "next";
import { ContentPage } from "@/components/common/content-page";

export const metadata: Metadata = { title: "Aviso de privacidad | Azaria" };

export default function PrivacidadPage() {
  return (
    <ContentPage title="Aviso de privacidad">
      <p className="text-muted-foreground">
        Esta demostración no cuenta con un backend real. Los datos que ingreses al registrarte (nombre, correo,
        teléfono) se guardan exclusivamente en el almacenamiento local de tu navegador y nunca salen de tu equipo.
      </p>
      <h2>Qué se almacena</h2>
      <ul>
        <li>Datos de tu cuenta (nombre, correo, teléfono)</li>
        <li>Saldo e historial de tu monedero simulado</li>
        <li>Boletos comprados y su estado</li>
      </ul>
      <h2>Cómo borrar tus datos</h2>
      <p className="text-muted-foreground">
        Puedes eliminar toda la información en cualquier momento borrando los datos del sitio desde la configuración
        de tu navegador.
      </p>
    </ContentPage>
  );
}
