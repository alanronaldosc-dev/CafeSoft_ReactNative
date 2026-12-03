// Pruebas unitarias del servicio de predicción de productos.
// HU-052: Predicción de productos más vendidos y menos vendidos.
// Se mockea la instancia de axios para no depender de la red.

jest.mock('../config/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

import api from '../config/api';
import PrediccionService from '../services/PrediccionService';

// ─────────────────────────────────────────────
// Datos de ejemplo reutilizados en los tests
// ─────────────────────────────────────────────
const masVendidosMock = [
  { productoId: 1, nombre: 'Café Americano', prediccion: 320 },
  { productoId: 2, nombre: 'Café Latte', prediccion: 280 },
];

const menosVendidosMock = [
  { productoId: 5, nombre: 'Té Verde', prediccion: 15 },
  { productoId: 6, nombre: 'Jugo Natural', prediccion: 10 },
];

const resumenMock = {
  masVendidos: masVendidosMock,
  menosVendidos: menosVendidosMock,
};

const productoPrediccionMock = {
  productoId: 1,
  nombre: 'Café Americano',
  prediccion: 320,
  tendencia: 'alza',
};

// ─────────────────────────────────────────────
// Suite principal
// ─────────────────────────────────────────────
describe('PrediccionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ── getMasVendidos ──────────────────────────
  describe('getMasVendidos', () => {
    it('retorna la lista de productos más vendidos', async () => {
      api.get.mockResolvedValue({ data: masVendidosMock });

      const resultado = await PrediccionService.getMasVendidos();

      expect(api.get).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith('/prediccion/mas-vendidos');
      expect(resultado).toEqual(masVendidosMock);
    });

    it('propaga el error cuando la API falla', async () => {
      api.get.mockRejectedValue(new Error('500 Internal Server Error'));

      await expect(PrediccionService.getMasVendidos()).rejects.toThrow(
        '500 Internal Server Error'
      );
    });
  });

  // ── getMenosVendidos ────────────────────────
  describe('getMenosVendidos', () => {
    it('retorna la lista de productos menos vendidos', async () => {
      api.get.mockResolvedValue({ data: menosVendidosMock });

      const resultado = await PrediccionService.getMenosVendidos();

      expect(api.get).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith('/prediccion/menos-vendidos');
      expect(resultado).toEqual(menosVendidosMock);
    });

    it('propaga el error cuando la API falla', async () => {
      api.get.mockRejectedValue(new Error('503 Service Unavailable'));

      await expect(PrediccionService.getMenosVendidos()).rejects.toThrow(
        '503 Service Unavailable'
      );
    });
  });

  // ── getResumen ──────────────────────────────
  describe('getResumen', () => {
    it('retorna el resumen combinado de predicciones', async () => {
      api.get.mockResolvedValue({ data: resumenMock });

      const resultado = await PrediccionService.getResumen();

      expect(api.get).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith('/prediccion/resumen');
      expect(resultado).toEqual(resumenMock);
      expect(resultado).toHaveProperty('masVendidos');
      expect(resultado).toHaveProperty('menosVendidos');
    });

    it('propaga el error cuando la API falla', async () => {
      api.get.mockRejectedValue(new Error('404 Not Found'));

      await expect(PrediccionService.getResumen()).rejects.toThrow(
        '404 Not Found'
      );
    });
  });

  // ── getByProducto ───────────────────────────
  describe('getByProducto', () => {
    it('retorna la predicción para el producto solicitado', async () => {
      api.get.mockResolvedValue({ data: productoPrediccionMock });

      const resultado = await PrediccionService.getByProducto(1);

      expect(api.get).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith('/prediccion/producto/1');
      expect(resultado).toEqual(productoPrediccionMock);
      expect(resultado.productoId).toBe(1);
    });

    it('construye la URL correctamente con distintos IDs', async () => {
      api.get.mockResolvedValue({ data: { productoId: 42, prediccion: 50 } });

      await PrediccionService.getByProducto(42);

      expect(api.get).toHaveBeenCalledWith('/prediccion/producto/42');
    });

    it('propaga el error cuando el producto no existe', async () => {
      api.get.mockRejectedValue(new Error('404 Producto no encontrado'));

      await expect(PrediccionService.getByProducto(999)).rejects.toThrow(
        '404 Producto no encontrado'
      );
    });
  });
});
