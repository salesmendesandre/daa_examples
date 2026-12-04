// Decide dónde se ejecutará el modelo: 'webgpu' (GPU) si se puede y 'wasm' (CPU) si no
export async function elegirDevice() {
  // navigator.gpu solo existe si el navegador tiene WebGPU y la página está en HTTPS o localhost
  if (!navigator.gpu) return 'wasm'

  // El adaptador representa una GPU del equipo; es null si no hay ninguna utilizable
  const adapter = await navigator.gpu.requestAdapter()
  return adapter ? 'webgpu' : 'wasm'
}
