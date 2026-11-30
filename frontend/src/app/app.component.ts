import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehiculo, VehiculoService } from './vehiculo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  vehiculos: Vehiculo[] = [];
  cargando = true;
  error = '';
  formulario = {
    placa: '',
    propietario: '',
    marca: '',
    fabricacion: null as number | null,
    valor_comercial: null as number | null
  };

  constructor(private vehiculoService: VehiculoService) {}

  ngOnInit(): void {
    this.cargarVehiculos();
  }

  async cargarVehiculos(): Promise<void> {
    try {
      this.vehiculos = await this.vehiculoService.listar();
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Ocurrió un error.';
    } finally {
      this.cargando = false;
    }
  }

  async registrar(): Promise<void> {
    this.error = '';
    try {
      const nuevo = await this.vehiculoService.registrar({
        placa: this.formulario.placa,
        propietario: this.formulario.propietario,
        marca: this.formulario.marca,
        fabricacion: Number(this.formulario.fabricacion),
        valor_comercial: Number(this.formulario.valor_comercial)
      });
      this.vehiculos = [nuevo, ...this.vehiculos];
      this.formulario = { placa: '', propietario: '', marca: '', fabricacion: null, valor_comercial: null };
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Ocurrió un error.';
    }
  }
}
