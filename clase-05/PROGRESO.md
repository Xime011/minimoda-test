# Práctica 5 – Seguimiento

## Checklist de entrega

**Alumna:** Jimena Quintana  
**Aplicación:** MiniModa  
**Período de exploración:** 15 al 18 de diciembre de 2026.

## Antes de empezar

- [ ] **A.1** Cuenta Qase Free (sin tarjeta) y proyecto MiniModa propio.
  - Evidencia: proyecto MiniModa (MM) creado en Qase.
  - Pendiente confirmar la condición del plan Free sin tarjeta.

- [x] **A.2** Cuenta de GitHub para abrir issues.
  - Evidencia: issue #33 publicado en el repositorio indicado.

- [x] **A.3** Kit, aplicación y chat o CLI disponibles.
  - Evidencia: kit de bienvenida, aplicación MiniModa y ChatGPT utilizados durante la práctica.

## Etapa 1 · Preparar

- [x] **1.1** Kit descargado y descomprimido: `00-empeza-por-aca.pdf`, `README.md`, `manual-de-uso.pdf`, `chat-lucas-dev.png`, `criterios-aceptacion-sprint-14.pdf` y `CHANGELOG.md`.
  - Evidencia: fuentes documentales identificadas en el mapa de afirmaciones.

- [x] **1.2** Lectura de los archivos del kit, comenzando por `00-empeza-por-aca.pdf`, e identificación de la procedencia de las afirmaciones.

- [x] **1.3** `clase-05/mapa-afirmaciones.md` con afirmación, fuente, fecha y comparación con la aplicación.
  - Evidencia: [Mapa de afirmaciones](mapa-afirmaciones.md).

- [x] **1.4** Conservación de las afirmaciones contradictorias sin determinar anticipadamente cuál es correcta.
  - Evidencia: apartado 9 del mapa de afirmaciones.

## Etapa 2 · Explorar

- [x] **2.1** Acceso a la aplicación https://minimoda-navy.vercel.app.

- [x] **2.2** Utilización del kit y la URL con el prompt de comparación, obteniendo una tabla con afirmación, fuente, comportamiento de la app, evidencia e hipótesis, y utilizando `A VERIFICAR` cuando corresponde.
  - Evidencia: [Tabla info-vs-app](tabla-info-vs-app.md).

- [x] **2.3** Recorrido exploratorio de tienda, ficha de producto, carrito, checkout, registro, créditos, legales y ayuda, con comprobaciones manuales de los hallazgos.
  - Evidencia: [Carpeta de evidencias](evidencias/).

## Etapa 3 · Registrar

- [x] **3.1** Suite «Onboarding · Exploratorio MiniModa» creada en el proyecto propio de Qase.

- [x] **3.2** Tres casos de prueba cargados en Qase, con título, descripción, precondiciones, pasos, datos de prueba, resultados esperados, referencias documentales, tipo y prioridad:
  - MM-1: envío gratuito en Argentina.
  - MM-2: persistencia del carrito al recargar.
  - MM-3: visualización de productos sin stock.

- [x] **3.3** Revisión de los casos contra el comportamiento observado de la aplicación antes de su ejecución.

- [x] **3.4** Run «Exploratorio MiniModa» creado y finalizado, con los tres casos ejecutados y resultados registrados.
  - [Resultado general del run](evidencias/qase-run-resultados.webp).
  - [Ejecución MM-1](evidencias/qase-MM-1-ejecucion.webp).
  - [Ejecución MM-2](evidencias/qase-MM-2-ejecucion.webp).
  - [Ejecución MM-3](evidencias/qase-MM-3-ejecucion.webp).

## Etapa 4 · Entregar

- [x] **4.1** Comunicación de las discrepancias que requieren una decisión del equipo mediante issues en `Simonethg/minimoda-test`, sin fork ni pull request.
  - Evidencia: [Issue #33](https://github.com/Simonethg/minimoda-test/issues/33).

- [x] **4.2** Hallazgos documentados con título, fuente del kit, pasos de reproducción, datos sintéticos cuando corresponde, resultado esperado, resultado actual, evidencia, hipótesis y pregunta para el equipo.
  - Se utilizó un único issue consolidado con siete hallazgos documentados individualmente.

- [x] **4.3** Elaboración de `clase-05/tabla-info-vs-app.md` con afirmaciones, fuentes, comportamiento observado, evidencias e hipótesis.
  - Evidencia: [Tabla de comparación](tabla-info-vs-app.md).

- [x] **4.4** Elaboración de `clase-05/preguntas-abiertas.md` con las incertidumbres y condiciones pendientes de validación.
  - Evidencia: [Preguntas abiertas](preguntas-abiertas.md).

## Listo cuando

- [x] **F.1** Existe el mapa de afirmaciones con sus fuentes y comparaciones.
- [x] **F.2** Existen tres casos de prueba en la suite de Qase, con un run finalizado y evidencia.
- [x] **F.3** Se comunicaron las discrepancias que requieren una decisión del equipo en el repositorio indicado, sin fork ni PR.
- [x] **F.4** Existen la tabla info-vs-app y las preguntas abiertas.
- [x] **F.5** No se presentan como defectos confirmados comportamientos no observados ni métricas que no hayan sido medidas.

## Conclusión

Se completaron las actividades de preparación, exploración,
registro de casos de prueba y comunicación de discrepancias.

Los hallazgos se fundamentaron en las fuentes documentales
y en el comportamiento observado de MiniModa, manteniendo
abiertas las hipótesis que requieren una decisión del equipo.

La IA se utilizó como herramienta de apoyo para el análisis,
el diseño de pruebas y la organización de la documentación.