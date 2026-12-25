# Panel de postulaciones

Página para seguir postulaciones de trabajo. El README explica cómo se levanta, cómo está organizada y sus decisiones.

## Antes de decir que algo está listo

Sigue la guía `verify` (`.claude/skills/verify/SKILL.md`). Cuenta qué probaste, qué viste y qué no pudiste probar.

## Principios

Antes de decidir algo de producto, diseño o seguridad, lee `docs/PRODUCT.md`, `docs/DESIGN.md` o `docs/SECURITY.md`. Las preguntas abiertas se le hacen a Fernando.

## Cuidados

- Las postulaciones reales nunca van en el código, las pruebas, las capturas ni Git. Usa los ejemplos.
- No abras ni borres los datos de `#mias` en el navegador de Fernando.
- Las reglas van en `src/seguimiento.ts`, sin React, y reciben la fecha de hoy como dato.
- `npm run nube:publicar` publica la página. Pide permiso cada vez.

## Antes de publicar

Cuando el cambio esté probado, sugiere una revisión con `/code-review medium` y corrige lo importante. Publicar siempre espera el sí de Fernando.
