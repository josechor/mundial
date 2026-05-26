# Principios del Proyecto — Mundial 2026

Estos principios son **obligatorios** para cualquier trabajo en este proyecto. Leer antes de tocar código.

## 1. Mobile First
- Todo componente y página debe verse bien en móvil antes que en desktop
- Usar CSS responsivo con breakpoints (mínimo: 375px móvil, 768px tablet, 1280px desktop)
- Nunca usar valores fijos de ancho que rompan en pantallas pequeñas
- Menú de navegación debe colapsar en móvil (hamburger o similar)

## 2. Modo Mock / Prod
- El modo se controla desde `.env` con `VITE_API_MODE=mock` o `VITE_API_MODE=prod`
- Nunca hardcodear datos directamente en componentes, siempre a través de la factory
- Cada página tiene su propia carpeta `api/` con: `.api.ts`, `.mock.ts`, `.real.ts`, `.factory.ts`

## 3. Estructura de carpetas
- Cada página es una carpeta dentro de `src/pages/`
- Componentes reutilizables globales van en `src/components/`
- Tipos globales en `src/types/index.ts`
- Config de entorno en `src/config/env.ts`

## 4. Estilo visual
- Paleta: fondo gris oscuro-medio, acentos dorado/amarillo, texto blanco/claro
- Estilo intermedio: ni muy oscuro ni muy claro, energía deportiva con elegancia
- Tipografía: Barlow Condensed (ya configurada en index.css)
- Sin estilos genéricos de Vite ni placeholders

## 5. Tecnologías
- Vite + React + TypeScript
- react-router-dom para navegación
- Puerto de desarrollo: 8888 (via Makefile)
