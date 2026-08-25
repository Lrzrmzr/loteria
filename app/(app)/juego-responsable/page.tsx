import type { Metadata } from "next";
import { ContentPage } from "@/components/common/content-page";

export const metadata: Metadata = { title: "Juego responsable | Azaria" };

export default function JuegoResponsablePage() {
  return (
    <ContentPage title="Juego responsable">
      <p className="text-muted-foreground">
        Aunque Azaria es una plataforma simulada sin dinero real, replicamos las buenas prácticas de juego
        responsable de la industria como parte del ejercicio de diseño de este portafolio.
      </p>
      <h2>Recomendaciones</h2>
      <ul>
        <li>Juega por entretenimiento, nunca como una forma de obtener ingresos.</li>
        <li>Establece límites de tiempo y de gasto antes de jugar.</li>
        <li>No juegues bajo presión emocional o financiera.</li>
        <li>El juego está dirigido únicamente a personas mayores de edad.</li>
      </ul>
    </ContentPage>
  );
}
