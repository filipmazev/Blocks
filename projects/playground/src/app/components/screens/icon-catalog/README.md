# Icon catalog page

The standalone `/icons` page hosts the shared [icon browser](../../shared/icon-browser/README.md). Configuration references open that same browser in a lazy
modal.

## Import

The application router lazy-loads this internal Playground page. Browser consumers use `IconBrowser` from
`@playground/components/shared/icon-browser/icon-browser`.

## Usage

Open `/icons` from the main navigation. See the browser guide for searching, filtering, previews and copying.

## API

The page delegates search, categories and inspector state to `IconBrowser`. Each visit starts with the browser defaults; no URL or saved filter state is
introduced.

## Appearance and customization

The shared browser retains the full page heading, breadcrumbs and constrained catalog viewport. Embedded modal hosts suppress page chrome and use the modal
title.

## Behavior and accessibility

Browsing and virtualization share one implementation across hosts. The standalone route remains lazy-loaded. Modified clicks on configuration-reference links
retain their native standalone-page destination. See the browser guide for keyboard interactions and accessibility behavior.

## Playground

Open `/icons`. Configuration references in component Properties and Documentation provide the modal entry point.
