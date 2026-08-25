import type { Metadata } from "next";
import { ContentPage } from "@/components/common/content-page";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const metadata: Metadata = { title: "Preguntas frecuentes | Azaria" };

const FAQS = [
  {
    q: "¿Azaria usa dinero real?",
    a: "No. Azaria es un proyecto de demostración: el monedero, las compras y los premios son completamente simulados y no tienen valor monetario real.",
  },
  {
    q: "¿Cómo recargo mi monedero?",
    a: "Ve a la sección Monedero y elige un monto de recarga. El saldo se agrega de inmediato, sin ningún cargo real.",
  },
  {
    q: "¿Cómo sé si gané?",
    a: "En “Mis boletos” cada boleto muestra su estado (pendiente, ganador o perdedor) una vez que se celebra el sorteo. También puedes validar un código de boleto en “Validar boleto ganador”.",
  },
  {
    q: "¿Puedo jugar sin registrarme?",
    a: "Puedes explorar el catálogo de juegos y resultados sin cuenta, pero para comprar un boleto necesitas iniciar sesión.",
  },
  {
    q: "¿Qué es la cuenta demo?",
    a: "Es una cuenta de prueba con saldo e historial precargados para que puedas explorar la plataforma de inmediato, sin registrarte.",
  },
];

export default function FaqPage() {
  return (
    <ContentPage title="Preguntas frecuentes">
      <Accordion>
        {FAQS.map((item, i) => (
          <AccordionItem key={item.q} value={String(i)}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </ContentPage>
  );
}
