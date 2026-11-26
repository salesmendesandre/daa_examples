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
