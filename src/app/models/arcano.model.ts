export type Estado = 'inicio' | 'cargando' | 'resultado' | 'detalle';

export interface Predicciones {
  amor: string;
  trabajo: string;
  bienestar: string;
}

export interface Consejo {
  titulo: string;
  texto: string;
}

export interface Arcano {
  numero: number;            
  nombre: string;
  imagen: string;           
  subtitulo: string;         
  palabrasClave: string[];
  significado: string;       
  luz: string;               
  sombra: string;            
  mensajeCentral: string;    
  lecturaDetallada: string;  
  elemento: string;
  regencia: string;          
  claveAnio: string;
  predicciones: Predicciones;
  consejo: Consejo;
}

export interface FechaNacimientoInput {
  dia: number;
  mes: number;
}

export interface LecturaArcano {
  arcano: Arcano;
  fechaFormateada: string;
}

