# Evaluación de Playwright MCP para MiniModa

Fecha: 2026-12-02. Evaluación documental; sin instalar ni iniciar el servidor.

## Recomendación

**No instalar por ahora.** El runner existente cubre la regresión del checkout. MCP podría ayudar a explorar fallos, pero antes de un piloto necesitamos comprobar el artefacto publicado y el aislamiento efectivo de proceso, navegador y red. El origen oficial aporta trazabilidad; no garantiza un entorno seguro. El propio proyecto advierte que MCP no es una barrera de seguridad. [Repositorio y seguridad](https://github.com/microsoft/playwright-mcp#security).

## Autor, versión y alcance comprobados

| Punto | Evidencia y límite |
| --- | --- |
| Autor declarado | `Microsoft Corporation`, paquete `@playwright/mcp`, licencia Apache-2.0 y repositorio `microsoft/playwright-mcp` en el [manifiesto oficial](https://github.com/microsoft/playwright-mcp/blob/main/package.json). |
| Versión observada | `0.0.86` en el manifiesto y [release v0.0.86](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.86), marcada Latest al consultar. La release enlaza el commit `2337aff`. |
| Dependencias | El manifiesto de `main` declara Node >=20 y `playwright`/`playwright-core` `1.66.0-alpha-2026-11-18`. `main` puede diferir de la release. [Manifiesto](https://github.com/microsoft/playwright-mcp/blob/main/package.json). |
| Artefacto que se instalaría | **A VERIFICAR:** publicador, integridad/procedencia del paquete npm, correspondencia con el tag y valor de `latest` al instalar. No se descargó el paquete. |
| Implementación | La entrada delega en `playwright-core`; revisar solo este repositorio no audita todo el código ejecutado. **A VERIFICAR:** alcance de la dependencia exacta y herramientas expuestas por la versión elegida. [Entrada](https://github.com/microsoft/playwright-mcp/blob/main/index.js). |

## Qué hace y qué conserva el runner

MCP conecta un agente con un navegador: ofrece snapshots de accesibilidad, navegación, formularios, clics, consola y red. Incluye evaluación JavaScript y `browser_run_code_unsafe`, equivalente a ejecución arbitraria en el proceso servidor. [Herramientas oficiales](https://github.com/microsoft/playwright-mcp#tools).

Playwright Test continúa ejecutando archivos de tests, aserciones, fixtures, aislamiento por prueba, proyectos, paralelismo, reintentos, reportes y resultados para CI. Explorar una compra con un agente no acredita regresión ni cobertura. El comando de la suite sigue siendo `npx playwright test`. [CLI del runner](https://playwright.dev/docs/test-cli), [configuración](https://playwright.dev/docs/test-configuration), [fixtures](https://playwright.dev/docs/test-fixtures).

Evidencia local: `tests/pago.spec.ts` contempla compra confirmada con orden dinámica y rechazo de CVV corto; `playwright.config.ts` define Chromium, Firefox, WebKit, reporte HTML y reintentos en CI. Abrir un navegador por MCP no ejecuta automáticamente esa matriz ni hereda sus criterios de aceptación.

## Tres beneficios potenciales para el checkout

1. **Explorar validaciones:** recorrer idioma, país y CVV para identificar variantes que después se conviertan en tests revisados.
2. **Diagnosticar la hidratación:** investigar la espera funcional ES/EN que ya aparece en el helper del checkout.
3. **Preparar reproducciones:** relacionar acciones, mensajes y solicitudes al investigar una confirmación o un rechazo inesperado.

Son aplicaciones propuestas de las capacidades documentadas, no resultados medidos en MiniModa. [Capacidades](https://github.com/microsoft/playwright-mcp#tools).

## Tres riesgos para el checkout

1. **Acciones o ejecución fuera de intención:** un clic puede enviar una compra; contenido de página malicioso podría inducir al agente a usar herramientas peligrosas. Propuesta: solo demo y datos ficticios; rechazar instrucciones provenientes de páginas y excluir ejecución arbitraria del piloto. [Herramientas](https://github.com/microsoft/playwright-mcp#tools).
2. **Exposición de sesión o datos:** la extensión puede leer cookies del navegador, incluso con restricciones sobre cambios globales. Propuesta: navegador aislado, sin cuentas personales; no capturar cuerpos, cabeceras ni artefactos con información sensible. [Release y alcance de la extensión](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.86).
3. **Falsa confianza y cambios de versión:** una exploración exitosa puede omitir el caso negativo o alguno de los tres motores; `latest` tampoco fija una revisión. Propuesta: fijar versión verificada y conservar los tests y sus aserciones como evidencia de regresión. [CLI](https://playwright.dev/docs/test-cli), [manifiesto](https://github.com/microsoft/playwright-mcp/blob/main/package.json).

## Permisos, sesión y red

| Área | Hecho documentado | Criterio propuesto para un futuro piloto |
| --- | --- | --- |
| Archivos | La restricción a workspace es una ayuda, no una frontera segura. | Mantener permisos actuales; sin acceso irrestricto. Comprobar contención del proceso a nivel sistema. |
| Sesión | Perfil persistente por defecto; `--isolated` usa memoria. | Sesión limpia, sin importar storage, extensión ni CDP. Aislar perfil no aísla el proceso. |
| Permisos web | `--grant-permissions` concede permisos al contexto. | No conceder ubicación, cámara ni portapapeles: no hay necesidad demostrada. |
| Red saliente | Todos los orígenes permitidos por defecto; filtros no cubren redirecciones ni son barrera segura. | Solo origen de demo y dependencias justificadas; verificar contención externa antes del piloto. |
| Transporte | `host` predeterminado localhost; `allowedHosts` protege contra DNS rebinding, no filtra destinos web. | Preferir stdio local; no publicar puerto ni escuchar en `0.0.0.0`. |
| Scripts y datos | Admite scripts de inicio, guardado de sesión y redacción de secretos; esta última no es seguridad. WebMCP de páginas está habilitado por defecto. | Sin scripts de inicio, sin sesiones guardadas ni secretos; deshabilitar WebMCP para reducir alcance. |

Fuentes de la tabla: [opciones y perfiles](https://github.com/microsoft/playwright-mcp#configuration), [tipos de configuración y advertencias](https://github.com/microsoft/playwright-mcp/blob/main/config.d.ts).

**A VERIFICAR:** dominios secundarios y redirecciones reales de `https://minimoda-navy.vercel.app/checkout`, acceso a red local, permisos efectivos heredados por el proceso, disponibilidad del navegador y Node, y controles del cliente para excluir herramientas peligrosas. No se inspeccionó la configuración privada de Codex ni se presupone que su sandbox contenga automáticamente al servidor.

## Comandos evaluados, no ejecutados

| Comando | Efecto que habría que autorizar |
| --- | --- |
| `npx @playwright/mcp@latest` | Ejemplo oficial: resuelve paquete y arranca servidor; puede descargarlo a la caché npm. No es una consulta inocua. |
| `codex mcp add playwright npx "@playwright/mcp@latest"` | Ejemplo oficial que registra el servidor en Codex; queda fuera de esta evaluación. |
| `npx @playwright/mcp@0.0.86 --isolated --no-webmcp --allowed-origins https://minimoda-navy.vercel.app` | Borrador para discutir un piloto; fija versión y reduce alcance, pero no garantiza contención. No es autorización de ejecución. |
| `npx @playwright/mcp@0.0.86 install-browser chrome` | Instala navegador; implica descarga y escritura adicionales. Solo si se verifica su necesidad y se autoriza. |
| `npx playwright test` | Ejecuta la suite existente; no instala ni registra MCP. No se corrió porque este cambio es exclusivamente documental. |

El binario `playwright-mcp` apunta a `cli.js`; este procesa `install-browser` y delega el arranque en `playwright-core`. [CLI del servidor](https://github.com/microsoft/playwright-mcp/blob/main/cli.js), [ejemplos oficiales](https://github.com/microsoft/playwright-mcp#codex), [instalación de navegador en la release](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.86). npm documenta que `npx` puede instalar paquetes ausentes en su caché. [Documentación de npx](https://docs.npmjs.com/cli/v11/commands/npx/).

## Verificación realizada

Se consultaron fuentes oficiales por web y se leyeron `AGENTS.md`, `package.json`, `playwright.config.ts` y los dos archivos de tests. El documento de destino estaba vacío. Se escribió únicamente esta evaluación.

No se instalaron paquetes, iniciaron servidores o navegadores, modificaron tests, configuración MCP ni permisos de Codex. No se ejecutaron tests ni compras. **A VERIFICAR:** comportamiento real, rendimiento y compatibilidad del servidor con este entorno; la evaluación es documental y no una auditoría de seguridad completa.
