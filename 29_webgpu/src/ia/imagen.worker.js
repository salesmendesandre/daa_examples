import { AutoModelForVision2Seq, AutoProcessor, RawImage } from '@huggingface/transformers'

// Modelo de visión y lenguaje (VLM) publicado en Hugging Face: recibe una imagen y una pregunta
const MODELO = 'HuggingFaceTB/SmolVLM-256M-Instruct'

// El modelo vive en el worker: se carga una vez y sirve para todas las preguntas
let processor = null
let model = null

// La página habla con el worker con mensajes: { tipo: 'cargar' } y { tipo: 'preguntar' }
self.onmessage = async ({ data }) => {
  try {
    if (data.tipo === 'cargar') await cargar(data.device)
    if (data.tipo === 'preguntar') await preguntar(data.imagen, data.pregunta)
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
  // El procesador prepara las entradas: redimensiona la imagen y convierte el texto en tokens
  processor = await AutoProcessor.from_pretrained(MODELO, { progress_callback: alProgresar })
  // Los pesos del modelo: dónde se ejecuta (device) y con qué precisión (dtype)
  model = await AutoModelForVision2Seq.from_pretrained(MODELO, {
    device,
    dtype: 'q4',
    progress_callback: alProgresar
  })
  self.postMessage({ tipo: 'cargado', segundos: (performance.now() - inicio) / 1000 })
}

async function preguntar(archivo, pregunta) {
  const inicio = performance.now()

  // 1. Preparar la entrada: la imagen y la pregunta en el formato de chat del modelo
  const imagen = await RawImage.fromBlob(archivo)
  const mensajes = [{ role: 'user', content: [{ type: 'image' }, { type: 'text', text: pregunta }] }]
  const texto = processor.apply_chat_template(mensajes, { add_generation_prompt: true })
  const entradas = await processor(texto, [imagen], { do_image_splitting: false })

  // 2. Generar la respuesta, token a token, hasta un máximo de 100
  const salida = await model.generate({ ...entradas, max_new_tokens: 100, do_sample: false })

  // 3. Quedarse con los tokens nuevos (sin la pregunta) y convertirlos en texto
  const nuevos = salida.slice(null, [entradas.input_ids.dims.at(-1), null])
  const [respuesta] = processor.batch_decode(nuevos, { skip_special_tokens: true })

  self.postMessage({ tipo: 'respuesta', texto: respuesta.trim(), segundos: (performance.now() - inicio) / 1000 })
}
