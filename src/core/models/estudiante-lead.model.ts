export interface EstudianteLead {
  id?: number;
  nombreCompleto: string;
  email: string;
  interes: 'Tecnología' | 'Salud' | 'Negocios' | 'Humanidades';
  planId: number;
}
