const toxicity = require("@tensorflow-models/toxicity");

// Configuración del modelo
const THRESHOLD = 0.5; // Más sensible para demostrar alertas
let modeloCargado = null;

/**
 * Inicializa el modelo de toxicidad de TensorFlow
 */
async function iniciarAlerta() {
  if (modeloCargado) return modeloCargado;
  
  try {
    console.log("🔄 Cargando modelo de toxicidad...");
    modeloCargado = await toxicity.load(THRESHOLD);
    console.log("✅ Modelo cargado exitosamente!");
    return modeloCargado;
  } catch (error) {
    console.error("❌ Error al cargar el modelo:", error);
    throw error;
  }
}

/**
 * Alerta visual y sonora estilo "camión"
 */
function lanzarAlertaVisual(tipoToxicidad, confianza) {
  const porcentaje = Math.round(confianza * 100);
  
  console.log("\n");
  console.log("╔════════════════════════════════════════╗");
  console.log("║                                        ║");
  console.log("║      🚨 ¡¡ALERTA CAMIÓN DETECTADA!! 🚨║");
  console.log("║                                        ║");
  console.log(`║  📢 Tipo: ${tipoToxicidad.padEnd(30)} ║`);
  console.log(`║  ⚡ Confianza: ${porcentaje}%  ║`);
  console.log("║                                        ║");
  console.log("║    🚛 ¡¡PIII PIII!! ¡¡PIII PIII!!   ║");
  console.log("║                                        ║");
  console.log("╚════════════════════════════════════════╝");
  console.log("\n");
  
  // Sonidos de alerta
  for (let i = 0; i < 3; i++) {
    console.log("🔊 ¡PIII PIII! 🔊");
  }
}

/**
 * Verifica la toxicidad de un texto
 */
async function checarToxicidad(texto) {
  try {
    const model = await iniciarAlerta();
    const inputs = [texto];

    console.log(`\n📝 Analizando: "${texto}"`);
    const predictions = await model.classify(inputs);

    let toxicidadDetectada = false;

    predictions.forEach(prediction => {
      const confianza = prediction.results[0].probabilities[1];
      const esTaxico = prediction.results[0].match;
      
      console.log(`   └─ ${prediction.label}: ${(confianza * 100).toFixed(2)}% ${esTaxico ? "⚠️ TÓXICO" : "✅ OK"}`);

      if (esTaxico) {
        toxicidadDetectada = true;
        lanzarAlertaVisual(prediction.label, confianza);
      }
    });

    if (!toxicidadDetectada) {
      console.log("   ✨ Contenido seguro - Sin alertas\n");
    }

    return toxicidadDetectada;

  } catch (error) {
    console.error("❌ Error al clasificar:", error);
    throw error;
  }
}

/**
 * Prueba el modelo con varios ejemplos
 */
async function ejecutarPruebas() {
  const ejemplos = [
    "Este es un comentario muy amable y respetuoso",
    "¡Eres una persona increíble!",
    "Te odio, eres horrible",
    "Este contenido es totalmente inaceptable",
    "Hola, ¿cómo estás?",
  ];

  console.log("\n" + "=".repeat(50));
  console.log("🧪 INICIANDO PRUEBAS DEL MODELO DE TOXICIDAD");
  console.log("=".repeat(50) + "\n");

  for (const texto of ejemplos) {
    await checarToxicidad(texto);
  }

  console.log("\n" + "=".repeat(50));
  console.log("✅ PRUEBAS COMPLETADAS");
  console.log("=".repeat(50));
}

// Exportar funciones para usar en otros archivos
module.exports = {
  iniciarAlerta,
  checarToxicidad,
  lanzarAlertaVisual,
  ejecutarPruebas,
};

// Ejecutar pruebas si se corre directamente
if (require.main === module) {
  ejecutarPruebas().catch(console.error);
}
