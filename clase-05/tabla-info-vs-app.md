# Tabla de comparación: información vs. aplicación — MiniModa

## Objetivo

Contrastar las afirmaciones del kit de bienvenida con el comportamiento observado durante el testing exploratorio, identificando coincidencias, discrepancias documentales y condiciones pendientes de validación.

- Aplicación: https://minimoda-navy.vercel.app
- Fecha de finalización de la exploración: 18/12/2026.
- Metodología: exploración asistida por IA y comprobaciones manuales.
- Entorno: tienda de demostración MiniModa.

## 1. Tienda y stock

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| El catálogo permite filtrar por edad, color y precio, buscar por nombre y ordenar los productos. | README.md; manual-de-uso.pdf, sección 1; CHANGELOG.md, v0.9.0. | El filtro Bebé (0-2) devuelve 3 productos; Rojo devuelve 1; Bebé combinado con un precio máximo de $10.000 devuelve 2; la búsqueda «Body» devuelve 1 producto. Los 12 productos se ordenan correctamente por precio ascendente. | Comprobaciones manuales de filtros, búsqueda y ordenamiento. | Coincide con la documentación en las condiciones evaluadas. |
| Los productos sin stock no aparecen en el catálogo ni se pueden abrir. | manual-de-uso.pdf, sección 1. | El Enterito de Algodón Nubes aparece en el catálogo y permite acceder a su ficha. | [Catálogo](evidencias/stock-catalogo.png). Acceso a ficha comprobado manualmente. Qase MM-3. | Posible documentación desactualizada. Se requiere confirmar la regla vigente. |
| Los productos sin stock se muestran con el botón deshabilitado. | chat-lucas-dev.png, 12 de octubre. | El Enterito de Algodón Nubes presenta la indicación «Sin stock» y el botón de compra deshabilitado. | [Producto sin stock](evidencias/stock-catalogo.png). | Coincide con lo informado por Lucas. |
| Está pendiente determinar si el descuento del 20 % aplica a todo el catálogo o solo a destacados. | manual-de-uso.pdf, sección 1. | De los 12 productos observados, los 5 destacados presentan la etiqueta del 20 % de descuento. Los otros 7 no la muestran. | Observación manual del catálogo completo. | Confirmar con Producto si esta es la regla comercial vigente. |

## 2. Carrito

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| Se pueden agregar productos al carrito desde su ficha. | manual-de-uso.pdf, sección 2. | Se comprobó la incorporación de una unidad del Body Manga Larga Estrellitas al carrito por $8.500. | Comprobación manual desde la ficha. [Carrito con producto](evidencias/carrito-antes-recarga.png). | Coincide con lo documentado. |
| El carrito se guarda en el navegador. | README.md. | El contenido permanece durante la navegación interna, pero se pierde al recargar la página. | Qase MM-2. [Antes de recargar](evidencias/carrito-antes-recarga.png) y [después de recargar](evidencias/carrito-despues-recarga.png). | El README no especifica el alcance de la persistencia. Se requiere aclarar el comportamiento esperado. |
| Las prendas permanecen en el carrito al recargar la página. | manual-de-uso.pdf, sección 2. | Una unidad del Body Manga Larga Estrellitas, de $8.500, desaparece al recargar la página. El total pasa a $0. | Qase MM-2. [Antes](evidencias/carrito-antes-recarga.png) y [después](evidencias/carrito-despues-recarga.png). | Posible deuda técnica o documentación desactualizada. |
| El carrito utiliza memoria del cliente, no localStorage, y puede perderse al recargar. | chat-lucas-dev.png, 12 de octubre. | Se confirma la pérdida de productos al recargar. | [Carrito vacío](evidencias/carrito-despues-recarga.png). | Coincide con el comportamiento descrito por Lucas. El mecanismo técnico de almacenamiento no fue inspeccionado. |

## 3. Checkout y medios de pago

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| Los pagos son simulados y no existe un backend de pagos real. | README.md; manual-de-uso.pdf, introducción. | La aplicación identifica el uso de tarjetas de prueba y genera confirmaciones simuladas en la Bandeja. | Observación del checkout, confirmación de la orden MM-138277 y aviso asociado. | Coincide con la naturaleza simulada de la aplicación. La arquitectura interna no puede determinarse mediante la interfaz. |
| El checkout solicita nombre, dirección, email, país y datos de tarjeta. | manual-de-uso.pdf, sección 3. | Los campos indicados están presentes en el formulario. | [Checkout](evidencias/checkout-sin-cupon.png). | Coincide con la documentación. |
| El email se valida por formato. | manual-de-uso.pdf, sección 3; criterios-aceptacion-sprint-14.pdf, HIST-18. | Se confirmó una compra simulada utilizando ana@example.com. | Orden MM-138277 y aviso de confirmación dirigido a esa dirección. | Se acepta el formato utilizado. No se probaron formatos inválidos. |
| El vencimiento utiliza el formato MM/AA y el CVV admite 3 o 4 dígitos. | manual-de-uso.pdf, sección 3. | La interfaz muestra ambos formatos y permitió confirmar una compra con vencimiento 02/02 y CVV de 3 dígitos. | Formulario y confirmación de la orden MM-138277. | Coincide con los formatos informados para los datos utilizados. Las restantes reglas de validación no fueron comprobadas. |
| No se puede confirmar una compra con el carrito vacío. | manual-de-uso.pdf, sección 3; criterios-aceptacion-sprint-14.pdf, HIST-18; CHANGELOG.md, v0.9.1. | El botón «Finalizar compra» del carrito vacío presenta una apariencia deshabilitada. Sin embargo, al acceder directamente a /checkout con el carrito vacío, completar el formulario con datos sintéticos y confirmar, se generó la orden MM-138277 con subtotal de prendas de $0 y envío de $3.500. También se generó el aviso de confirmación. | [Carrito vacío](evidencias/carrito-despues-recarga.png). [Confirmación de compra MM-138277](evidencias/checkout-compra-carrito-vacio.png) y [aviso en la Bandeja](evidencias/bandeja-compra-carrito-vacio.png). | Posible fallo en la restricción de compra sin productos. Las tres fuentes coinciden en el criterio esperado. Requiere una decisión del equipo. |

## 4. Cupones

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| Existe un cupón comercial o de bienvenida aplicable en el checkout. | README.md; criterios-aceptacion-sprint-14.pdf, HIST-18. | No se visualiza un campo para ingresar cupones en el checkout. | [Formulario completo](evidencias/checkout-sin-cupon.png). | Posible discrepancia de implementación o documentación desactualizada. |
| El cupón MINIMODA10 aplica un descuento del 10 % sobre el subtotal de prendas. | manual-de-uso.pdf, sección 3; CHANGELOG.md, v0.9.1; chat-lucas-dev.png, 12 de octubre. | No se identifica un campo que permita ingresar el código. No fue posible comprobar su aplicación ni el cálculo del descuento. | [Checkout sin campo de cupón](evidencias/checkout-sin-cupon.png). | No se puede determinar si la funcionalidad está ausente o si cambió el flujo de aplicación del cupón. |

## 5. Envíos

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| El checkout permite envíos a cualquier país. | README.md. | El checkout presenta un selector de países. | [Checkout](evidencias/checkout-sin-cupon.png). | La cobertura completa de países no fue comprobada. |
| El envío en Argentina es gratuito a partir de $50.000. | manual-de-uso.pdf, sección 3; criterios-aceptacion-sprint-14.pdf, HIST-18. | Con un subtotal de $85.000 se aplica un costo de envío de $3.500. | [Resumen del checkout](evidencias/envio-gratis-85000.png). | El umbral documentado puede estar desactualizado. El costo observado no coincide con la afirmación. |
| El umbral de envío gratuito en Argentina aumentó a $80.000. | CHANGELOG.md, v0.9.0; chat-lucas-dev.png, 12 de octubre. | Aunque el banner anuncia envío gratuito desde $80.000, el checkout calcula $3.500 de envío para un subtotal de $85.000. El total estimado es $88.500. | Qase MM-1. [Envío con subtotal de $85.000](evidencias/envio-gratis-85000.png). | Posible discrepancia en la lógica de envío o en la información comercial publicada. |
| El costo de envío varía según el país. | manual-de-uso.pdf, sección 3. | Durante la exploración asistida por IA se observaron costos de $3.500 para Argentina y $9.000 para Brasil. | Recorrido asistido: agregar una unidad del Body Manga Larga Estrellitas y cambiar el país en el checkout. Sin captura específica de Brasil. | Coincide la variación del costo. Los importes oficiales requieren confirmación. |
| La tabla de costos de envío por país no fue publicada. | chat-lucas-dev.png, 12 de octubre. | No se dispone de una referencia completa para validar los importes de envío. | Fuente documental y consulta de la página Envíos durante la exploración asistida. | Se requiere solicitar al equipo la tabla oficial de costos. |

## 6. Registro y login

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| La contraseña debe tener un mínimo de 6 caracteres. | criterios-aceptacion-sprint-14.pdf, HIST-12. | La interfaz indica un mínimo de 8 caracteres. | [Formulario de registro](evidencias/registro-validaciones.png). | Criterio anterior sustituido expresamente por el manual. |
| La contraseña debe tener un mínimo de 8 caracteres. | manual-de-uso.pdf, sección 4. | El formulario indica un mínimo de 8 caracteres y permitió completar el registro utilizando una contraseña de 9 caracteres. | [Formulario de registro](evidencias/registro-validaciones.png) y registro exitoso de Ana Prueba. | Coincide con la regla informada para el valor utilizado. No se comprobó el límite inferior. |
| La edad mínima para registrarse es de 18 años. | criterios-aceptacion-sprint-14.pdf, HIST-12. | La interfaz indica un rango de edad de 13 a 120 años. Se completó exitosamente el registro de Ana Prueba con una edad de 15 años. | [Formulario de registro](evidencias/registro-validaciones.png). [Registro exitoso](evidencias/registro-exitoso-edad15.png). Aviso de bienvenida dirigido a ana@example.com. | Posible criterio de aceptación desactualizado o discrepancia en la regla de negocio. |
| La edad debe ser un número entero y el rango exacto se indica en el formulario. | manual-de-uso.pdf, sección 4. | El formulario indica un número entero entre 13 y 120 y acepta el valor 15. | [Formulario de registro](evidencias/registro-validaciones.png) y comprobación manual. | Coincide para el valor evaluado. No se comprobaron ambos límites del rango. |
| El país y la aceptación de términos son obligatorios. | criterios-aceptacion-sprint-14.pdf, HIST-12. | Al intentar crear una cuenta con el formulario vacío, aparecen los mensajes «Seleccioná un país» y «Debés aceptar los términos». | Comprobación manual del formulario vacío. | Coincide con las condiciones de obligatoriedad documentadas. |
| El registro incluye validaciones de nombre, email, contraseña, edad, país y términos. | CHANGELOG.md, v0.8.0. | Al enviar el formulario vacío, aparece el mensaje «Revisá los campos marcados» y mensajes específicos de obligatoriedad para los campos y controles del registro. | Comprobación manual del formulario vacío. | Se confirma la validación de obligatoriedad. No se evaluaron exhaustivamente todos los formatos y límites. |
| El registro solicita nombre, email, contraseña, confirmación, edad, país y aceptación de términos. | manual-de-uso.pdf, sección 4. | Todos los campos están presentes y fueron completados durante un registro exitoso con datos sintéticos. | [Formulario de registro](evidencias/registro-validaciones.png). Registro de Ana Prueba. | Coincide con la documentación. |
| El login es simulado y no existen cuentas reales. | README.md; manual-de-uso.pdf, sección 4. | La sección Ingresar presenta campos de email y contraseña e informa expresamente que el ingreso es simulado y que no existen cuentas reales. | Observación manual de la sección Registro. | Coincide con la información documentada. No se ejecutó el flujo de login. |

## 7. Créditos y cuotas

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| La sección Créditos ofrece financiación en cuotas sin interés. | README.md; manual-de-uso.pdf, sección 5; criterios-aceptacion-sprint-14.pdf, HIST-21. | La sección Créditos informa que la financiación tiene un 10 % de interés. | [Créditos MiniModa](evidencias/creditos-interes.png). | Posible cambio de condiciones comerciales no documentado o discrepancia en la información de la aplicación. |
| Los productos ofrecen 3 cuotas sin interés. | manual-de-uso.pdf, sección 5. | Se visualiza la indicación de 3 cuotas sin interés en los productos. | [Catálogo](evidencias/stock-catalogo.png). | Coincide con la información comercial de los productos. No se comprobó el pago efectivo en cuotas. |
| Se incorporó la sección Créditos. | CHANGELOG.md, v0.9.0. | La sección está disponible y presenta un formulario para solicitar crédito. | [Créditos MiniModa](evidencias/creditos-interes.png). | Coincide con la documentación respecto de la existencia de la sección. No se solicitó un crédito. |

## 8. Ayuda, avisos y devoluciones

| Afirmación | Fuente del kit | Qué hace la app | Evidencia | Hipótesis |
|---|---|---|---|---|
| La página de ayuda está disponible en /ayuda. | README.md; manual-de-uso.pdf, sección 6; CHANGELOG.md, v0.8.0. | La URL /ayuda muestra una página de error 404. | [Ayuda no disponible](evidencias/ayuda-error-404.png). | Posible documentación desactualizada respecto de una funcionalidad pendiente. |
| La página de ayuda no está terminada y se encuentra en el backlog. | chat-lucas-dev.png, 13 de octubre. | La URL muestra una página de error 404. | [Ayuda no disponible](evidencias/ayuda-error-404.png). | Coincide con el comportamiento informado por Lucas. |
| El pie del sitio permite acceder a /ayuda. | manual-de-uso.pdf, sección 6; chat-lucas-dev.png, 13 de octubre. | Existe una sección denominada Ayuda en el pie de página, pero no se observa un enlace directo a /ayuda. | [Pie de página](evidencias/ayuda-error-404.png). | Posible cambio en la navegación o documentación desactualizada. |
| El plazo de cambios y devoluciones es de 30 días. | manual-de-uso.pdf, sección 6. | La página de Cambios y devoluciones informa un plazo de 30 días y establece que las prendas deben estar sin uso y con la etiqueta puesta. | Consulta manual de /legal/cambios. | Coincide con la política publicada. |
| El correo hola@minimoda.test es ficticio y los avisos se muestran en la Bandeja. | manual-de-uso.pdf, sección 6. | La página de Cambios y devoluciones aclara que el correo no existe. La Bandeja informa que no se envían emails reales y muestra los avisos generados durante las pruebas. | Consulta manual de /legal/cambios y /bandeja. Aviso de bienvenida y confirmación de compra. | Coincide con la información documentada para los avisos comprobados. |
| Existe una Bandeja de mails de práctica. | README.md; CHANGELOG.md, v0.8.0. | La Bandeja está disponible. Se comprobó la generación del aviso de bienvenida para ana@example.com y la confirmación de la orden MM-138277. | [Avisos en la Bandeja](evidencias/bandeja-compra-carrito-vacio.png). | Coincide con el comportamiento documentado en los escenarios evaluados. |

## 9. Resultados registrados en Qase

- Proyecto: MiniModa.
- Suite: Onboarding · Exploratorio MiniModa.
- Test Run: Exploratorio MiniModa.
- Fecha de ejecución: 17/12/2026.

| Caso | Hallazgo | Resultado |
|---|---|---|
| MM-1 | H-01 · Envío gratuito | Failed |
| MM-2 | H-02 · Persistencia del carrito | Failed |
| MM-3 | H-03 · Visualización de productos sin stock | Failed |

Se ejecutaron los tres casos de prueba, alcanzando un 100 % de
finalización del run.

Los resultados fallidos representan discrepancias respecto de
las fuentes documentales utilizadas como referencia y no
implican necesariamente defectos confirmados de la aplicación.

### 9.1. Resultado general del Test Run

![Test Run finalizado](evidencias/qase-run-resultados.webp)

### 9.2. Ejecución MM-1 · Envío gratuito

![Resultado MM-1](evidencias/qase-MM-1-ejecucion.webp)

### 9.3. Ejecución MM-2 · Persistencia del carrito

![Resultado MM-2](evidencias/qase-MM-2-ejecucion.webp)

### 9.4. Ejecución MM-3 · Visualización de productos sin stock

![Resultado MM-3](evidencias/qase-MM-3-ejecucion.webp)

## 10. Discrepancias que requieren una decisión del equipo

| Ref. | Funcionalidad | Discrepancia observada | Caso Qase asociado |
|---|---|---|---|
| H-01 | Envíos | Se calcula un costo de envío de $3.500 para un subtotal de $85.000 en Argentina. | MM-1 |
| H-02 | Carrito | Los productos desaparecen al recargar la página. | MM-2 |
| H-03 | Stock | Los productos sin stock permanecen visibles en el catálogo y permiten acceder a su ficha. | MM-3 |
| H-04 | Cupones | No se visualiza un campo para ingresar el cupón MINIMODA10. | No aplica |
| H-05 | Créditos | La sección Créditos anuncia un 10 % de interés frente a la financiación sin interés documentada. | No aplica |
| H-06 | Registro | Se permite completar un registro con 15 años, mientras que los criterios del sprint 14 establecen una edad mínima de 18 años. | No aplica |
| H-07 | Checkout | Se confirma una compra simulada con el carrito vacío y se genera un aviso de confirmación. | No aplica |

Los siete hallazgos fueron comunicados al equipo mediante el [Issue #33 — Clase 5 · MiniModa](https://github.com/Simonethg/minimoda-test/issues/33), publicado el 22/12/2026.

Se utilizó un único issue consolidado, manteniendo la estructura individual, las evidencias y las hipótesis de cada hallazgo.

La diferencia en la longitud mínima de contraseña no se propone como issue independiente porque el manual sustituye expresamente el criterio anterior.

La indisponibilidad de /ayuda tampoco se propone como issue independiente, dado que Lucas identifica la funcionalidad como pendiente de desarrollo y registrada en el backlog.

## 11. Conclusión

La exploración permitió identificar coincidencias y discrepancias entre las fuentes del kit y el comportamiento observado de MiniModa.

La comparación de múltiples fuentes permitió reconocer diferencias documentales que no deben clasificarse automáticamente como defectos de la aplicación.

Las comprobaciones adicionales aportaron evidencia funcional sobre el registro con una edad inferior a 18 años, las validaciones de obligatoriedad, la confirmación de compra con el carrito vacío y la generación de avisos simulados.

La IA se utilizó como herramienta de apoyo para analizar las fuentes, organizar los hallazgos y proponer condiciones de prueba. Las conclusiones se fundamentaron en el comportamiento observado y en las evidencias disponibles.

Las condiciones que no pudieron comprobarse y las consultas pendientes de resolución se registran en [Preguntas abiertas](preguntas-abiertas.md).
