import * as vehiculoRepository from '../repositories/vehiculoRepository.js';

function invalid(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function calcularImpuesto(marca, fabricacion, valorComercial) {
  let impuesto = valorComercial * 0.025;

  if (fabricacion < 2010) impuesto += impuesto * 0.10;
  if (/^[aeiouáéíóú]/i.test(marca)) impuesto -= 30;

  return Math.round(Math.max(0, impuesto) * 100) / 100;
}

function crearCodigoRevision(placa, propietario, fabricacion) {
  const longitudPropietario = propietario.trim().length;
  const ultimoDigitoAnio = String(fabricacion).slice(-1);
  return `${placa.slice(0, 3)}${longitudPropietario}${ultimoDigitoAnio}`;
}

export function listarVehiculos() {
  return vehiculoRepository.findAll();
}

export function registrarVehiculo(datos) {
  const { placa, propietario, marca, fabricacion, valor_comercial } = datos;

  if (typeof placa !== 'string' || placa.length < 4 || placa[3] !== '-') {
    throw invalid('La placa debe tener un guion en la cuarta posición.');
  }
  if (typeof propietario !== 'string' || !propietario.trim()) {
    throw invalid('Ingrese el nombre del propietario.');
  }
  if (typeof marca !== 'string' || !marca.trim()) {
    throw invalid('Ingrese la marca del vehículo.');
  }
  if (!Number.isInteger(fabricacion)) {
    throw invalid('El año de fabricación debe ser un número entero.');
  }
  if (typeof valor_comercial !== 'number' || !Number.isFinite(valor_comercial) || valor_comercial < 0) {
    throw invalid('El valor comercial debe ser un número no negativo.');
  }
  if (vehiculoRepository.findByPlate(placa)) {
    const error = new Error('Ya existe un vehículo con esa placa.');
    error.status = 409;
    throw error;
  }

  const vehiculo = {
    placa: placa.trim().toUpperCase(),
    propietario: propietario.trim(),
    marca: marca.trim(),
    fabricacion,
    valor_comercial,
    impuesto: calcularImpuesto(marca.trim(), fabricacion, valor_comercial),
    codigo_revision: crearCodigoRevision(placa.trim().toUpperCase(), propietario, fabricacion)
  };

  if (vehiculo.placa[3] !== '-') {
    throw invalid('La placa debe tener un guion en la cuarta posición.');
  }

  try {
    return vehiculoRepository.create(vehiculo);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_PRIMARYKEY' || error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      const duplicate = new Error('Ya existe un vehículo con esa placa.');
      duplicate.status = 409;
      throw duplicate;
    }
    throw error;
  }
}
