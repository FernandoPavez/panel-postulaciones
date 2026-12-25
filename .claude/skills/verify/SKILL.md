---
name: verify
description: Comprueba un cambio del Panel de postulaciones con las pruebas y la página abierta. Úsala después de cambiar código y antes de decir que está listo.
---

# Comprobar el Panel de postulaciones

La meta es usar el panel como alguien que busca trabajo y tratar de romperlo. Que las pruebas pasen no basta.

## 1. Pruebas y compilación

Con las dependencias instaladas (`npm ci`):

```
npm test
npm run build
```

## 2. Usar la página

Ejecuta `npm run dev` y abre `http://localhost:5181`, la vista de ejemplo. Sus cambios viven solo en memoria. Recorre lo que toque tu cambio:

1. **Ya insistí:** la postulación pasa a esperar respuesta y aparece un aviso.
2. **Deshacer** desde el aviso: vuelve a como estaba.
3. Agregar, editar y eliminar una postulación.
4. Comprobar el orden: primero las ofertas y después lo más atrasado.

Para probar el guardado y el respaldo hace falta `#mias`. Usa un navegador o perfil sin datos reales y postulaciones inventadas:

1. Agregar una y recargar: debe seguir ahí.
2. Descargar el respaldo, eliminarla y restaurarlo.

Mira la página con ancho de celular y de escritorio, y recórrela con el teclado.

## 3. Tratar de romperlo

- Restaurar un archivo que no es un respaldo: la página lo explica y no cambia nada.
- Una entrevista con fecha futura: no debe sugerir insistir.
- Nombres de cargo y empresa muy largos.
- La misma página abierta en dos pestañas.

Si encuentras un error, agrega una prueba que falle, corrígelo y vuelve al paso 1.

## 4. Contar el resultado

Qué cambió, qué probaste y qué viste, con una captura de los ejemplos si cambió algo visible, y qué falta probar. No publiques.
