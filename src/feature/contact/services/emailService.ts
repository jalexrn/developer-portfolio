import emailjs from '@emailjs/browser'
import type { ContactFormValues } from '@/feature/contact/schema'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const sendContactEmail = async (data: ContactFormValues): Promise<void> => {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error('EmailJS environment variables are not configured.')
  }

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      time: new Date().toLocaleString('es-PE'),
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  )
}
