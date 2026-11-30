import * as vehiculoService from '../services/vehiculoService.js';

export function listar(req, res) {
  res.json(vehiculoService.listarVehiculos());
}

export function registrar(req, res, next) {
  try {
    const vehiculo = vehiculoService.registrarVehiculo(req.body);
    res.status(201).json(vehiculo);
  } catch (error) {
    next(error);
  }
}
