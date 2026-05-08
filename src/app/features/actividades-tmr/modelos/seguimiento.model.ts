export interface Colaborador {
  nombre: string;
}

export interface SeguimientoActividad {
  id: string;
  colaborador: Colaborador;
  proyecto: string;
  cliente: string;
  liderTecnico: string;
  nroHoras: number;
  estado: 'Pendiente' | 'Aprobado' | 'Rechazado' | 'En revisión' | 'En progreso'; // Añadido 'En progreso'
  diasConReporte: number;
  diasACompletar: number;
  fecha?: Date;
}

export interface ResumenSeguimiento {
  horasPorRegistrar: number;
  horasRegistradas: number;
  promedioPorDia: number;
  colaboradoresActivos: number;
  proyectosActivos: number; // Aseguramos el nombre correcto
}
