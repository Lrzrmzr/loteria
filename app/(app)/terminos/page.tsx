import type { Metadata } from "next";
import { ContentPage } from "@/components/common/content-page";

export const metadata: Metadata = { title: "Términos y condiciones | Azaria" };

export default function TerminosPage() {
  return (
    <ContentPage title="Términos y condiciones">
      <p className="text-muted-foreground">
        Azaria es un proyecto de demostración construido con fines de portafolio. No es un operador de sorteos real,
        no procesa pagos ni premios reales, y el uso de nombres, marcas o mecánicas de juego es enteramente ficticio.
      </p>
      <h2>Uso de la plataforma</h2>
      <p className="text-muted-foreground">
        Al crear una cuenta aceptas que toda la actividad —saldo, compras, sorteos y premios— es simulada localmente
        en tu navegador y no representa transacciones ni obligaciones reales.
      </p>
      <h2>Datos</h2>
      <p className="text-muted-foreground">
        La información que ingreses se almacena únicamente en tu navegador (localStorage) y no se envía a ningún
        servidor.
      </p>
      <h2>Propiedad intelectual</h2>
      <p className="text-muted-foreground">
        Los nombres de juegos, logotipos y textos de esta demostración son creaciones originales y no están
        asociados con ninguna lotería, operador de pronósticos ni marca registrada existente.
      </p>
    </ContentPage>
  );
}
