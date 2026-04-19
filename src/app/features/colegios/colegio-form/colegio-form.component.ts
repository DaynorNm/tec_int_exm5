import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';

@Component({
  selector: 'app-colegio-form',
  standalone: true,
  // IMPORTANTE: Importamos ReactiveFormsModule para usar formularios
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './colegio-form.component.html'
})
export class ColegioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private db = inject(DatabaseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute); // Para saber si estamos editando

  colegioForm: FormGroup;
  colegioId?: number; // Guardará el ID si estamos en modo edición
  titulo = 'Registrar Nuevo Colegio';

  constructor() {
    // Definimos las reglas de validación
    this.colegioForm = this.fb.group({
      nombre: ['', Validators.required],
      ciudad: ['', Validators.required],
      contactoDirector: ['', Validators.required]
    });
  }

  async ngOnInit() {
    // Revisamos la URL para ver si trae un ID (ej: /colegios/editar/1)
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.colegioId = Number(idParam);
      this.titulo = 'Editar Colegio';

      // Buscamos el colegio en IndexedDB
      const colegio = await this.db.colegios.get(this.colegioId);
      if (colegio) {
        // Llenamos el formulario con los datos encontrados
        this.colegioForm.patchValue(colegio);
      }
    }
  }

  async guardar() {
    // Si el formulario es inválido, no hacemos nada
    if (this.colegioForm.invalid) return;

    const datosFormulario = this.colegioForm.value;

    if (this.colegioId) {
      // Modo Edición: Actualizamos
      await this.db.colegios.update(this.colegioId, datosFormulario);
    } else {
      // Modo Creación: Guardamos uno nuevo
      await this.db.colegios.add(datosFormulario);
    }

    // Volvemos a la tabla
    this.router.navigate(['/colegios']);
  }
}
