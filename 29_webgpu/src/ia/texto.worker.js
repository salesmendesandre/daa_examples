import { pipeline } from '@huggingface/transformers'

// Modelo de lenguaje pequeño publicado en Hugging Face: recibe una pregunta y responde con texto
const MODELO = 'HuggingFaceTB/SmolLM2-360M-Instruct'

// El pipeline reúne el tokenizador y el modelo: se carga una vez y sirve para todas las preguntas
let generador = null

// La página habla con el worker con mensajes: { tipo: 'cargar' } y { tipo: 'preguntar' }
self.onmessage = async ({ data }) => {
  try {
    if (data.tipo === 'cargar') await cargar(data.device)
    if (data.tipo === 'preguntar') await preguntar(data.pregunta)
  } catch (err) {
    self.postMessage({ tipo: 'error', mensaje: err.message })
  }
}

// Transformers.js la llama varias veces por archivo mientras lo descarga
function alProgresar(info) {
  if (info.status === 'progress') {
    self.postMessage({ tipo: 'progreso', archivo: info.file, porcentaje: info.progress })
  }
}

async function cargar(device) {
  const inicio = performance.now()
  generador = await pipeline('text-generation', MODELO, {
    device,
    // q4f16: pesos de 4 bits y cálculos de 16 bits; en WebGPU necesita la característica shader-f16
    dtype: 'q4f16',
    progress_callback: alProgresar
  })
  self.postMessage({ tipo: 'cargado', segundos: (performance.now() - inicio) / 1000 })
}

async function preguntar(pregunta) {
  const inicio = performance.now()

  // La pregunta va en formato de chat: el pipeline le aplica la plantilla del modelo
  const mensajes = [{ role: 'user', content: pregunta }]
  const salida = await generador(mensajes, { max_new_tokens: 150, do_sample: false })

  // generated_text es la conversación completa: la respuesta es el último mensaje
  const respuesta = salida[0].generated_text.at(-1).content
  self.postMessage({ tipo: 'respuesta', texto: respuesta.trim(), segundos: (performance.now() - inicio) / 1000 })
}
