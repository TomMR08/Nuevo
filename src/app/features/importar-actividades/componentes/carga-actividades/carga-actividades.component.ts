import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActividadesService } from '../../../actividades-tmr/servicios/actividades.service';
import { ResumenSeguimiento } from '../../../actividades-tmr/modelos/seguimiento.model';

@Component({
  selector: 'app-carga-actividades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carga-actividades.component.html',
  styleUrl: './carga-actividades.component.scss'
})
export class CargaActividadesComponent implements OnInit {
  private actividadesService = inject(ActividadesService);
  resumen = signal<ResumenSeguimiento | null>(null);
  filtros = signal({
    busquedaGeneral: '',
    cliente: '',
    fechaDesde: '2026-04-01',
    fechaHasta: '2026-04-30'
  });

  ngOnInit() {
    this.actividadesService.getResumenSeguimiento().subscribe({
      next: (data) => this.resumen.set(data)
    });
  }

  onFilterChange(campo: string, valor: any) {
    this.filtros.update(f => ({ ...f, [campo]: valor }));
  }
}
