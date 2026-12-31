# عيادتي بلس — نموذج الشاشات (Clinico direction)

A clickable prototype of the clinic system's screens, built to the direction Salem picked off the
reference board. No framework, no build step, no dependencies: three static files.

Open `index.html`. On a phone it fills the screen; on a laptop it stays a 430px column.

## Two products, one set of parts

The switcher in the top bar (استقبال / دكتور) changes the role, and the role changes the product:
same rows, same hairlines, same type, different screens and a different tab bar.

**Reception** — الاستقبال · الملف · الفلوس

- **الاستقبال** the day's queue: every appointment, its state, its amount, the day's takings.
- **الملف** the patient file with phone, national id, address, visits and invoices. No diagnosis detail.
- **الفلوس** invoices, expenses, doctor shares, and the close-day total.

**Doctor** — النهاردة · الملف · الزيارة · نصيبي

- **النهاردة** a worklist, not a queue: the patient in the room first with his allergy and last
  reading, then who is next, then who is done with the diagnosis on the row. No money anywhere.
- **الملف** the same file with the clinical side up front and the invoices gone.
- **الزيارة** one consultation as a stack of collapsible rows, opening on the patient you came from.
- **نصيبي** his own share, not the clinic's money.

Every screen carries the same patient strip in the same position, including the two home screens,
where it carries the day's summary instead of a patient.

Data is the clinic system's own demo seed: Nour Clinic (عيادة النور), د. سارة أحمد cardiology at 350,
د. عمر خالد dermatology at 250, follow-up at 175, INV-2026-xxxx invoice numbering, and the same
patients with their allergies (أحمد مصطفى — penicillin, محمود علي — aspirin/NSAIDs).

## Design tokens

Copy these into the real frontend unchanged.

### Colour

| token | hex | use |
|---|---|---|
| `--ink` | `#15181C` | names, numbers, headings |
| `--ink-2` | `#4A5057` | secondary text, values |
| `--ink-3` | `#767D85` | meta lines, column heads, units |
| `--ink-4` | `#A3A9B0` | done, cancelled, placeholders |
| `--rule` | `#DDE1E5` | section hairline |
| `--rule-soft` | `#EEF1F3` | row hairline |
| `--paper` | `#FFFFFF` | surface |
| `--paper-2` | `#F7F8F9` | page ground, table head |
| `--accent` | `#146B5F` | the only colour: active nav, one action, one marker |
| `--accent-ink` | `#0E4F46` | pressed state |

There is no second colour and no tint. Status is a word, never a colour. The accent budget is three
uses per screen and it is spent as: the active nav item, the screen's one primary action, and one 2px
leading marker on the row that matters (the patient in the room, the open invoices, the unsaved visit).

### Type

`-apple-system, BlinkMacSystemFont, "SF Arabic", "Segoe UI", Tahoma, Arial, sans-serif`
with `font-variant-numeric: tabular-nums`.

| token | size | use |
|---|---|---|
| `--t-micro` | 10px | latin micro-labels only |
| `--t-meta` | 11px | meta lines, column heads, status words, units |
| `--t-row` | 12.5px | table rows |
| `--t-base` | 13px | body |
| `--t-sec` | 14px | section titles |
| `--t-title` | 16px | screen title, patient name |
| `--t-num` | 20px | totals, vitals |
| `--t-kpi` | 25px | KPI figures |

Weights: 400 body, 500 row names and figures, 600 headings and the active tab. Line height 1.45.
No letter-spacing on Arabic.

### Spacing

4px base: `4 · 8 · 12 · 16 · 24 · 32`.
Row height 46px, two-line row 52px, section header 42px, tab bar 48px, clinic bar 44px,
patient strip 52px. Screen padding is 12px inline, never 16.

### Rules that carry the look

1. No cards, no shadows, no rounded corners anywhere (`border-radius: 0` globally). Separation is a
   1px hairline and 12px of space, nothing else.
2. The patient strip is sticky, 52px, and holds a bold name plus one 11px grey line: sex · age · file
   number · doctor · last visit.
3. Numbers are tabular and end-aligned in their column; the unit lives in the column head or the KPI
   label, never in the cell.
4. Status is a word in grey or black: محجوز · وصل · عند الدكتور · خلص · ملغي.
5. Nothing is centred except the tab labels. Everything else starts at the leading edge.
6. A role sees its own product: the doctor's screens carry no invoices, the receptionist's carry no
   diagnosis.

## What this is not

A prototype. No backend, no auth, no data that persists past a refresh. It is the design and the
interaction of these screens, to be adopted into the real React frontend.
