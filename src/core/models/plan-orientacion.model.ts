export interface PlanOrientacion {
  id?: number;
  tituloPlan: string;
  fecha: string;
  colegioId: number; // Relación 1:N con Colegio
}
