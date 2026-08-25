import type { Metadata } from "next";
import { ContentPage } from "@/components/common/content-page";

export const metadata: Metadata = { title: "Cómo jugar | Azaria" };

const STEPS = [
  {
    title: "1. Crea tu cuenta",
    body: "Regístrate en segundos o entra con la cuenta demo para probar la plataforma sin compromisos.",
  },
  {
    title: "2. Elige tu juego",
    body: "Azaria tiene tres tipos de juego: tablero de números, pronóstico deportivo y billetes preimpresos. Cada uno con su propia mecánica.",
  },
  {
    title: "3. Arma tu boleto",
    body: "Selecciona tus números, tus resultados de partidos o busca un billete disponible. Puedes usar la opción “Automático” para elegir al azar.",
  },
  {
    title: "4. Paga con tu monedero",
    body: "Confirma tu compra y el costo se descuenta al instante de tu monedero Azaria. Recibirás un comprobante en PDF.",
  },
  {
    title: "5. Revisa tus resultados",
    body: "Consulta el estado de tus boletos en “Mis boletos” o valida un código de boleto en “Validar boleto ganador”.",
  },
];

export default function ComoJugarPage() {
  return (
    <ContentPage title="Cómo jugar" subtitle="Cinco pasos para empezar a jugar en Azaria.">
      {STEPS.map((step) => (
        <div key={step.title}>
          <h2>{step.title}</h2>
          <p className="text-muted-foreground">{step.body}</p>
        </div>
      ))}
    </ContentPage>
  );
}
