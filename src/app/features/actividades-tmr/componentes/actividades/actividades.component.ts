import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActividadesService } from '../../servicios/actividades.service';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isHoliday: boolean;
  hours: number;
}

@Component({
  selector: 'app-actividades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './actividades.component.html',
  styleUrl: './actividades.component.scss'
})
export class ActividadesComponent implements OnInit {
  private actividadesService = inject(ActividadesService);

  currentDate = signal(new Date());
  calendarDays: CalendarDay[] = [];
  weekDays = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  // KPIs Dinámicos
  horasRegistradasHoy = signal(0.00);
  horasPorRegistrarHoy = signal(8.00); // Esto podría variar por rol
  horasSemana = signal(0.00);
  horasMes = signal(0.00);

  // Signal para el resumen mensual (backend)
  resumen = signal<any>(null);

  // Signals para el modal de actividad
  isModalOpen = signal(false);
  selectedDateForActivity = signal('');
  selectedTipo = signal('Desarrollo');
  selectedProyecto = signal('Proyecto bolsa de empleo');
  requirementCode = signal('');
  description = signal('');
  hours = signal(8);
  
  // Recurrencia
  isRecurrente = signal(false);
  startDateRecurrente = signal('');
  endDateRecurrente = signal('');
  horasPorDia = signal(8);
  incluirFinesSemana = signal(false);
  incluirFeriados = signal(false);

  // Signals para el reporte
  isReportModalOpen = signal(false);
  clientes = signal<string[]>([]);
  reportSelectedCliente = signal('');
  reportSelectedYear = signal('2026');
  reportSelectedMonth = signal('Mayo');
  years = ['2024', '2025', '2026'];
  monthsFull = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  // Lista de feriados
  private holidays = [
    { m: 0, d: 1 }, { m: 1, d: 20 }, { m: 2, d: 29 }, { m: 3, d: 1 },
    { m: 3, d: 2 }, { m: 4, d: 1 }, { m: 4, d: 24 }, { m: 7, d: 10 },
    { m: 10, d: 15 }, { m: 11, d: 25 }
  ];

  resumenRecurrencia = computed(() => {
    if (!this.isRecurrente() || !this.startDateRecurrente() || !this.endDateRecurrente()) return null;
    return { cantidad: 5, desde: this.startDateRecurrente(), hasta: this.endDateRecurrente() };
  });

  ngOnInit() {
    this.generateCalendar();
    this.cargarResumen();
    this.cargarClientes();
  }

  cargarClientes() {
    this.actividadesService.getClientes().subscribe(data => this.clientes.set(data));
  }

  cargarResumen() {
    this.actividadesService.getResumenMensual().subscribe({
      next: (data: any) => {
        this.resumen.set(data);
        // Inicializar KPIs con datos del "backend" si existen
        if (data) {
          this.horasMes.set(data.horasRegistradas || 0);
        }
      }
    });
  }

  generateCalendar() {
    const year = this.currentDate().getFullYear();
    const month = this.currentDate().getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days: CalendarDay[] = [];
    for (let i = firstDay; i > 0; i--) {
      const d = new Date(year, month, 1 - i);
      days.push({ date: d, isCurrentMonth: false, isToday: false, isHoliday: this.checkIfHoliday(d), hours: 0 });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      const isToday = d.toDateString() === new Date().toDateString();
      days.push({ date: d, isCurrentMonth: true, isToday, isHoliday: this.checkIfHoliday(d), hours: 0 });
    }
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const d = new Date(year, month + 1, i);
      days.push({ date: d, isCurrentMonth: false, isToday: false, isHoliday: this.checkIfHoliday(d), hours: 0 });
    }
    this.calendarDays = days;
  }

  private checkIfHoliday(date: Date): boolean {
    return this.holidays.some(h => h.m === date.getMonth() && h.d === date.getDate());
  }

  prevMonth() {
    this.currentDate.update(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    this.generateCalendar();
  }

  nextMonth() {
    this.currentDate.update(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    this.generateCalendar();
  }

  openAddActivityModal(date?: Date) {
    if (date) this.selectedDateForActivity.set(this.formatDate(date));
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.resetForm();
  }

  openReportModal() { this.isReportModalOpen.set(true); }
  closeReportModal() { this.isReportModalOpen.set(false); }

  generateReport() { this.closeReportModal(); }

  private resetForm() {
    this.requirementCode.set('');
    this.description.set('');
    this.isRecurrente.set(false);
  }

  onHoursChange(value: any, target: 'single' | 'recurring') {
    const numValue = Number(value);
    const validatedValue = numValue < 0 ? 0 : numValue;
    if (target === 'single') this.hours.set(validatedValue);
    else this.horasPorDia.set(validatedValue);
  }

  saveActivity() {
    const h = Number(this.hours());
    if (h < 0) return;

    // Simular actualización dinámica de KPIs
    this.horasRegistradasHoy.update(current => current + h);
    this.horasPorRegistrarHoy.update(current => Math.max(0, current - h));
    this.horasSemana.update(current => current + h);
    this.horasMes.update(current => current + h);

    this.closeModal();
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  applyDateMask(event: any, type: string) {
    let v = event.target.value.replace(/\D/g, '');
    if (v.length > 8) v = v.substring(0, 8);
    if (v.length >= 2) v = v.substring(0, 2) + '/' + v.substring(2);
    if (v.length >= 5) v = v.substring(0, 5) + '/' + v.substring(5);
    event.target.value = v;
    if (type === 'main') this.selectedDateForActivity.set(v);
    if (type === 'start') this.startDateRecurrente.set(v);
    if (type === 'end') this.endDateRecurrente.set(v);
  }

  getSystemDate(formattedDate: string): string {
    if (!formattedDate || formattedDate.length < 10) return '';
    const [d, m, y] = formattedDate.split('/');
    return `${y}-${m}-${d}`;
  }

  onNativeDateChange(event: any, type: string) {
    const date = new Date(event.target.value + 'T00:00:00');
    const formatted = this.formatDate(date);
    if (type === 'main') this.selectedDateForActivity.set(formatted);
    if (type === 'start') this.startDateRecurrente.set(formatted);
    if (type === 'end') this.endDateRecurrente.set(formatted);
  }
}
