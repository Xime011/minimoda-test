
# Mapa de afirmaciones — MiniModa

## Objetivo

Identificar las afirmaciones presentes en el kit de bienvenida, conservar su trazabilidad y contrastarlas con el comportamiento observado de la aplicación.

Aplicación: https://minimoda-navy.vercel.app

Fuente de referencia inicial: `00-empeza-por-aca.pdf`.

## 1. Tienda y productos

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| El catálogo permite filtrar por edad, color y precio. | README.md | Agosto 2026 | Se comprobaron los filtros Bebé, Rojo y Bebé con precio máximo de $10.000. |
| Se puede buscar una prenda por su nombre. | manual-de-uso.pdf, sección 1 | Septiembre 2026 | La búsqueda «Body» devuelve un producto. |
| La tienda permite filtrar por edad, color, precio, ordenar y buscar por nombre. | CHANGELOG.md, v0.9.0 | Septiembre 2026 | Se comprobaron filtros por edad, color y precio, búsqueda y ordenamiento en los escenarios evaluados. |
| Los productos sin stock no aparecen en el catálogo ni se pueden abrir. | manual-de-uso.pdf, sección 1 | Septiembre 2026 | El Enterito de Algodón Nubes aparece en el catálogo y se puede abrir su ficha. |
| Los productos sin stock aparecen con el botón deshabilitado. | chat-lucas-dev.png | 12 de octubre | Coincide con lo observado. |
| Está pendiente confirmar si el descuento del 20 % aplica a todo el catálogo o solo a destacados. | manual-de-uso.pdf, sección 1 | Septiembre 2026 | Los 5 destacados del catálogo observado muestran el descuento; los otros 7 no. Regla comercial vigente: A VERIFICAR. |

## 2. Carrito

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| Se pueden agregar productos al carrito desde su ficha. | manual-de-uso.pdf, sección 2 | Septiembre 2026 | Se comprobó la incorporación de una unidad del Body Manga Larga Estrellitas desde su ficha, por $8.500. |
| El carrito se guarda en el navegador. | README.md | Agosto 2026 | Se pierde al recargar. Mecanismo de almacenamiento: A VERIFICAR. |
| El carrito conserva las prendas al recargar la página. | manual-de-uso.pdf, sección 2 | Septiembre 2026 | No coincide con lo observado. |
| El carrito se almacena en memoria del cliente, no en localStorage, y puede perderse al recargar. | chat-lucas-dev.png | 12 de octubre | Se confirma la pérdida al recargar, no el mecanismo técnico. |

## 3. Checkout y medios de pago

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| Los pagos son simulados y no existe un backend de pagos real. | README.md | Agosto 2026 | Se identifican tarjetas de prueba y se generó una confirmación simulada en la Bandeja. Backend: A VERIFICAR. |
| El checkout solicita nombre, dirección, email, país y datos de tarjeta de prueba. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Campos visibles. |
| El email debe tener un formato válido. | criterios-aceptacion-sprint-14.pdf, HIST-18 | Julio 2026 | Se aceptó ana@example.com. Rechazo de formatos inválidos: A VERIFICAR. |
| El vencimiento utiliza el formato MM/AA y el CVV admite 3 o 4 dígitos. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Se aceptó vencimiento 02/02 y CVV de 3 dígitos. Validación de otros formatos y valores: A VERIFICAR. |
| No se puede confirmar una compra con el carrito vacío. | criterios-aceptacion-sprint-14.pdf, HIST-18 | Julio 2026 | Con el carrito vacío se confirmó la orden MM-138277, con subtotal de $0 y envío de $3.500. |
| No se puede confirmar una compra con el carrito vacío. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Con el carrito vacío se confirmó la orden MM-138277, con subtotal de $0 y envío de $3.500. |
| Se bloqueó la confirmación de compra con carrito vacío. | CHANGELOG.md, v0.9.1 | Octubre 2026 | Con el carrito vacío se confirmó la orden MM-138277, con subtotal de $0 y envío de $3.500. |

## 4. Cupones

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| Se puede aplicar un cupón comercial en el checkout. | criterios-aceptacion-sprint-14.pdf, HIST-18 | Julio 2026 | No se visualiza un campo para cupones. |
| Existe un cupón de bienvenida. | README.md | Agosto 2026 | No se visualiza un campo para cupones. |
| El cupón MINIMODA10 aplica un 10 % de descuento sobre el subtotal de prendas. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Campo ausente. Aplicación del descuento: A VERIFICAR. |
| Se agregó el cupón MINIMODA10 con un descuento del 10 % sobre el subtotal. | CHANGELOG.md, v0.9.1 | Octubre 2026 | Campo ausente. Aplicación del descuento: A VERIFICAR. |
| El cupón MINIMODA10 está disponible en el checkout y ofrece un 10 % de descuento. | chat-lucas-dev.png | 12 de octubre | Campo ausente. Aplicación del descuento: A VERIFICAR. |

## 5. Envíos

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| El checkout permite envíos a cualquier país. | README.md | Agosto 2026 | Selector de países visible. Alcance completo: A VERIFICAR. |
| El envío en Argentina es gratuito a partir de $50.000. | criterios-aceptacion-sprint-14.pdf, HIST-18 | Julio 2026 | No coincide con el costo observado para $85.000. |
| El envío en Argentina es gratuito a partir de $50.000. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | No coincide con el costo observado para $85.000. |
| El umbral de envío gratuito en Argentina aumentó a $80.000. | CHANGELOG.md, v0.9.0 | Septiembre 2026 | No coincide con el comportamiento observado. |
| El umbral de envío gratuito cambió de $50.000 a $80.000. | chat-lucas-dev.png | 12 de octubre | No coincide con el comportamiento observado. |
| El costo de envío varía según el país. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Se observaron costos diferentes durante la exploración asistida por IA. |
| La tabla de costos de envío por país no fue publicada. | chat-lucas-dev.png | 12 de octubre | No se dispone de la tabla para contrastar los importes. |

## 6. Registro y login

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| La contraseña debe tener un mínimo de 6 caracteres. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | La interfaz indica un mínimo de 8. |
| La contraseña debe tener un mínimo de 8 caracteres, sustituyendo el criterio anterior. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | La interfaz indica un mínimo de 8 y se aceptó una contraseña de 9 caracteres. Validación del límite inferior: A VERIFICAR. |
| La edad mínima para registrarse es de 18 años. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | La interfaz indica un mínimo de 13 y se completó el registro con 15 años. No coincide con el criterio de 18 años. |
| La edad debe ser un número entero y el rango exacto se indica en el formulario. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | La interfaz indica un número entero entre 13 y 120; se aceptó 15. Validación de ambos límites: A VERIFICAR. |
| Es obligatorio aceptar los términos y condiciones. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | Al enviar el formulario vacío se muestra «Debés aceptar los términos». |
| El país es obligatorio. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | Al enviar el formulario vacío se muestra «Seleccioná un país». |
| El registro incluye validaciones de nombre, email, contraseña, edad, país y términos. | CHANGELOG.md, v0.8.0 | Agosto 2026 | Al enviar el formulario vacío se muestra «Revisá los campos marcados» y mensajes de obligatoriedad. Validaciones de otros formatos y límites: A VERIFICAR. |
| El registro solicita nombre, email, contraseña, confirmación, edad, país y aceptación de términos. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | Coincide con los campos observados. |
| El login es simulado. | README.md | Agosto 2026 | La sección Ingresar indica que el ingreso es simulado. Ejecución del login: A VERIFICAR. |
| El ingreso con email y contraseña es simulado y no existen cuentas reales. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | La sección Ingresar muestra los campos e indica que no existen cuentas reales. Ejecución del login: A VERIFICAR. |

## 7. Créditos y cuotas

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| El usuario puede solicitar un crédito en cuotas sin interés. | criterios-aceptacion-sprint-14.pdf, HIST-21 | Julio 2026 | La sección Créditos anuncia un 10 % de interés. |
| Los créditos ofrecen cuotas sin interés. | README.md | Agosto 2026 | No coincide con la información de la sección Créditos. |
| Las fichas de producto ofrecen 3 cuotas sin interés. | manual-de-uso.pdf, sección 5 | Septiembre 2026 | Coincide con la información comercial observada en los productos. |
| La financiación de la sección Créditos es siempre sin interés. | manual-de-uso.pdf, sección 5 | Septiembre 2026 | La sección anuncia un 10 % de interés. |
| Se incorporó la primera versión de la sección Créditos. | CHANGELOG.md, v0.9.0 | Septiembre 2026 | La sección está disponible. |

## 8. Ayuda, avisos y devoluciones

| Afirmación | Fuente | Fecha | Comparación con la app |
|---|---|---|---|
| La ayuda para clientes debería estar disponible en /ayuda. | README.md | Agosto 2026 | La página muestra un error 404. |
| Se incorporó la página /ayuda. | CHANGELOG.md, v0.8.0 | Agosto 2026 | La página muestra un error 404. |
| Se puede acceder a Ayuda desde el pie de página o mediante /ayuda. | manual-de-uso.pdf, sección 6 | Septiembre 2026 | No se observa un enlace directo a /ayuda en el pie. La URL muestra un error 404. |
| La página /ayuda no está terminada y devuelve un error 404. | chat-lucas-dev.png | 13 de octubre | Coincide con lo observado. |
| El pie del sitio apunta a la página de ayuda. | chat-lucas-dev.png | 13 de octubre | No se observa ese enlace directo. |
| El plazo de cambios y devoluciones es de 30 días. | manual-de-uso.pdf, sección 6 | Septiembre 2026 | Coincide con la política publicada. |
| El correo hola@minimoda.test es ficticio y los avisos aparecen en la Bandeja. | manual-de-uso.pdf, sección 6 | Septiembre 2026 | Se comprobó el aviso de bienvenida de Ana Prueba y la confirmación de la orden MM-138277 en la Bandeja. Los avisos de crédito no se probaron. |
| Existe una bandeja de mails de práctica. | README.md | Agosto 2026 | La sección está disponible y se comprobó la generación de avisos de bienvenida y confirmación de compra. |
| Se incorporó una bandeja de avisos de práctica. | CHANGELOG.md, v0.8.0 | Agosto 2026 | La sección está disponible y se comprobó la generación de avisos de bienvenida y confirmación de compra. |

## 9. Contradicciones documentales identificadas

| Funcionalidad | Afirmaciones contradictorias |
|---|---|
| Envío gratuito | $50.000 frente a $80.000. |
| Contraseña | Mínimo de 6 caracteres frente a 8. El manual indica que el criterio anterior queda sustituido. |
| Stock | Productos ocultos frente a productos visibles con botón deshabilitado. |
| Carrito | Persistencia al recargar frente a posible pérdida de productos. |
| Ayuda | Página disponible frente a página sin terminar que devuelve 404. |

## Conclusión

La exploración permitió identificar coincidencias y discrepancias entre las fuentes documentales y el comportamiento observado de MiniModa.

Las discrepancias no representan necesariamente defectos de la aplicación, dado que parte de la documentación puede estar desactualizada.

Los resultados observados, las evidencias y las hipótesis se desarrollan en [tabla-info-vs-app.md](tabla-info-vs-app.md).

Las condiciones que no se pudieron validar se registran en [preguntas-abiertas.md](preguntas-abiertas.md) como A VERIFICAR.