import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { ActividadesComponent } from './features/actividades-tmr/componentes/actividades/actividades.component';
import { SeguimientoComponent } from './features/actividades-tmr/componentes/seguimiento/seguimiento.component';
import { CargaActividadesComponent } from './features/importar-actividades/componentes/carga-actividades/carga-actividades.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'time-report/actividades',
        component: ActividadesComponent
      },
      {
        path: 'time-report/seguimiento',
        component: SeguimientoComponent
      },
      {
        path: 'time-report/carga',
        component: CargaActividadesComponent
      },
      {
        path: '',
        redirectTo: 'time-report/actividades',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'time-report/actividades'
  }
];
