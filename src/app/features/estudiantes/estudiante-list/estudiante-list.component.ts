import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';

@Component({
  selector: 'app-estudiante-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './estudiante-list.component.html'
})
export class EstudianteListComponent implements OnInit {
  private db = inject(DatabaseService);

  estudiantesConPlan: any[] = [];

  async ngOnInit() {
    await this.cargarEstudiantes();
  }

  async cargarEstudiantes() {
    const estudiantes = await this.db.estudiantes.toArray();
    this.estudiantesConPlan = await Promise.all(estudiantes.map(async (est) => {
      const plan = await this.db.planes.get(est.planId);
      return {
        ...est,
        nombrePlan: plan ? plan.tituloPlan : 'Plan eliminado o no encontrado'
      };
    }));
  }

  async eliminar(id: number | undefined) {
    if (id && confirm('¿Estás seguro de eliminar a este estudiante?')) {
      await this.db.estudiantes.delete(id);
      await this.cargarEstudiantes();
    }
  }
}
