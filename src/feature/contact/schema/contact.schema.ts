import z from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(80, 'El nombre no puede superar los 80 caracteres'),
  email: z.email('Ingresa un correo válido'),
  subject: z.string().min(1, 'Ingrese el asunto'),
  message: z
    .string()
    .trim()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(2000, 'El mensaje es demasiado largo'),
})

export type ContactFormValues = z.infer<typeof contactSchema>
