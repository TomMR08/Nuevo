import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SeguimientoActividad, ResumenSeguimiento } from '../../modelos/seguimiento.model';
import { ActividadesService } from '../../servicios/actividades.service';

@Component({
  selector: 'app-seguimiento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seguimiento.component.html',
  styleUrl: './seguimiento.component.scss'
})
export class SeguimientoComponent implements OnInit {
  private actividadesService = inject(ActividadesService);
  
  actividadesRaw = signal<SeguimientoActividad[]>([]);
  clientes = signal<string[]>([]);
  selectedCliente = signal('TODOS LOS CLIENTES');
  
  resumen = signal<ResumenSeguimiento | null>(null);
  isLoading = signal(true);
  periodoSeleccionado = signal<'quincena' | 'mes'>('mes');

  // Estado de Paginación
  currentPage = signal(1);
  itemsPerPage = signal(10);

  // Lista filtrada por cliente y luego paginada
  actividadesFiltradas = computed(() => {
    let list = this.actividadesRaw();
    if (this.selectedCliente() !== 'TODOS LOS CLIENTES') {
      list = list.filter(a => a.cliente === this.selectedCliente());
    }
    return list;
  });

  actividadesPaginadas = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    const end = start + this.itemsPerPage();
    return this.actividadesFiltradas().slice(start, end);
  });

  // Información de paginación para la vista
  paginationLabel = computed(() => {
    const total = this.actividadesFiltradas().length;
    if (total === 0) return '0 - 0 of 0';
    const start = (this.currentPage() - 1) * this.itemsPerPage() + 1;
    const end = Math.min(this.currentPage() * this.itemsPerPage(), total);
    return `${start} – ${end} of ${total}`;
  });

  canNext = computed(() => {
    return this.currentPage() * this.itemsPerPage() < this.actividadesFiltradas().length;
  });

  canPrev = computed(() => {
    return this.currentPage() > 1;
  });

  ngOnInit() {
    this.cargarDatos();
    this.cargarClientes();
  }

  cargarClientes() {
    this.actividadesService.getClientes().subscribe(data => {
      this.clientes.set(data);
    });
  }

  cargarDatos() {
    this.isLoading.set(true);
    this.actividadesService.getActividades().subscribe({
      next: (data) => {
        this.actividadesRaw.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });

    this.actividadesService.getResumenSeguimiento().subscribe({
      next: (data) => this.resumen.set(data)
    });
  }

  setPeriodo(periodo: 'quincena' | 'mes') {
    this.periodoSeleccionado.set(periodo);
  }

  nextPage() {
    if (this.canNext()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.canPrev()) {
      this.currentPage.update(p => p - 1);
    }
  }

  onItemsPerPageChange(event: any) {
    this.itemsPerPage.set(Number(event.target.value));
    this.currentPage.set(1);
  }

  onClienteChange(event: any) {
    this.selectedCliente.set(event.target.value);
    this.currentPage.set(1); // Resetear a pag 1 al filtrar
  }
}
