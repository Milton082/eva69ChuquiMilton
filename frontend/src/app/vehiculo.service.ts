import { Injectable } from '@angular/core';

export interface Vehiculo {
  placa: string;
  propietario: string;
  marca: string;
  fabricacion: number;
  valor_comercial: number;
  impuesto: number;
  codigo_revision: string;
}

@Injectable({ providedIn: 'root' })
export class VehiculoService {
  async listar(): Promise<Vehiculo[]> {
    const respuesta = await fetch('/vehiculos');
    if (!respuesta.ok) throw new Error('No se pudo cargar el listado.');
    return respuesta.json();
  }

  async registrar(datos: Omit<Vehiculo, 'impuesto' | 'codigo_revision'>): Promise<Vehiculo> {
    const respuesta = await fetch('/vehiculos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.error || 'No se pudo registrar el vehículo.');
    return resultado;
  }
}
