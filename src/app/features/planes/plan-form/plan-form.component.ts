import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';
import { Colegio } from '../../../../core/models/colegio.model';

@Component({
  selector: 'app-plan-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './plan-form.component.html'
})
export class PlanFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private db = inject(DatabaseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  planForm: FormGroup;
  planId?: number;
  titulo = 'Registrar Nuevo Plan de Orientación';

  listaColegios: Colegio[] = [];

  constructor() {
    this.planForm = this.fb.group({
      tituloPlan: ['', Validators.required],
      fecha: ['', Validators.required],
      colegioId: ['', Validators.required]
    });
  }

  async ngOnInit() {
    this.listaColegios = await this.db.colegios.toArray();
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.planId = Number(idParam);
      this.titulo = 'Editar Plan de Orientación';

      const plan = await this.db.planes.get(this.planId);
      if (plan) {
        this.planForm.patchValue(plan);
      }
    }
  }

  async guardar() {
    if (this.planForm.invalid) return;
    const datosFormulario = {
      ...this.planForm.value,
      colegioId: Number(this.planForm.value.colegioId)
    };

    if (this.planId) {
      await this.db.planes.update(this.planId, datosFormulario);
    } else {
      await this.db.planes.add(datosFormulario);
    }

    this.router.navigate(['/planes']);
  }
}
