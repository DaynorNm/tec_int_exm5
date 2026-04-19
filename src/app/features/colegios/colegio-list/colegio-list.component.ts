import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DatabaseService } from '../../../../data/local/database.service';
import { Colegio } from '../../../../core/models/colegio.model';

@Component({
  selector: 'app-colegio-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // Necesario para ngFor y routerLink
  templateUrl: './colegio-list.component.html'
})
export class ColegioListComponent implements OnInit {
  // Inyectamos el servicio de base de datos de manera moderna
  private db = inject(DatabaseService);

  // Aquí guardaremos los colegios que mostraremos en la tabla
  colegios: Colegio[] = [];

  // Se ejecuta al cargar la pantalla
  async ngOnInit() {
    await this.cargarColegios();
  }

  // Leer (Listar) registros de IndexedDB
  async cargarColegios() {
    this.colegios = await this.db.colegios.toArray();
  }

  // Eliminar registro
  async eliminar(id: number | undefined) {
    if (id && confirm('¿Estás seguro de eliminar este colegio?')) {
      await this.db.colegios.delete(id);
      await this.cargarColegios(); // Recargamos la tabla para ver el cambio
    }
  }
}
