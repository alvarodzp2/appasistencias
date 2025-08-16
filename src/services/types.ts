export type Attendance = {
  fecha: string;        
  horaRegistro: string; 
  horaEntrada: string;  
  estado: "Puntual" | "Atraso";
  novedad: string;      
  usuario?: string;     
  userId?: string;      
};
