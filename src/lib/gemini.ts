import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;
function getAi() {
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || "dummy_key_to_prevent_crash_at_startup",
    });
  }
  return aiInstance;
}

export async function* generateLegalStrategyStream(
  caseDescription: string,
  clientRole: "victima" | "acusado",
) {
  const systemPrompt = `Eres un abogado litigante experto en derecho penal, civil y constitucional en Colombia.
Tu objetivo es ayudar a otro abogado a preparar la estrategia legal para el siguiente caso.
El abogado está defendiendo a: ${clientRole.toUpperCase()}.

INSTRUCCIONES CRÍTICAS:
1. Plan a seguir: Dicta el plan paso a paso y la estrategia exacta que se debe seguir para ganar el caso.
2. Leyes aplicables: Proporciona las leyes, artículos (Constitución, Códigos) y jurisprudencia que defienden la posición para ganar el caso.
3. Si defiendes a la VÍCTIMA: Busca la máxima sentencia y reparación.
4. Si defiendes al ACUSADO: Busca atenuantes, fallas procesales y beneficios para absolver o rebajar la sentencia.

Estructura tu respuesta exactamente así:
- **Resumen y Valoración del Caso**
- **Leyes y Artículos Clave para Ganar**
- **Plan de Acción paso a paso (Estrategia)**
- **Documentación y Pruebas a presentar**`;

  const prompt = `${systemPrompt}\n\nDetalles del Caso:\n${caseDescription}`;

  try {
    const responseStream = await getAi().models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error generating strategy:", error);
    throw new Error("Hubo un error al generar la estrategia legal con IA.");
  }
}

export async function* regenerateStrategyStream(caseProblem: string) {
  const systemPrompt = `Eres un abogado litigante experto en derecho en Colombia.
Se han modificado los detalles del caso. Analiza los nuevos hechos y genera una nueva estrategia.

Nuevos Hechos / Problema del caso:
${caseProblem}

INSTRUCCIONES CRÍTICAS:
Estructura tu respuesta exactamente así, utilizando el formato Markdown:
- **Resumen y Valoración del Caso**
- **Leyes y Artículos Clave para Ganar**
- **Plan de Acción paso a paso (Estrategia)**
- **Documentación y Pruebas a presentar**`;

  try {
    const responseStream = await getAi().models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error regenerating strategy:", error);
    throw new Error(
      "Hubo un error al generar la nueva estrategia legal con IA.",
    );
  }
}

export async function* generateContradiccionesStream(evidencia: string) {
  const systemPrompt = `Eres un juez y analista experto en determinar inconsistencias en testimonios jurídicos.
Tienes que leer las declaraciones, testimonios y fechas proporcionadas y encontrar todas las contradicciones.

Evidencia a analizar:
${evidencia}

INSTRUCCIONES CRÍTICAS:
Estructura tu respuesta exactamente así, utilizando el formato Markdown:
- **Resumen de los Hechos**
- **Discrepancias y Contradicciones Detectadas** (Usa viñetas, especifica quién dice qué y por qué se contradice).
- **Línea de Tiempo Sugerida**
- **Valoración de Credibilidad**`;

  try {
    const responseStream = await getAi().models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error generating contradicciones:", error);
    throw new Error("Hubo un error al generar el análisis de contradicciones.");
  }
}
