import { z } from 'zod';

export const ProductoSchema = z.object({
  nombre: z.string().min(3, { message: "el nombre debe tener al menos 3 caracteres" }),
  modelo: z.string().optional(),
  categoria: z.string().min(1, { message: "la categoría es requerida" }),
  
  // 'preprocess' intenta convertir el texto del input a un número antes de validar
  precio: z.preprocess(
    (val) => parseFloat(String(val)),
    z.number().positive({ message: "el precio debe ser un número positivo" })
  ),
  
  descripcion: z.string().optional(),
});
