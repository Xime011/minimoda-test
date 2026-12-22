
# Preguntas abiertas — MiniModa

## Objetivo

Documentar las incertidumbres identificadas durante el testing exploratorio y las reglas de negocio que requieren aclaración por parte del equipo.

## 1. Preguntas para el equipo

| Ref. | Funcionalidad | Pregunta abierta |
|---|---|---|
| H-01 | Envíos | ¿Cuál es el umbral vigente de envío gratuito en Argentina? ¿Por qué se calcula un costo de envío para un subtotal superior a $80.000? |
| H-02 | Carrito | ¿Debe conservarse el contenido del carrito al recargar la página o se mantiene la implementación actual informada por Lucas? |
| H-03 | Stock | ¿Los productos sin stock deben ocultarse o permanecer visibles con el botón de compra deshabilitado? |
| H-04 | Cupones | ¿El cupón MINIMODA10 continúa vigente? ¿Dónde debe aplicarse? |
| H-05 | Créditos | ¿La financiación de la sección Créditos debe aplicar un 10 % de interés o mantenerse sin interés, como indica el kit? |
| H-06 | Registro | ¿Cuál es la edad mínima vigente para registrarse: 13 o 18 años? |
| H-07 | Checkout | ¿Debe bloquearse la confirmación de compras con carrito vacío también cuando se accede directamente al checkout? |
| — | Envíos internacionales | ¿Cuál es la tabla oficial de costos de envío por país o zona? |
| — | Promociones | ¿El descuento del 20 % corresponde exclusivamente a productos destacados, como se observa en el catálogo actual? |
| — | Ayuda | ¿Debe actualizarse la documentación mientras la página /ayuda permanece pendiente de desarrollo? |

## 2. Condiciones pendientes de validación

| Funcionalidad | Condición pendiente | Estado |
|---|---|---|
| Carrito y pagos | Mecanismos internos de almacenamiento y arquitectura del procesamiento de pagos. | A VERIFICAR |
| Checkout | Validaciones de formatos inválidos de email, vencimiento y CVV no ejercitados durante la exploración. | A VERIFICAR |
| Cupones | Aplicación y cálculo del descuento MINIMODA10, debido a la ausencia de un campo para ingresarlo. | A VERIFICAR |
| Envíos | Valores exactos de los umbrales documentados y cobertura completa de países. | A VERIFICAR |
| Registro | Validaciones de formatos y valores límite no incluidos en las comprobaciones realizadas. | A VERIFICAR |
| Login | Ejecución funcional del inicio de sesión simulado. | A VERIFICAR |
| Créditos | Solicitud de crédito, cálculo efectivo de intereses, pago de cuotas y generación de avisos asociados. | A VERIFICAR |

## Conclusión

Las preguntas abiertas permiten comunicar al equipo las incertidumbres que permanecen después de contrastar el kit de bienvenida con la aplicación.

Las condiciones pendientes no constituyen defectos confirmados ni se presentan como pruebas ejecutadas.

Las discrepancias observadas y sus respectivas hipótesis se encuentran documentadas en la [tabla de comparación info-vs-app](tabla-info-vs-app.md).

