---
name: Harrisons Sabah Sales Order Ledger
description: HARUI staff screen for branch sales orders.
colors:
  primary: "#0F172A"
  onPrimary: "#FFFFFF"
  secondary: "#334155"
  accent: "#0369A1"
  onAccent: "#FFFFFF"
  background: "#F8FAFC"
  foreground: "#020617"
  card: "#FFFFFF"
  muted: "#E8ECF1"
  mutedForeground: "#475569"
  border: "#E2E8F0"
  destructive: "#DC2626"
  onDestructive: "#FFFFFF"
  ring: "#0F172A"
typography:
  title:
    fontFamily: "Fira Sans, Segoe UI, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Fira Sans, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
  label:
    fontFamily: "Fira Sans, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
  code:
    fontFamily: "Fira Code, ui-monospace, monospace"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: "4px"
  cell: "0"
spacing:
  xs: "2px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  "2xl": "24px"
  "3xl": "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.onAccent}"
    rounded: "{rounded.control}"
    height: "2.6rem"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.control}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.onDestructive}"
    rounded: "{rounded.control}"
    height: "2.6rem"
  nav-current:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.onAccent}"
    rounded: "{rounded.control}"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
    height: "2.6rem"
  banner:
    backgroundColor: "{colors.card}"
    textColor: "{colors.destructive}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.6rem"
---

# Design System: Harrisons Sabah Sales Order Ledger

## Overview

Staff screens use the locked HARUI preset. The page is light, flat, and dense. One title and one sentence open a screen. One blue fill is the action. Navy is text. Red is an error or a destructive action, and the words stay with the color.

The branch list, item and sales group switch, filters, order lines, people assignment, adoption tables, and sign-in keep their current jobs. This record covers presentation only.

**Key Characteristics:**

- Page ground `#F8FAFC`, white table heads and dialogs
- Fira Sans for titles, body, labels, and buttons
- Fira Code for codes, IDs, and numeric columns
- One action fill, `#0369A1`, with white text
- 4px radius on controls, fields, banners, and dialogs
- Square table cells, sticky heads, and a 2px blue rule under the head
- A fixed release bar: copyright on the left, version on the right
- Page waits use a faded full-screen overlay with a spinning brand mark
- One shadow, on a dialog only

## Colors

Set on `:root`.

- **Ink** (`#0F172A`): Titles and the focus ring.
- **Body** (`#020617`): Order lines and other body text.
- **Secondary** (`#334155`): The supporting sentence.
- **Action** (`#0369A1`): The one button fill, the current nav item, and the rule under table heads. Text on that fill is white.
- **Page** (`#F8FAFC`): The screen behind the work.
- **Sheet** (`#FFFFFF`): Table heads, fields, dialogs, and the error banner ground.
- **Quiet fill** (`#E8ECF1`): A muted fill when a screen needs one. This app does not show an environment note.
- **Labels** (`#475569`): Field labels, empty states, and secondary lines.
- **Border** (`#E2E8F0`): Idle borders and row rules.
- **Destructive** (`#DC2626`): Error text and border, and the Delete action. Text on a destructive fill is white.

A past requested ship date stays in body ink at weight 600. The existing “past ship” words carry that meaning. Red is not used for it.

## Typography

**Text font:** Fira Sans 400, 500, and 600.
**Code font:** Fira Code 400, 500, and 600.

Root size is 15px. Line height is 1.4.

- **Title** (Fira Sans 600, 2rem, letter-spacing -0.03em): The one screen title. The supporting sentence is at most 70 characters of measure.
- **Column head** (Fira Sans 600, 0.72rem, letter-spacing 0.04em, uppercase): Table heads.
- **Code** (Fira Code): Site codes, group ids, order and account ids, the sign-in code, and numeric columns. Amounts and counts use tabular figures. Page titles stay in Fira Sans.

## Layout

Working copy sits in `min(72rem, 100%)`. Regions stack with a 1.1rem gap. A screen uses only the regions it has:

1. Mast. One title and one sentence.
2. Environment note. Omitted. This app has no non-production banner.
3. One filter row.
4. One result region. The order list keeps the group rail beside the table on a wide screen. The table is not wrapped in a card.
5. Footing, when the result has lines.
6. Release bar, fixed to the bottom. Copyright on the left. Version on the right. Page padding keeps the last row above the bar.

The branch column stays a sticky rail. The current branch, People, and Adoption use the action fill, white text, and `aria-current="page"`. Below 860px that rail becomes a horizontal scroller, and a wide table scrolls sideways. Rows are not restacked into cards.

## Controls

One primary button in a region. Blue fill, white text, no border, 4px radius, minimum height 2.6rem. Disabled at opacity 0.55. Apply, sign-in, Save, Add, and Export workbook use that fill. Sign out, Release notes, and “Use a different email” are transparent, blue, and underlined. Delete uses the destructive fill.

Fields have a 1px border, 4px radius, and the label above. Focus is `outline: 2px solid var(--color-ring)` with a 2px offset.

Tables are full width. Heads stick on white. A 2px action rule sits under the head. Numbers are right-aligned. A wide table scrolls sideways.

Errors keep the real message in a banner: white ground, 1px destructive border, destructive text.

Motion is color, opacity, and transform only, under 200ms. It is removed when `prefers-reduced-motion: reduce`. Working screens stay flat. A dialog may use one shadow.

## Do's and Don'ts

### Do:

- **Do** keep one title and one sentence in the mast.
- **Do** use Fira Sans for reading text and Fira Code for codes, IDs, and numbers.
- **Do** use `#0369A1` as the only action fill.
- **Do** keep the current nav item on that fill with white text.
- **Do** keep a wide table in a horizontal scroller.
- **Do** pair red with the words in an error, or with Delete.
- **Do** use the spinning brand-mark overlay for page-level loads.

### Don't:

- **Don't** add a second button color, a dark theme, a gradient, or a marketing hero.
- **Don't** use red for a late ship date.
- **Don't** put a card around the order table.
- **Don't** restack table rows into cards.
- **Don't** add a shadow on a working screen.
- **Don't** use emoji as controls.
- **Don't** leave full-page waits as plain “Loading…” text.
