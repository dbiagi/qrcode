# 0001. Migrate from Mantine UI to Material UI

Date: 2026-12-10

## Status

Accepted

## Context

The application was originally built with Mantine UI (`@mantine/core`, `@mantine/form`, `@mantine/hooks`), `@phosphor-icons/react`, and PostCSS (`postcss-preset-mantine`, `postcss-simple-vars`). We wanted to migrate to the latest Material UI (`@mui/material`) while keeping all existing features intact.

## Decision

- Replace `@mantine/core` and `@mantine/hooks` with `@mui/material`, `@emotion/react`, and `@emotion/styled`, using MUI's `sx` prop for styling and removing `postcss-preset-mantine`, `postcss-simple-vars`, and CSS Modules.
- Replace `@mantine/form` with plain React state (`useState`) and lightweight validation in `QRCodeForm`.
- Replace `@phosphor-icons/react` with `@mui/icons-material`.
- Add a light/dark `ThemeProvider` + `CssBaseline` with a top-right `IconButton` toggle, defaulting to `prefers-color-scheme` and persisting to `localStorage`.

## Consequences

- Simpler build pipeline without PostCSS Mantine plugins.
- Zero external form library dependency; if form complexity grows significantly in the future, `react-hook-form` can be introduced without changing the UI layer.
- All UI components and icons are standardized on Material UI.
