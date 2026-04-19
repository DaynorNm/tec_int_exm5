import { Routes } from '@angular/router';
import { ColegioListComponent } from './features/colegios/colegio-list/colegio-list.component';
import { ColegioFormComponent } from './features/colegios/colegio-form/colegio-form.component';
import { PlanListComponent } from './features/planes/plan-list/plan-list.component';
import { PlanFormComponent } from './features/planes/plan-form/plan-form.component';
// Importamos los de estudiantes
import { EstudianteListComponent } from './features/estudiantes/estudiante-list/estudiante-list.component';
import { EstudianteFormComponent } from './features/estudiantes/estudiante-form/estudiante-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'colegios', pathMatch: 'full' },

  { path: 'colegios', component: ColegioListComponent },
  { path: 'colegios/nuevo', component: ColegioFormComponent },
  { path: 'colegios/editar/:id', component: ColegioFormComponent },

  { path: 'planes', component: PlanListComponent },
  { path: 'planes/nuevo', component: PlanFormComponent },
  { path: 'planes/editar/:id', component: PlanFormComponent },

  // Nuevas rutas para Estudiantes
  { path: 'estudiantes', component: EstudianteListComponent },
  { path: 'estudiantes/nuevo', component: EstudianteFormComponent },
  { path: 'estudiantes/editar/:id', component: EstudianteFormComponent },
];
