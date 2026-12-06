# Color palette generator: interaction spec

## How to use this

The design files show how every state looks. This shows how the interface moves between them: what triggers each change, how long it takes, and what happens for keyboard and screen reader users. The videos in `behaviour/` show the same thing playing.

Anything under **Specified** is part of the design. Anything under **Ideas to try** is optional, outside the brief, for when you want to go further.

## Motion tokens

| Token | Value | Used for |
|---|---|---|
| `fast` | 120ms | The delay before a tooltip shows |
| `base` | 220ms | Hover, press and selection changes, the toast, tooltips |
| `slow` | 380ms | New colors arriving: the pour, and the sample page's cross-fade |
| `standard` | cubic-bezier(0.4, 0, 0.2, 1) | Every transition in the design |

A few timings aren't motion: the copy tick holds for 1.2s, the toast for 1.6s, and the Copy palette menu stays open 600ms after a choice so the tick can be seen. Each well's pour starts 60ms after the one before.

With reduced motion on, nothing moves. Every duration and delay is 0, so states change in a single frame. Use no transition at all rather than a very short one: even a short one paints the old color for a frame, so a new hex code could show in the old ink.

## Specified

In the order a user meets them.

### Generate and the pour

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Generate is pressed, or Space, with at least one well unlocked | old colors → new colors in every unlocked well | `slow` per well, 60ms stagger | `standard` | Each new color wipes in from the well's top edge down. Wells start in order, left to right with columns and top to bottom with rows, counting only wells whose color changes. Five changing wells take 620ms in all |
| The wiping edge reaches the middle of a well's hex code | old code and ink → new code and ink | Instant | None | The code never sits on a color it wasn't chosen for. On desktop that's near the end of the pour, on phones and tablets about halfway |
| The same moment, on that well's Lock | old ink → new ink | `base` | `standard` | Lock's outline, icon and word follow the hex code's ink |
| Generate is pressed with all five wells locked | nothing changes | None | None | The toast says "All five colours are locked. Unlock one to get new colours." with the error icon |
| Pointer over Generate | rest → hover | `base` | `standard` | A 2px ink ring appears 2px outside the button |
| Generate is pressed | hover → pressed | `base` | `standard` | An inset ring sinks the button. The fill and label stay, so it never reads as disabled |

A locked well never moves, fades or pours. The logo's five dots take the new colors as the pour starts. They show from 768 wide in portrait and from 760 in landscape. Below those widths the header shows the wordmark alone.

Switching each hex code once its new color has landed meets the brief. Timing the switch to the moment the wiping edge passes the code is polish.

The first locked color anchors the harmony: the next Generate builds the other colors around its hue.

**Keyboard:** Space makes new colors from anywhere on the page, except when focus is on a button or link, where Space presses that control as usual. After a mouse click a button doesn't keep focus, so the next Space still makes new colors. Holding Space down generates once, not repeatedly.
**Screen reader:** the new colors are announced politely: "New colours: #EEE8DF, #D8A38C, #B6363F, #87294D, #551B45." When some are locked, it adds the count: " 2 locked."

### Lock

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Lock is pressed | unlocked → locked | `base` | `standard` | The fill appears in the label color and the text takes the other label color. The padlock closes and "Lock" becomes "Locked" at once, where the word shows |
| Lock is pressed again | locked → unlocked | `base` | `standard` | The reverse |
| Pointer over an unlocked Lock | rest → hover | `base` | `standard` | The label color fills it at 15%. The padlock closes at once, previewing the next state |
| Pointer over a locked Lock | locked → hover | Instant | None | The padlock opens, previewing the next state. The fill stays |

Hover previews are for a mouse only. A tap never leaves a locked Lock showing an open padlock.

**Keyboard:** Tab reaches each well's Lock, then its hex code, from the first well to the last. Enter or Space toggles Lock.
**Screen reader:** Lock is a toggle button named after its color ("Lock #87294D"), and announces pressed or not pressed.

### Copy a color

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Pointer over a hex code or its copy icon | rest → hover | `base` | `standard` | The code underlines at once, and a circle in the label color at 15% fades in behind the icon |
| The code or icon is pressed and the copy works | copy icon → tick | Instant, held 1.2s | None | The code stays where it is. The toast says "Copied #87294D" |
| 1.2s later | tick → copy icon | Instant | None | |
| The clipboard refuses | nothing changes on the well | None | None | No tick. The toast says "Couldn't copy #87294D. Try again." with the error icon |

The code and its icon are one control. On the Preview strip the code alone copies its color.

**Keyboard:** the hex code takes focus; Enter or Space copies. The icon isn't a separate stop.
**Screen reader:** the button is named "Copy #87294D". The toast's message is announced politely.

### Toast

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| A copy, a failed copy, or Generate with everything locked | hidden → shown | `base` | `standard` | It slides down 8px as it fades in |
| 1.6s after it appears | shown → hidden | `base` | `standard` | It slides back up 8px as it fades out |
| A new message while one is showing | old message → new message | Instant | None | One toast at a time. The text changes and the 1.6s starts again |

The toast never takes focus and can't be clicked. It sits above any open menu, and moves aside so a menu never covers it. Where it sits at each size is in the design files.

**Screen reader:** every message is announced through a polite live region.

### Palette type

With room for the cells (tablets and up):

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Pointer over a mode that isn't selected | rest → hover | `base` | `standard` | A thin ring appears |
| Pointer over a mode, or focus on one | caption → that mode's preview | Instant | None | The caption shows the mode's name, muted, and its description. On leaving, it returns to the selected mode |
| A mode is picked | old mode selected → new mode selected | `base` | `standard` | The fill and ring move to the new cell. The colors on screen stay as they are |
| The same moment | no hint → waiting | Instant | None | The caption adds "Press Generate to use it" in green |
| The next Generate | waiting → no hint | Instant | None | The hint goes as the pour starts, using the new mode |

On phones, where the modes open from the Palette type button:

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| The Palette type button is tapped | closed → open | Instant | None | The menu opens over the wells and the button wears its open ring |
| A row is tapped | open → closed, new mode selected | Instant | None | The button shows the new mode, and its small label reads "Tap Generate" in green |
| Escape, the button again, or a tap outside the menu | open → closed | Instant | None | A tap outside also reaches whatever it lands on, so tapping Generate closes the menu and makes new colors in one go |
| The next Generate | "Tap Generate" → "Palette type" | Instant | None | |

**Keyboard:** the modes are one radio group, and only the selected mode is in the tab order. The arrow keys move the selection and pick as they go, wrapping from the last to the first. On phones, opening the menu moves focus to the selected row, and closing it returns focus to the button.
**Screen reader:** the group is named "Palette type", and each mode's description is read with it. Picking a mode announces "Complementary picked. Generate to use it."

### Palette and Preview tabs

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| A tab is pressed | Palette ↔ Preview | Instant | None | The wells become a strip above the sample page, or the reverse. Nothing slides |
| The same moment | old tab selected → new tab selected | `base` | `standard` | The fill and ring move to the new tab |
| Pointer over the tab that isn't selected | rest → hover | `base` | `standard` | A thin ring appears |

Locking, copying and Generate all work in Preview. The strip pours exactly as the wells do.

**Keyboard:** the two tabs are one tab list named "View". Left and Right move between them and switch the view as they go. Only the selected tab is in the tab order.

### Sample page

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| New colors arrive | old colors → new colors | `slow` | `standard` | Every fill and text color on the page cross-fades while the strip pours. The roles are worked out again: lightest for the page, darkest for text, and so on |
| The last well in the strip lands | old job labels → new job labels | Instant | None | The labels under the strip (Page, Cards, Buttons, Footer, Text) never name a color that hasn't arrived |

Nothing on the sample page is live. Its links and buttons are a picture of a page, so they don't respond to hover or clicks.

**Screen reader:** the sample page is read as one sentence: "A sample web page in your colours: #EEE8DF for the page, #551B45 for text, #D8A38C for cards, #B6363F for buttons and #87294D for the footer."

### Undo and Redo

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Undo, or Cmd+Z (Ctrl+Z off a Mac) | current colors → the colors before the last Generate | `slow` per well, 60ms stagger | `standard` | The same pour as Generate. Locked wells keep their colors. The mode those colors were made with is selected again, which clears any waiting hint |
| Redo, or Shift+Cmd+Z (Shift+Ctrl+Z) | colors → the next palette forward | `slow` per well, 60ms stagger | `standard` | |
| Generate after an Undo | Redo enabled → disabled | Instant | None | A new palette starts a new history |
| Nothing to undo, or nothing to redo | enabled → disabled | Instant | None | The icon drops to 40%, there's no hover, and the pointer stays an arrow |
| Pointer over an enabled button | rest → hover | `base` | `standard` | A light fill appears |

History keeps the last 50 palettes.

**Keyboard:** both shortcuts work from anywhere except a text field. Disabled buttons drop out of the tab order.
**Screen reader:** the pair is a group named "History". Each step announces "Undone." or "Redone."

### Tooltips

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Pointer rests on Undo, Redo, Dark preview or the icon-only Copy palette, or keyboard focus reaches one | hidden → shown | `base`, after a `fast` delay | `standard` | The delay keeps it from flashing as the pointer passes over |
| The pointer leaves, or focus moves on | shown → hidden | `base`, after a `fast` delay | `standard` | |

Touch screens never show tooltips, and a disabled button has none. Copy palette's tooltip hides while its menu is open. The tooltip is a visual aid only: the button's own name carries the same words for screen readers.

### Copy palette

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Copy palette is pressed | closed → open | Instant | None | The menu or sheet appears, and the button takes its open look |
| Pointer over an option | rest → hover | `base` | `standard` | A light fill appears behind the row |
| An option is chosen and the copy works | option → ticked | Instant | None | The toast says "Copied as CSS variables", "Copied as hex codes" or "Copied a link to this palette" |
| 600ms later | open → closed | Instant | None | The tick clears |
| The clipboard refuses | nothing ticks | None | None | The toast says "Couldn't copy the palette. Try again." and the menu stays open |
| Escape, the button again, or a click outside the menu | open → closed | Instant | None | |

The previews in each row show the colors on screen at the moment the menu opens. CSS variables copies a `:root` block of `--color-1` to `--color-5`, hex codes copies the five codes separated by commas, and the link copies the page's address. The address holds the mode and the five colors and updates with every change, so a refresh keeps the palette and the link opens these exact colors.

**Keyboard:** opening the menu moves focus to its first option, and Tab moves between the three. Closing it returns focus to Copy palette.
**Screen reader:** the button announces expanded or collapsed, and the toast confirms what was copied.

### Dark preview

| Trigger | From → to | Duration | Easing | Notes |
|---|---|---|---|---|
| Dark preview is pressed | light page → dark page | `slow` | `standard` | The sample page cross-fades as the roles reverse: the darkest color becomes the page and the lightest the text |
| The same moment | old job labels → new job labels | Instant | None | |
| The same moment | rest → pressed | `base` | `standard` | The button takes the selected look |
| Pressed again | dark page → light page | `slow` | `standard` | |

It only shows in Preview.

**Keyboard:** Enter or Space toggles it.
**Screen reader:** a toggle button named "Dark preview" that announces pressed or not pressed. The sample page's sentence adds ", set dark".

## Rules that apply everywhere

- **Layout never animates.** Picking a mode, switching tabs and opening a menu change the layout in one frame. Only colors, fills, rings, tooltips and the toast move.
- **Hover is emphasis, never the only way in.** Everything a hover shows is also reachable by touch and keyboard, and touch screens never see a hover state.
- **Locked colors stay still** through Generate, Undo and Redo.
- **Feedback is honest.** A copy that fails never shows a tick or says "Copied".
- **Menus hand focus back.** Every menu returns focus to the button that opened it when it closes.
- **One live region** carries every announcement, politely, so nothing interrupts what a screen reader is already saying.
- **Every enabled control shows the pointer cursor.** A disabled one keeps the arrow.

## Behaviour videos

Each video comes in two sizes: `-desktop.mp4` at 1440 wide and `-mobile.mp4` at 375. On desktop, Generate is pressed with the button first and then with Space.

| Video | Shows |
|---|---|
| `behaviour/generate-and-lock` | New colors pouring in, two colors locked and staying still while the rest change, then all five locked and the toast saying so |
| `behaviour/palette-type` | Previewing modes in the caption by pointing at them (desktop), picking one, the waiting hint, and Generate using the new mode. On mobile, the Palette type menu and "Tap Generate" |
| `behaviour/copy-color` | Pointing at a hex code, a copy the clipboard refuses, then copies that work, with the tick and the toast |
| `behaviour/preview` | The Preview tab: the strip pouring while the sample page cross-fades, the job labels landing after the pour, and a color locked in the strip that changes job when the colors around it change |
| `behaviour/undo-redo` | The Undo tooltip (desktop), stepping back and forward through history with the buttons and, on desktop, the shortcuts, the mode returning with its palette, and Generate clearing Redo |
| `behaviour/copy-palette` | The Copy palette menu, copying as CSS variables and as hex codes, the tick, the toast and the menu closing |
| `behaviour/dark-preview` | Dark preview turning on and off, and new colors arriving on the dark page |

## Ideas to try

Optional. None of these is in the design, and none is needed to complete the challenge. Each one notes how far it stretches the level.

- **Tint and shade scales.** Expand each color into a 50 to 950 scale and export it as CSS custom properties or a Tailwind `@theme` block. *Stretch: medium.* Nothing moves, so reduced motion changes nothing.
- **Fix contrast in one click.** When a text pair fails WCAG AA, nudge that color's lightness until it passes, and announce the new hex code. *Stretch: medium.* With reduced motion: the color swaps in place, as it does for Generate.
- **An app dashboard in Preview.** Add a second sample beside the landing page, with a sidebar, stat cards and a table, to test the palette in denser UI. *Stretch: large.* With reduced motion: switching samples happens at once, like switching tabs.
- **A palette from a photo.** Sample the pixels of an uploaded photo on a canvas, group similar colors, and pour the five results into the wells. *Stretch: medium to large.* With reduced motion: the colors swap in place.
- **A DESIGN.md for a coding agent.** Generate a DESIGN.md from the palette with each color's role, the text pairs that pass contrast, and the light and dark mappings, plus the tint and shade scales if you've built them. *Stretch: medium.* Nothing moves, so reduced motion changes nothing.
- **Accounts and saved palettes.** Let users sign up and save their favorite palettes, so they can come back to them on any device. This turns the project full-stack, with auth, a database and an API. *Stretch: large.* Nothing new moves, so reduced motion changes nothing.
