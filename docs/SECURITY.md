# Seguridad (borrador)

## Qué es y qué no es

Es una página sin servidor. Cloudflare entrega archivos y las postulaciones se guardan en el navegador de cada persona. No hay cuentas ni claves.

## Qué se protege

Dónde postula una persona y en qué etapa va. Es información privada.

## Reglas

- La vista inicial muestra ejemplos, para no enseñar datos propios por accidente.
- Los datos propios no se envían a ningún lado. No agregues medición de uso ni servicios externos.
- Un respaldo se revisa antes de usarlo, porque alguien pudo cambiarlo.
- Los respaldos no se suben a Git.
- Muestra los textos de la persona como texto, nunca como HTML.
