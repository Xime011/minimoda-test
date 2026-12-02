# MiniModa — Casos de prueba del checkout

## Casos de prueba

| ID | Entrada | Resultado esperado confirmado en UI |
|---|---|---|
| PAGO-01 | Compra con datos sintéticos válidos. | Mensaje «Compra confirmada» y número de orden con prefijo MM-. |
| PAGO-0X | Compra con datos sintéticos y CVV de dos dígitos (12). | Mensaje «El CVV debe tener 3 o 4 dígitos.» y permanencia en el checkout. |

## Observaciones de la ejecución manual

- PAGO-01: compra confirmada correctamente. Se generó la orden MM-546290.
- PAGO-0X: validación de CVV confirmada manualmente con el valor 11. Para la automatización se utilizará 12.
- El número de orden es dinámico y no debe utilizarse como valor fijo en las assertions.
- Utilizar exclusivamente datos sintéticos y tarjetas de prueba proporcionadas por la demo.
- Tarjeta de prueba aprobada y locators de los campos verificados durante la automatización.
- Los casos automatizados se ejecutaron correctamente sin preparación previa del carrito.
- Validación automatizada exitosa en Chromium, Firefox y WebKit.

## Entorno

https://minimoda-navy.vercel.app/checkout