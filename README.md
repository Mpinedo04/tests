# Obra Segura

Aplicación web interactiva para practicar el manual **Seguridad y salud en las
obras de construcción. Funciones de nivel básico (1.ª edición, 2023)**.

## Contenido

- 8 unidades didácticas.
- 5 tests diferentes por unidad.
- 15 preguntas por test.
- 600 preguntas de práctica generadas de forma determinista.
- Corrección inmediata y explicación de cada respuesta.
- Resultado final, revisión de fallos y progreso guardado en el navegador.
- Diseño adaptable a ordenador, tableta y móvil.

## Ejecutar en local

Requiere Node.js 22.13 o posterior.

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Comprobar la compilación

```bash
npm run build
```

## Estructura principal

- `app/QuizApp.tsx`: interfaz y lógica de los tests.
- `app/content.ts`: contenidos y generador de las 40 pruebas.
- `app/globals.css`: diseño visual adaptable.

El contenido tiene fines de práctica y no sustituye la formación preventiva
oficial ni la consulta de la normativa vigente.
