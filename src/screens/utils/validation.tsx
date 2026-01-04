import { z } from 'zod';

// Validar formato RUT chileno
const validateRUT = (rut: string): boolean => {
  // Remover puntos y guión
  const cleanRUT = rut.replace(/\./g, '').replace(/-/g, '');
  
  if (cleanRUT.length < 2) return false;
  
  const body = cleanRUT.slice(0, -1);
  const dv = cleanRUT.slice(-1).toLowerCase();
  
  let sum = 0;
  let multiplier = 2;
  
  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }
  
  const expectedDV = 11 - (sum % 11);
  const calculatedDV = expectedDV === 11 ? '0' : expectedDV === 10 ? 'k' : expectedDV.toString();
  
  return dv === calculatedDV;
};

export const profileSchema = z.object({
  full_name: z.string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  
  rut: z.string()
    .min(8, 'RUT inválido')
    .max(12, 'RUT inválido')
    .refine(validateRUT, { message: 'RUT inválido' }),
  
  address: z.string()
    .min(5, 'La dirección debe tener al menos 5 caracteres')
    .max(200, 'La dirección es demasiado larga'),
  
  phone: z.string()
    .regex(/^(\+?56)?[9]\d{8}$/, 'Formato de teléfono inválido. Ejemplo: +56912345678 o 912345678')
});

export type ProfileFormData = z.infer<typeof profileSchema>;
