import { Button, Paper, SimpleGrid, Stack, Text, Textarea, TextInput } from '@mantine/core'
import { AppIcon } from '@/components'
import classes from './ContactForm.module.css'

export const ContactForm = () => {
  return (
    <Paper h="100%" p={{ base: 'lg', md: 32 }}>
      <Stack component="form" gap="md">
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          <TextInput
            size="lg"
            label="Tu nombre"
            name="name"
            placeholder="¿Cómo te llamas?"
            autoComplete="name"
            required
            classNames={{ input: classes.input }}
          />

          <TextInput
            size="lg"
            label="Tu correo"
            name="email"
            type="email"
            placeholder="nombre@correo.com"
            autoComplete="email"
            required
            classNames={{ input: classes.input }}
          />
        </SimpleGrid>

        <TextInput
          size="lg"
          label="Asunto"
          name="subject"
          placeholder="¿De qué te gustaría hablar?"
          required
          classNames={{ input: classes.input }}
        />

        <Textarea
          size="lg"
          label="Mensaje"
          name="message"
          placeholder="Cuéntame un poco sobre tu idea..."
          minRows={3}
          required
          classNames={{ input: classes.input }}
        />

        <Button
          size="md"
          type="submit"
          fullWidth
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
