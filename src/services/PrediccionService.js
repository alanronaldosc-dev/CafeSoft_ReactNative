import api from '../config/api';

/**
 * Servicio para los endpoints de predicción de productos.
 * HU-052: Predicción de productos más vendidos y menos vendidos.
 */
const PrediccionService = {

  /**
   * GET /api/prediccion/mas-vendidos
   * Retorna la lista de productos con mayor predicción de venta.
   */
  getMasVendidos: async () => {
    const response = await api.get('/prediccion/mas-vendidos');
    return response.data;
  },

  /**
   * GET /api/prediccion/menos-vendidos
   * Retorna la lista de productos con menor predicción de venta.
   */
  getMenosVendidos: async () => {
    const response = await api.get('/prediccion/menos-vendidos');
    return response.data;
  },

  /**
   * GET /api/prediccion/resumen
   * Retorna un resumen combinado de predicciones (mas vendidos + menos vendidos).
   */
  getResumen: async () => {
    const response = await api.get('/prediccion/resumen');
    return response.data;
  },

  /**
   * GET /api/prediccion/producto/:id
   * Retorna la predicción de venta para un producto específico.
   * @param {number} id - ID del producto
   */
  getByProducto: async (id) => {
    const response = await api.get(`/prediccion/producto/${id}`);
    return response.data;
  },
};

export default PrediccionService;
