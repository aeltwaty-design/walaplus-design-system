# Singular Design System — Vanilla CSS/JS Library

A standalone component library extracted from the Singular Design System (WalaPlus brand). Drop two files into any HTML project — no build step, no framework.

## Quick Start

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <link rel="stylesheet" href="singular.css">
</head>
<body class="sg-base">

  <button class="sg-button sg-button--primary sg-button--md">Click me</button>

  <script src="singular.js" defer></script>
</body>
</html>
```

### Files

| File | Purpose |
|------|---------|
| `singular.css` | Design tokens + all 45 component styles |
| `singular.js` | Interactive behaviors + auto-loads icon sprite |
| `singular-icons.svg` | SVG sprite with ~40 icons (auto-injected by JS) |
| `index.html` | Demo page showcasing every component |

> **Icons are automatic.** `singular.js` fetches `singular-icons.svg` and inlines it into the DOM on load. Just keep both files in the same directory. All icon references use local `#id` syntax — no external file paths needed in your HTML.

## Design Tokens

All tokens use the `--sg-` prefix. Add the class `sg-base` to your `<body>` for base typography.

### Colors

```css
/* Primitive scales */
var(--sg-primary-500)    /* WalaPlus green #00CE8B */
var(--sg-secondary-500)  /* Orange #FF6608 */
var(--sg-gray-900)       /* Near-black */
var(--sg-error-500)      /* Red */
var(--sg-warning-500)    /* Amber */
var(--sg-success-500)    /* Green */
var(--sg-info-500)       /* Blue */

/* Semantic tokens */
var(--sg-text-primary)
var(--sg-bg-primary)
var(--sg-border-primary)
var(--sg-fg-brand-primary)
```

### Spacing

```css
var(--sg-space-0)   /* 0px */
var(--sg-space-1)   /* 4px */
var(--sg-space-2)   /* 8px */
var(--sg-space-3)   /* 12px */
var(--sg-space-4)   /* 16px */
var(--sg-space-5)   /* 20px */
var(--sg-space-6)   /* 24px */
var(--sg-space-8)   /* 32px */
var(--sg-space-10)  /* 40px */
var(--sg-space-12)  /* 48px */
```

### Radius

```css
var(--sg-radius-none)  /* 0px */
var(--sg-radius-sm)    /* 4px */
var(--sg-radius-md)    /* 8px */
var(--sg-radius-lg)    /* 12px */
var(--sg-radius-xl)    /* 16px */
var(--sg-radius-full)  /* 9999px (pill) */
```

### Typography

```css
var(--sg-font-sans)        /* Inter */
var(--sg-text-sm)          /* 14px */
var(--sg-text-md)          /* 16px */
var(--sg-heading-xs)       /* 24px */
var(--sg-fw-semibold)      /* 600 */
```

### Shadows

```css
var(--sg-shadow-1)  /* subtle */
var(--sg-shadow-2)  /* small */
var(--sg-shadow-3)  /* medium */
var(--sg-shadow-4)  /* large */
```

## Dark Mode

```html
<!-- Option A: data attribute -->
<html data-theme="dark">

<!-- Option B: Toggle via JS -->
<button onclick="Singular.theme.toggle()">Toggle Dark</button>
```

## RTL Support

```html
<html dir="rtl" lang="ar">
```

All components use CSS logical properties (`margin-inline-start`, `inset-inline-end`, etc.) and work correctly in both LTR and RTL.

## Icons

The JS auto-inlines the SVG sprite on page load. Just reference icons by `#id`:

```html
<svg class="sg-icon sg-icon--20">
  <use href="#sg-icon-search"/>
</svg>
```

Available sizes: `sg-icon--16`, `sg-icon--20`, `sg-icon--24`, `sg-icon--32`, `sg-icon--48`.

Available icons: `chevron-down`, `chevron-up`, `chevron-right`, `chevron-left`, `arrow-left`, `arrow-right`, `close`, `check`, `search`, `home`, `user`, `settings`, `notification`, `menu`, `plus`, `minus`, `trash`, `edit`, `upload`, `download`, `external-link`, `info`, `warning`, `danger`, `success`, `star`, `heart`, `calendar`, `file`, `more`, `filter`, `sort`, `sort-up`, `eye`, `copy`, `cloud-upload`, `logout`, `refresh`, `sun`, `moon`.

---

## Component Reference

### Button

```html
<button class="sg-button sg-button--primary sg-button--md">
  Label
</button>
```

| Class | Description |
|-------|-------------|
| `sg-button--primary` | Brand solid fill |
| `sg-button--secondary` | Light brand fill |
| `sg-button--tertiary` | Transparent |
| `sg-button--outline` | Border only |
| `sg-button--sm/md/lg/xl` | Size |
| `sg-button--danger` | Add to any variant for destructive |
| `sg-button--full-width` | 100% width |

### Icon Button

```html
<button class="sg-icon-button sg-icon-button--primary sg-icon-button--md">
  <svg class="sg-icon sg-icon--20"><use href="#sg-icon-plus"/></svg>
</button>
```

### Hyperlink

```html
<a class="sg-hyperlink sg-hyperlink--md" href="#">
  Link text
  <svg class="sg-icon sg-icon--16"><use href="#sg-icon-external-link"/></svg>
</a>
```

### Button Group

```html
<!-- Spaced -->
<div class="sg-button-group sg-button-group--gap-sm">
  <button class="sg-button sg-button--primary sg-button--md">Save</button>
  <button class="sg-button sg-button--outline sg-button--md">Cancel</button>
</div>

<!-- Attached (segmented) -->
<div class="sg-button-group sg-button-group--attached">
  <button class="sg-button sg-button--outline sg-button--md">Left</button>
  <button class="sg-button sg-button--outline sg-button--md">Center</button>
  <button class="sg-button sg-button--outline sg-button--md">Right</button>
</div>
```

### Tag

```html
<span class="sg-tag sg-tag--success sg-tag--md">
  Active
  <button class="sg-tag__dismiss">
    <svg class="sg-icon sg-icon--16"><use href="#sg-icon-close"/></svg>
  </button>
</span>
```

Variants: `sg-tag--default`, `sg-tag--gray`, `sg-tag--danger`, `sg-tag--warning`, `sg-tag--success`, `sg-tag--info`.

### Badge

```html
<span class="sg-badge sg-badge--red sg-badge--sm">3</span>
<span class="sg-badge sg-badge--green sg-badge--lg sg-badge--single"></span>
```

### Avatar

```html
<span class="sg-avatar sg-avatar--md">AB</span>
<span class="sg-avatar sg-avatar--lg"><img src="photo.jpg" alt="User"></span>

<!-- Group -->
<div class="sg-avatar-group">
  <span class="sg-avatar sg-avatar--md">A</span>
  <span class="sg-avatar sg-avatar--md">B</span>
  <span class="sg-avatar-group__overflow sg-avatar--md">+3</span>
</div>
```

### Separator

```html
<hr class="sg-separator sg-separator--horizontal">
```

### Icon Container

```html
<span class="sg-icon-container sg-icon-container--md sg-icon-container--success">
  <svg class="sg-icon sg-icon--20"><use href="#sg-icon-success"/></svg>
</span>
```

### Loading Spinner

```html
<span class="sg-spinner sg-spinner--md"></span>
```

### Message (Empty State)

```html
<div class="sg-message">
  <span class="sg-message__artwork">...</span>
  <span class="sg-message__title">No data</span>
  <span class="sg-message__text">Try adjusting your filters.</span>
  <button class="sg-button sg-button--primary sg-button--sm">Reset</button>
</div>
```

### Section Header

```html
<div class="sg-section-header sg-section-header--lg">
  <div class="sg-section-header__left">
    <div class="sg-section-header__title">Title</div>
    <div class="sg-section-header__supporting">Supporting text</div>
  </div>
  <div class="sg-section-header__actions">
    <button class="sg-button sg-button--primary sg-button--md">Action</button>
  </div>
</div>
```

### Breadcrumbs

```html
<nav class="sg-breadcrumbs">
  <a class="sg-breadcrumbs__item" href="#">Home</a>
  <span class="sg-breadcrumbs__sep"><svg class="sg-icon sg-icon--16"><use href="#sg-icon-chevron-right"/></svg></span>
  <span class="sg-breadcrumbs__item sg-breadcrumbs__item--active">Current</span>
</nav>
```

### App Bar

```html
<div class="sg-app-bar">
  <div class="sg-app-bar__leading"><!-- back button --></div>
  <div class="sg-app-bar__title">Page Title</div>
  <div class="sg-app-bar__trailing"><!-- action buttons --></div>
</div>
```

### Tabs

```html
<div data-sg-tabs="tab1">
  <div class="sg-tabs__list">
    <button class="sg-tabs__trigger" data-sg-tab-trigger="tab1">Tab 1</button>
    <button class="sg-tabs__trigger" data-sg-tab-trigger="tab2">Tab 2</button>
  </div>
  <div class="sg-tabs__content" data-sg-tab-content="tab1">Content 1</div>
  <div class="sg-tabs__content" data-sg-tab-content="tab2">Content 2</div>
</div>
```

### Tab Bar (Mobile)

```html
<div class="sg-tab-bar" data-sg-tab-bar>
  <button class="sg-tab-bar__item sg-tab-bar__item--active" data-sg-tab-bar-item>
    <svg class="sg-icon sg-icon--24"><use href="#sg-icon-home"/></svg>
    Home
  </button>
  <!-- more items... -->
  <button class="sg-tab-bar__fab"><svg class="sg-icon sg-icon--24"><use href="#sg-icon-plus"/></svg></button>
</div>
```

### Side Menu

```html
<nav class="sg-side-menu sg-side-menu--expanded" data-sg-side-menu>
  <div class="sg-side-menu__header">
    <span>Brand</span>
    <button data-sg-side-menu-toggle>...</button>
  </div>
  <div class="sg-side-menu__content">
    <button class="sg-side-menu__item sg-side-menu__item--active">
      <svg class="sg-icon sg-icon--20"><use href="#sg-icon-home"/></svg>
      <span class="sg-side-menu__item-label">Dashboard</span>
    </button>
    <!-- Expandable submenu -->
    <div data-sg-side-menu-expandable>
      <button class="sg-side-menu__item">
        <svg class="sg-icon sg-icon--20"><use href="#sg-icon-user"/></svg>
        <span class="sg-side-menu__item-label">Users</span>
        <svg class="sg-icon sg-icon--16 sg-side-menu__chevron"><use href="#sg-icon-chevron-down"/></svg>
      </button>
      <div class="sg-side-menu__submenu">
        <a class="sg-side-menu__sub-item" href="#">All Users</a>
        <a class="sg-side-menu__sub-item sg-side-menu__sub-item--active" href="#">Active</a>
      </div>
    </div>
  </div>
  <div class="sg-side-menu__footer">
    <button class="sg-side-menu__item">
      <svg class="sg-icon sg-icon--20"><use href="#sg-icon-logout"/></svg>
      <span class="sg-side-menu__item-label">Logout</span>
    </button>
  </div>
</nav>
```

### Navbar

```html
<nav class="sg-navbar">
  <div class="sg-navbar__row">
    <a class="sg-navbar__brand" href="#">Brand</a>
    <div class="sg-navbar__nav">
      <a class="sg-navbar__nav-item sg-navbar__nav-item--active" href="#">Dashboard</a>
      <a class="sg-navbar__nav-item" href="#">Projects</a>
    </div>
    <div class="sg-navbar__actions">
      <div class="sg-navbar__search">
        <svg class="sg-icon sg-icon--16"><use href="#sg-icon-search"/></svg>
        <input type="text" placeholder="Search...">
      </div>
    </div>
  </div>
</nav>
```

### Page Header

```html
<div class="sg-page-header">
  <nav class="sg-breadcrumbs">...</nav>
  <div class="sg-page-header__row">
    <div class="sg-page-header__content">
      <div class="sg-page-header__title">Team Members</div>
      <div class="sg-page-header__supporting">Manage your team.</div>
    </div>
    <div class="sg-page-header__actions">
      <button class="sg-button sg-button--primary sg-button--md">Invite</button>
    </div>
  </div>
</div>
```

### Stepper

```html
<div class="sg-stepper sg-stepper--horizontal sg-stepper--lg" data-sg-stepper data-sg-active-step="1" id="my-stepper">
  <div class="sg-stepper__step">
    <div class="sg-stepper__indicator">1</div>
    <span class="sg-stepper__label">Step 1</span>
  </div>
  <div class="sg-stepper__connector"></div>
  <div class="sg-stepper__step">
    <div class="sg-stepper__indicator">2</div>
    <span class="sg-stepper__label">Step 2</span>
  </div>
</div>
```

Programmatic: `Singular.stepper['my-stepper'].setStep(2)`

### Pagination

```html
<nav class="sg-pagination" data-sg-pagination data-sg-total-pages="10" data-sg-current-page="1">
  <button class="sg-pagination__btn sg-pagination__btn--nav" data-sg-prev>←</button>
  <button class="sg-pagination__btn" data-sg-page="1">1</button>
  <button class="sg-pagination__btn" data-sg-page="2">2</button>
  <!-- ... -->
  <button class="sg-pagination__btn sg-pagination__btn--nav" data-sg-next>→</button>
</nav>
```

### Card

```html
<div class="sg-card">
  <div class="sg-card__media sg-card__media--16-9">
    <img src="image.jpg" alt="">
  </div>
  <div class="sg-card__headline">
    <div class="sg-card__title">Title</div>
    <div class="sg-card__description">Description</div>
  </div>
  <div class="sg-card__actions">
    <button class="sg-button sg-button--primary sg-button--sm">Action</button>
  </div>
</div>
```

### Accordion

```html
<div class="sg-accordion" data-sg-accordion data-sg-allow-multiple="false">
  <div class="sg-accordion__item">
    <button class="sg-accordion__trigger" data-sg-accordion-trigger>
      Question?
      <svg class="sg-icon sg-icon--20 sg-accordion__trigger-icon"><use href="#sg-icon-chevron-down"/></svg>
    </button>
    <div class="sg-accordion__body">
      <div class="sg-accordion__content">Answer here.</div>
    </div>
  </div>
</div>
```

### Chips

```html
<div class="sg-chip-group" data-sg-chip-group="multi">
  <button class="sg-chip sg-chip--md" data-sg-value="tag1">Tag 1</button>
  <button class="sg-chip sg-chip--md sg-chip--selected" data-sg-value="tag2">Tag 2</button>
</div>
```

### Table

```html
<div class="sg-table-wrapper">
  <table class="sg-table">
    <thead><tr><th>Name</th><th>Status</th></tr></thead>
    <tbody><tr><td>Item</td><td><span class="sg-tag sg-tag--success sg-tag--sm">Active</span></td></tr></tbody>
  </table>
</div>
```

### Tooltip

```html
<div class="sg-tooltip-wrapper" data-sg-tooltip>
  <button class="sg-button sg-button--outline sg-button--md">Hover</button>
  <div class="sg-tooltip sg-tooltip--top">Tooltip text</div>
</div>
```

### Info Section

```html
<div class="sg-info-section sg-info-section--container sg-info-section--horizontal">
  <div class="sg-info-item">
    <span class="sg-info-item__label">Label</span>
    <span class="sg-info-item__value">Value</span>
  </div>
</div>
```

### List View

```html
<div class="sg-list-view sg-list-view--gap-sm">
  <div class="sg-list-item sg-list-item--clickable">
    <span class="sg-list-item__leading"><!-- avatar/icon --></span>
    <div class="sg-list-item__content">
      <div class="sg-list-item__title">Title</div>
      <div class="sg-list-item__description">Description</div>
    </div>
    <span class="sg-list-item__trailing"><!-- chevron --></span>
  </div>
</div>
```

### Input Field

```html
<div class="sg-input-field">
  <label class="sg-input-field__label">Email</label>
  <div class="sg-input-field__wrapper sg-input-field__wrapper--sm">
    <input class="sg-input-field__input" type="email" placeholder="you@example.com">
  </div>
  <span class="sg-input-field__hint">Helper text</span>
</div>
```

Add `sg-input-field__wrapper--danger` for error state. Add `sg-input-field__icon` spans for leading/trailing icons.

### Input Dropdown (Select)

```html
<div class="sg-input-dropdown" data-sg-dropdown>
  <button class="sg-input-dropdown__trigger" data-sg-dropdown-trigger>
    <span data-sg-dropdown-label class="sg-input-dropdown__placeholder">Select...</span>
    <svg class="sg-icon sg-icon--20 sg-input-dropdown__chevron"><use href="#sg-icon-chevron-down"/></svg>
  </button>
  <div class="sg-dropdown-menu" data-sg-dropdown-menu>
    <button class="sg-dropdown-menu__item" data-sg-value="a">Option A</button>
    <button class="sg-dropdown-menu__item" data-sg-value="b">Option B</button>
  </div>
</div>
```

Listen for selection: `el.addEventListener('sg:select', e => console.log(e.detail.value))`

### List Control (Checkbox / Radio / Toggle)

```html
<!-- Checkbox -->
<div class="sg-list-control" data-sg-list-control="checkbox">
  <div class="sg-checkbox sg-list-control__control"></div>
  <div class="sg-list-control__content">
    <div class="sg-list-control__title">Label</div>
  </div>
</div>

<!-- Radio (wrap in data-sg-control-group for single-select) -->
<div data-sg-control-group>
  <div class="sg-list-control" data-sg-list-control="radio">
    <div class="sg-radio sg-list-control__control"></div>
    <div class="sg-list-control__content"><div class="sg-list-control__title">Option A</div></div>
  </div>
</div>

<!-- Toggle -->
<div class="sg-list-control" data-sg-list-control="toggle">
  <div class="sg-list-control__content"><div class="sg-list-control__title">Setting</div></div>
  <div class="sg-toggle sg-list-control__control"></div>
</div>
```

### Slider

```html
<div data-sg-slider data-sg-min="0" data-sg-max="100" data-sg-value="50" data-sg-step="1">
  <div class="sg-slider__track-wrapper">
    <div class="sg-slider__track">
      <div class="sg-slider__fill"></div>
    </div>
    <div class="sg-slider__thumb"></div>
  </div>
</div>
```

Listen: `el.addEventListener('sg:slider-change', e => console.log(e.detail.value))`

### Date Picker

```html
<div data-sg-date-picker class="sg-date-picker"></div>
```

Listen: `el.addEventListener('sg:date-change', e => console.log(e.detail.date))`

Or programmatic: `Singular.datePicker.render('#my-picker')`

### File Upload

```html
<div data-sg-file-upload>
  <div class="sg-file-upload__dropzone">
    <span class="sg-file-upload__dropzone-icon"><!-- icon --></span>
    <div class="sg-file-upload__dropzone-text"><strong>Click to upload</strong> or drag and drop</div>
    <div class="sg-file-upload__dropzone-hint">Max 5MB</div>
    <input type="file" multiple>
  </div>
  <div class="sg-file-upload__list"></div>
</div>
```

### Search

```html
<div class="sg-search sg-input-field">
  <div class="sg-input-field__wrapper sg-input-field__wrapper--sm">
    <span class="sg-input-field__icon sg-icon sg-icon--20"><svg><use href="#sg-icon-search"/></svg></span>
    <input class="sg-input-field__input" type="search" placeholder="Search...">
  </div>
</div>
```

### Alert

```html
<div class="sg-alert sg-alert--success">
  <span class="sg-alert__icon sg-icon sg-icon--20"><svg><use href="#sg-icon-success"/></svg></span>
  <div class="sg-alert__content">
    <div class="sg-alert__title">Saved!</div>
    <div class="sg-alert__description">Your changes have been saved.</div>
  </div>
  <button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm sg-alert__dismiss">
    <svg class="sg-icon sg-icon--16"><use href="#sg-icon-close"/></svg>
  </button>
</div>
```

Variants: `sg-alert--default`, `sg-alert--success`, `sg-alert--danger`, `sg-alert--warning`.

### Snackbar

Programmatic only:

```js
Singular.snackbar.show({
  message: 'File saved!',
  status: 'success',     // 'success' | 'warning' | 'danger' | 'default'
  duration: 4000,         // ms, 0 for sticky
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo clicked')
  }
});
```

### Dialogue (Modal)

```html
<button data-sg-dialogue-open="my-dialog">Open</button>

<div class="sg-dialogue-overlay" id="my-dialog">
  <div class="sg-dialogue">
    <button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm sg-dialogue__close" data-sg-dialogue-close>✕</button>
    <div class="sg-dialogue__title">Title</div>
    <div class="sg-dialogue__description">Body text</div>
    <div class="sg-dialogue__actions">
      <button class="sg-button sg-button--outline sg-button--md" data-sg-dialogue-close>Cancel</button>
      <button class="sg-button sg-button--primary sg-button--md" data-sg-dialogue-close>Confirm</button>
    </div>
  </div>
</div>
```

Programmatic: `Singular.dialogue.open('my-dialog')` / `Singular.dialogue.close('my-dialog')`

### Bottom Sheet

```html
<button data-sg-bottom-sheet-open="my-sheet">Open</button>

<div class="sg-bottom-sheet-overlay" id="my-sheet">
  <div class="sg-bottom-sheet">
    <div class="sg-bottom-sheet__handle"></div>
    <button class="sg-icon-button sg-icon-button--tertiary sg-icon-button--sm sg-bottom-sheet__close" data-sg-bottom-sheet-close>✕</button>
    <div class="sg-bottom-sheet__title">Title</div>
    <div class="sg-bottom-sheet__description">Description</div>
    <div class="sg-bottom-sheet__actions">
      <button class="sg-button sg-button--outline sg-button--md" data-sg-bottom-sheet-close>Close</button>
    </div>
  </div>
</div>
```

Programmatic: `Singular.bottomSheet.open('my-sheet')` / `Singular.bottomSheet.close('my-sheet')`

### Progress Bar

```html
<div class="sg-progress">
  <div class="sg-progress__bar" style="width: 60%"></div>
</div>
```

Add `sg-progress--sm` or `sg-progress--lg` for size. Add `sg-progress--success`, `sg-progress--error`, `sg-progress--warning` for status colors.

## JavaScript API

| Method | Description |
|--------|-------------|
| `Singular.init()` | Re-initialize all components (call after adding HTML dynamically) |
| `Singular.theme.toggle()` | Toggle between light and dark mode |
| `Singular.theme.set('dark')` | Set specific theme |
| `Singular.theme.get()` | Get current theme |
| `Singular.dialogue.open(id)` | Open a dialogue by element ID |
| `Singular.dialogue.close(id)` | Close a dialogue |
| `Singular.bottomSheet.open(id)` | Open a bottom sheet |
| `Singular.bottomSheet.close(id)` | Close a bottom sheet |
| `Singular.snackbar.show(opts)` | Show a snackbar notification |
| `Singular.datePicker.render(el)` | Render date picker into an element |
| `Singular.icon(id, size)` | Generate icon SVG HTML string |

## Custom Events

| Event | Emitted by | `e.detail` |
|-------|-----------|-------------|
| `sg:tab-change` | Tabs | `{ value }` |
| `sg:tab-bar-change` | Tab Bar | `{ index }` |
| `sg:select` | Dropdown | `{ value, label }` |
| `sg:chip-change` | Chip Group | `{ values[] }` |
| `sg:control-change` | List Control | `{ selected }` |
| `sg:slider-change` | Slider | `{ value }` |
| `sg:date-change` | Date Picker | `{ date }` |
| `sg:file-added` | File Upload | `{ file }` |
| `sg:page-change` | Pagination | `{ page }` |
| `sg:slide-change` | Carousel | `{ index }` |

## Browser Support

Modern browsers with support for:
- CSS Custom Properties
- CSS Logical Properties
- ES6+ (const, let, arrow functions, template literals)
