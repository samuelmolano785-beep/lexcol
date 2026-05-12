export type ViewState = 
  | 'login'
  | 'asesor'
  | 'detector'
  | 'abogados_list'
  | 'sentencias'
  | 'juezas'
  | 'ajustes'
  | 'constitucion'
  | 'alertas'
  | 'derechos';

export interface User {
  id: string;
  name: string;
  email?: string;
  role: 'abogado' | 'juez' | 'ciudadano';
  specialty?: string;
  studies?: string;
  apprentices?: string;
}

