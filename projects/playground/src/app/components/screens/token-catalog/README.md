# Token catalog page

The standalone `/tokens` page hosts the shared [token browser](../../shared/token-browser/README.md). Configuration references open that same browser in a lazy
modal.

## Import

The application router lazy-loads this internal Playground page. Browser consumers use `TokenBrowser` from
`@playground/components/shared/token-browser/token-browser`.

## Usage

Open `/tokens` from the main navigation. See the browser guide for searching, filtering, previews and copying.

## API

The page owns query parameters: `q` sets search, `category` accepts repeated or comma-separated catalog categories, and `themeOnly=true|false` selects the
inventory. For example, `/tokens?themeOnly=false&category=colors` opens the full color inventory. Unknown categories are ignored. User filter changes replace
the current history entry and preserve unrelated query parameters and fragments. An omitted inventory mode uses the saved preference; an explicit URL mode does
not overwrite it. The browser emits typed filter changes; modal hosts keep those changes local without navigating.

## Appearance and customization

The shared browser retains the full page heading, breadcrumbs and constrained catalog viewport. Embedded modal hosts suppress page chrome and use the modal
title.

## Behavior and accessibility

Browsing and virtualization share one implementation across hosts. The standalone route remains lazy-loaded. Modified clicks on configuration-reference links
retain their native standalone-page destination. See the browser guide for keyboard interactions and accessibility behavior.

## Playground

Open `/tokens`. Configuration references in component Properties and Documentation provide the modal entry point.
