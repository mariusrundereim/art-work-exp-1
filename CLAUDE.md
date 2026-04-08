@AGENTS.md

# Artwork Frontend Application

## Project Overview

Project is a application where artists can share their artworks digital.

## Tech Stack

Frontend:

- React 19
- Vite
- Typescript
- TailwindCss

## Coding Standards

- Use functional components + Hooks
- All components must have Typescript types
- Use ESlint + Prettier formatting
- File names use kebab-case
- Prefer named exports

## Featured UI Components

Page-specific components are located in `components/[page-title]/*`.

## Reusable UI Components

Prefer shared components over creating new ones.
Check if an existing component can be extended or needs a new variant before building.

UI components are located in `components/ui/*`:

- Button
- FilterChip
- FormField
- Input
- Modal
- Pagination
- Select
- Textarea
- Toggle

> **Note:** `InputWithSuffix` is email-specific and appends `@emaildomain.com` as a suffix. Use `Input` for all other cases.
