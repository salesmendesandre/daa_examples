import { apiClient } from './client'

// Servicio de documentos: conoce las rutas de la API y devuelve directamente
// los datos (response.data), de modo que las vistas no ven axios.

/**
 * GET /documents con paginación y orden (capítulo 9).
 * Devuelve { data: Documento[], meta: { total, page, limit, totalPages, hasNextPage, hasPrevPage } }.
 */
export async function listarDocumentos(params = {}) {
  const { data } = await apiClient.get('/documents', { params })
  return data
}

/** POST /documents (requiere token) → el documento creado (201) */
export async function crearDocumento(documento) {
  const { data } = await apiClient.post('/documents', documento)
  return data
}

/**
 * POST /documents/upload-pdf (requiere token) con multipart/form-data.
 * Devuelve { message, document, numPages } (201).
 */
export async function subirPdf(archivo, titulo, alProgresar) {
  // FormData construye el cuerpo multipart: cada append es un campo
  const formData = new FormData()
  // el nombre del campo debe coincidir con uploadMemory.single('file') del backend
  formData.append('file', archivo)
  if (titulo) formData.append('title', titulo)

  // Sin Content-Type: el navegador lo pone él mismo, con el boundary que separa los campos
  const { data } = await apiClient.post('/documents/upload-pdf', formData, {
    timeout: 0, // sin límite: subir 10 MB puede tardar más que los 10 s del cliente
    // axios la llama varias veces mientras envía el archivo; progress va de 0 a 1
    onUploadProgress: (evento) => alProgresar(Math.round(evento.progress * 100))
  })
  return data
}
