/**
 * EJEMPLO: Cómo usar el módulo de detección de toxicidad
 * Ejecutar con: node example.js
 */

const { checarToxicidad } = require("./index.js");

async function main() {
  console.log("\n🔥 EJEMPLO DE USO DEL MODELO DE TOXICIDAD\n");
  
  // Ejemplo 1: Verificar un comentario
  console.log("--- Ejemplo 1: Comentario negativo ---");
  await checarToxicidad("Te odio, eres horrible");

  // Ejemplo 2: Verificar un comentario positivo
  console.log("\n--- Ejemplo 2: Comentario positivo ---");
  await checarToxicidad("¡Eres increíble, muchas gracias!");

  // Ejemplo 3: Usar en un caso real (simulado)
  console.log("\n--- Ejemplo 3: Caso de uso real ---");
  const comentariosUsuarios = [
    "Excelente producto, muy recomendado",
    "Es lo peor que he visto en mi vida",
    "¿Alguien sabe cómo funciona esto?",
  ];

  console.log("\n📋 Moderando comentarios de usuarios:\n");
  for (const comentario of comentariosUsuarios) {
    const esTaxico = await checarToxicidad(comentario);
    const estado = esTaxico ? "❌ RECHAZADO" : "✅ APROBADO";
    console.log(`${estado}\n`);
  }
}

main().catch(console.error);
