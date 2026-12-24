# Panel de postulaciones

Página para seguir mis postulaciones de trabajo: a qué cargos postulé, en qué etapa va cada una y cuándo conviene insistir.

Se puede probar en https://panel-postulaciones.fernandopavez.workers.dev, con cargos y empresas inventados.

Hecha con React, TypeScript y Vite. No tiene servidor.

## Cómo se levanta

Necesita Node 24 o superior.

1. Instala las dependencias con `npm install`.
2. Ejecuta `npm run dev`.
3. Abre http://localhost:5181 para ver el ejemplo o http://localhost:5181/#mias para usar datos propios.

Otros comandos: `npm test` corre las pruebas y `npm run build` revisa los tipos y compila la página en `dist/`.

## Publicar en Cloudflare

Está publicado en https://panel-postulaciones.fernandopavez.workers.dev. Se usa Cloudflare Workers, que aquí solo entrega los archivos de `dist/`: no hay código en el servidor. La configuración está en `wrangler.jsonc`.

1. Prueba la versión compilada con `npm run nube:probar` y abre http://localhost:5182.
2. Inicia sesión en Cloudflare con `npx wrangler login`. Solo hace falta la primera vez.
3. Publica con `npm run nube:publicar`.

Para publicar cambios basta repetir los pasos 1 y 3.

Lo que se publica es el código y los ejemplos. Las postulaciones propias siguen en el navegador de cada persona.

## Cuándo conviene insistir

- Postulación enviada: 7 días después del último contacto.
- Entrevista o prueba técnica: 5 días después.
- Tras dos insistencias sin respuesta, el panel sugiere darla por cerrada.
- Si hay una oferta, avisa que la empresa espera una respuesta.

Son criterios personales. Los plazos están al comienzo de `src/seguimiento.ts`.

## Cómo está organizado

- `src/tipos.ts`: la forma de una postulación y sus etapas.
- `src/seguimiento.ts`: decide qué hacer con cada postulación y las agrupa.
- `src/cambios.ts`: crea y edita postulaciones, y registra insistencias.
- `src/fechas.ts`: cálculos y formato de fechas.
- `src/almacen.ts`: guarda, lee y revisa los datos.
- `src/ejemplos.ts`: los datos inventados.
- `src/usarOrigen.ts` y `src/usarPostulaciones.ts`: hooks con el estado de la página.
- `src/componentes/`: lo que se ve en pantalla.
- `pruebas/`: pruebas de las reglas, las fechas y los respaldos.

El recorrido completo es: datos guardados → `usarPostulaciones` → `agrupar` → `Grupo` → `Fila` → `LineaDeTiempo`.

## Decisiones

- **La sugerencia se calcula, no se guarda.** Depende del día en que se mira, así que guardarla la dejaría vieja.
- **Las reglas están separadas de los componentes.** Reciben la fecha de hoy como dato y se prueban sin abrir un navegador.
- **Sin servidor.** Lo uso yo solo y los datos caben en el navegador (`localStorage`). A cambio, no se comparten entre equipos.
- **Los ejemplos son la vista inicial.** Los datos propios nunca forman parte del código ni de lo que se publica.
- **Las fechas de los ejemplos se calculan desde hoy.** Así la muestra no envejece.

- **Los cambios se pueden deshacer.** Cada acción muestra un aviso con «Deshacer», también al eliminar. Es más rápido que confirmar antes y perdona los errores. Dura hasta el siguiente cambio o hasta recargar.

## Limitaciones

- Si se borran los datos del navegador, se pierden las postulaciones. Para eso está el respaldo.
- Los datos dependen de la dirección: lo guardado en `localhost` no aparece en otro dominio. Se pasa con un respaldo.
- No envía avisos. Hay que abrir la página para ver qué toca hoy.
