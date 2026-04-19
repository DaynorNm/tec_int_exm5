import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';
import { PlanOrientacion } from '../../../../core/models/plan-orientacion.model';

@Component({
  selector: 'app-plan-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './plan-list.component.html'
})
export class PlanListComponent implements OnInit {
  private db = inject(DatabaseService);

  planesConColegio: any[] = [];

  async ngOnInit() {
    await this.cargarPlanes();
  }

  async cargarPlanes() {

    const planes = await this.db.planes.toArray();
    this.planesConColegio = await Promise.all(planes.map(async (plan) => {
      const colegio = await this.db.colegios.get(plan.colegioId);
      return {
        ...plan,
        nombreColegio: colegio ? colegio.nombre : 'Colegio no encontrado' 
      };
    }));
  }

  async eliminar(id: number | undefined) {
    if (id && confirm('¿Eliminar este plan de orientación?')) {
      await this.db.planes.delete(id);
      await this.cargarPlanes();
    }
  }
}
