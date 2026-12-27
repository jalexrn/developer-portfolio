import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Paper, SimpleGrid, Stack, Text, Textarea, TextInput } from '@mantine/core'
import { Controller, useForm } from 'react-hook-form'
import { AppIcon } from '@/components'
import { type ContactFormValues, contactSchema } from '@/feature/contact/schema'
import { sendContactEmail } from '@/feature/contact/services'
import classes from './ContactForm.module.css'

export const ContactForm = () => {
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting, errors, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    mode: 'onSubmit',
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const onSubmit = async (data: ContactFormValues) => {
    try {
      await sendContactEmail(data)
      reset(undefined, { keepIsSubmitSuccessful: true })
    } catch {
      setError('root', {
        message: 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.',
      })
    }
  }

  return (
    <Paper h="100%" p={{ base: 'lg', md: 32 }}>
      <Stack component="form" gap="md" onSubmit={handleSubmit(onSubmit)}>
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <TextInput
                size="lg"
                label="Tu nombre"
                placeholder="¿Cómo te llamas?"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                classNames={{ input: classes.input }}
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <TextInput
                size="lg"
                label="Tu correo"
                placeholder="nombre@correo.com"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                classNames={{ input: classes.input }}
              />
            )}
          />
        </SimpleGrid>

        <Controller
          name="subject"
          control={control}
          render={({ field, fieldState }) => (
            <TextInput
              size="lg"
              label="Asunto"
              placeholder="¿De qué te gustaría hablar?"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              classNames={{ input: classes.input }}
            />
          )}
        />

        <Controller
          name="message"
          control={control}
          render={({ field, fieldState }) => (
            <Textarea
              size="lg"
              label="Mensaje"
              placeholder="Cuéntame un poco sobre tu idea..."
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              classNames={{ input: classes.input }}
            />
          )}
        />

        {errors.root && <Alert color="red">{errors.root.message}</Alert>}
        {isSubmitSuccessful && <Alert color="teal">¡Mensaje enviado! Te responderé pronto.</Alert>}

        <Button
          size="md"
          type="submit"
          fullWidth
          loading={isSubmitting}
          rightSection={<AppIcon name="fi-arrow-up-right" size={20} />}
        >
          Enviar mensaje
        </Button>

        <Text className={classes.formNote}>
          Completa el formulario para ponerte en contacto conmigo.
        </Text>
      </Stack>
    </Paper>
  )
}
