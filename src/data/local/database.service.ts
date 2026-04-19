import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';

// Importaciones separadas, mucho más limpio
import { Colegio } from '../../core/models/colegio.model';
import { PlanOrientacion } from '../../core/models/plan-orientacion.model';
import { EstudianteLead } from '../../core/models/estudiante-lead.model';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService extends Dexie {
  colegios!: Table<Colegio, number>;
  planes!: Table<PlanOrientacion, number>;
  estudiantes!: Table<EstudianteLead, number>;

  constructor() {
    super('UAB_Marketing_DB');

    // Mantenemos la lógica de indexación
    this.version(1).stores({
      colegios: '++id, nombre, ciudad',
      planes: '++id, tituloPlan, colegioId',
      estudiantes: '++id, nombreCompleto, planId'
    });
  }

  async getPlanesPorColegio(colegioId: number): Promise<PlanOrientacion[]> {
    return await this.planes.where('colegioId').equals(colegioId).toArray();
  }

  async getEstudiantesPorPlan(planId: number): Promise<EstudianteLead[]> {
    return await this.estudiantes.where('planId').equals(planId).toArray();
  }
}
