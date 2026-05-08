import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { SeguimientoActividad, ResumenSeguimiento } from '../modelos/seguimiento.model';

@Injectable({
  providedIn: 'root'
})
export class ActividadesService {
  // Lista centralizada de clientes
  private clientes = [
    'BANCO DEL PACIFICO',
    'PRODUBANCO',
    'BANCO PICHINCHA',
    'DINERS CLUB'
  ];

  private mockActividades: SeguimientoActividad[] = Array.from({ length: 45 }, (_, i) => ({
    id: (i + 1).toString(),
    colaborador: { nombre: i % 2 === 0 ? ' Daniel Francisco Caisaguano Sanchez' : ' Dylan Alejandro Beltran Tovar' },
    proyecto: i % 2 === 0 ? 'Middleware Fabrica de software' : 'Accesos Fabrica de software',
    cliente: this.clientes[i % this.clientes.length], // Asignar clientes de forma dinámica
    liderTecnico: i % 2 === 0 ? 'Elba Basurto' : 'DIANA CHECA',
    nroHoras: 96.00 + i,
    estado: i % 3 === 0 ? 'Aprobado' : 'En progreso',
    diasConReporte: 12 + (i % 5),
    diasACompletar: 8 - (i % 5),
    fecha: new Date('2026-04-01')
  }));

  getActividades(): Observable<SeguimientoActividad[]> {
    return of(this.mockActividades);
  }

  getClientes(): Observable<string[]> {
    return of(this.clientes);
  }

  getResumenSeguimiento(): Observable<ResumenSeguimiento> {
    return of({
      horasPorRegistrar: 96.50,
      horasRegistradas: 1473.50,
      promedioPorDia: 73.68,
      colaboradoresActivos: 10,
      proyectosActivos: 8
    });
  }

  getResumenMensual(): Observable<any> {
    return of({
      horasRegistradas: 0,
      progreso: 0
    });
  }

  addActivity(activity: any) {
    console.log('Actividad guardada:', activity);
  }
}
