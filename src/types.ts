export type ViewState = 
  | 'login'
  | 'asesor'
  | 'sentencias'
  | 'juezas'
  | 'ajustes'
  | 'constitucion'
  | 'alertas';

export interface User {
  id: string;
  name: string;
  email?: string;
  role: 'abogado' | 'juez';
  specialty?: string;
  studies?: string;
  apprentices?: string;
}
