import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';
import { PlanOrientacion } from '../../../../core/models/plan-orientacion.model';

@Component({
  selector: 'app-estudiante-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './estudiante-form.component.html'
})
export class EstudianteFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private db = inject(DatabaseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  estudianteForm: FormGroup;
  estudianteId?: number;
  titulo = 'Registrar Nuevo Estudiante (Lead)';

  listaPlanes: PlanOrientacion[] = [];
  areasInteres = ['Tecnología', 'Salud', 'Negocios', 'Humanidades'];

  constructor() {
    this.estudianteForm = this.fb.group({
      nombreCompleto: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      interes: ['', Validators.required],
      planId: ['', Validators.required]
    });
  }

  async ngOnInit() {
    this.listaPlanes = await this.db.planes.toArray();
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.estudianteId = Number(idParam);
      this.titulo = 'Editar Estudiante';

      const estudiante = await this.db.estudiantes.get(this.estudianteId);
      if (estudiante) {
        this.estudianteForm.patchValue(estudiante);
      }
    }
  }

  async guardar() {
    if (this.estudianteForm.invalid) return;
    const datosFormulario = {
      ...this.estudianteForm.value,
      planId: Number(this.estudianteForm.value.planId)
    };

    if (this.estudianteId) {
      await this.db.estudiantes.update(this.estudianteId, datosFormulario);
    } else {
      await this.db.estudiantes.add(datosFormulario);
    }

    this.router.navigate(['/estudiantes']);
  }
}
