# DriveMemo - Changelog

## 0.60.0 (2026-12-24)

- Sticky mode: put the main window away and keep notes on the screen as sticky notes, with colors, pin, opacity, sticking to the desktop, roll-up and a ring menu at the screen edge (switch any time with the sticky note button in the top row or Win+Alt+P)
- Reminders: get reminded of a note at a set date and time, repeating if you like (right-click in the list → Reminder, or type /reminder)
- Today (Ctrl+Shift+T): today's reminders and unchecked boxes from all notes in one window, ready to check off
- Backlinks: see which notes link to this one under 'Links n' at the bottom; links follow when you rename a note, and pointing at a link previews the note
- Note graph (Ctrl+Shift+M): see linked notes as a picture and drag to link more; dropping the + button on another note adds a link too
- Printing: preview and print notes with formatting, tables and pictures (Ctrl+Alt+P); PDFs show how each page sits on the paper first
- Duplicate notes and folders (Ctrl+D), tag suggestions, drag links or text in from the web, and paste with source (Ctrl+Alt+V)
- Four more languages: Simplified Chinese, Japanese, Spanish and Russian (Settings → Language)
- Select several notes and drag them together to reorder; the list scrolls smoothly while you hold at its edge
- Smoother middle-click, list and Markdown scrolling, and pictures you aren't viewing are released from memory
- Text now fills the full window width (for a centered column, set Text width to 680 in Settings → Editor)
- The pin on floating windows cycles through normal, always on top and stuck to the desktop
- Fixed: formatting that couldn't be cleared on checkbox lines, Ctrl+wheel text size stuck between 90 and 110%, and an oversized right-click menu on pictures

## 0.58.1 (2026-12-23)

- Fixed: an extra 'conflict' note, a copy or with mixed-up text, could appear on its own while you were the only one editing (on Google Drive, when a note was saved twice within a few seconds). Text edited on another PC is still kept separately as before.

## 0.58.0 (2026-12-23)

- Left pane: all notes, notes edited today, to-dos, notes outside folders and notes with attachments gather by themselves, with favorites and folders in one place (on by default; the button left of the search box or Ctrl+Shift+E turns it on or off for all your PCs)
- Everything still works with the left pane off: a favorites row above the list, and View → Quick Lists
- Drop several folders on another folder to move just their notes and remove the dragged folders (Shift moves the folders themselves); the number beside a folder shows notes directly inside / including subfolders
- Dragging notes to another folder asks whether to move or copy them (set always move or always copy in Settings → List)
- Hold Ctrl and drag in the list to select several notes with a box
- Drop files from Explorer on a folder to put them straight into it
- When deleting a favorite note you can choose to remove it from favorites only
- Clicking a folder row only selects it; click again or use the arrow to open or close it
- Turning the pane on and off, opening folders, moving notes, and the zoom, font, line spacing and calendar popups now move smoothly
- Ctrl+Z / Ctrl+Y also undo and redo turning the left pane on or off and changing its width
- Fixed occasional stutter when scrolling the editor and the Markdown view
- Double-click the floating notes button to bring all floating windows to the front; fixed floating windows being covered by other programs after closing a prompt
- Fixed one picture sometimes not showing in the note when attaching several at once

## 0.57.1 (2026-12-23)

- Fixed a freeze after changing the data folder while the cloud was still downloading files (you now see the progress and can cancel)
- Fixed a possible 'not responding' at startup when the cloud is slow (the window opens first and your notes fill in once they are ready)

## 0.57.0 (2026-12-22)

- A refreshed main window: the menu row doubles as the title bar, toolbar buttons are icons, and text sits in a comfortable centered column (change the width in Settings)
- The note list shows preview lines, 'minutes ago', and badges for pictures, PDFs and documents (the button by the search box switches between 1 line, 2 lines and off)
- Folders can have colors and be pinned to the top, and several folders can be selected and moved, colored or pinned at once
- What you do in the list (creating, renaming and moving folders, colors, pins, marks, moving to the Trash and more) can be undone with Ctrl+Z / Ctrl+Y, and so can moving or resizing windows
- Attachments undo too: Ctrl+Z takes the picture out of the text, once more removes the attached file (to the Trash)
- New favorite marks: heart, flag, check, exclamation and question mark (right-click the mark to pick one; other PCs show them once they are on 0.57 too)
- Pictures added in File Explorer to the attachment folder of an open note appear in the note by themselves, and disappear from it when deleted there
- New animation setting: On / Follow Windows / Off (Settings → Theme)
- Clicking the main window no longer brings pop-up notes to the front (you can turn the old behavior back on)
- Ctrl+W closes a pop-up note back to the list, and minimizes the main window
- Faster: notes are saved in the background, and list scrolling, switching notes, the Settings window and restoring the app are smoother
- Safer saving: text kept on this PC while the sync folder is offline and edits from other PCs no longer overwrite each other
- The secondary backup no longer stops at an attachment folder it cannot read and finishes the rest

## 0.56.1 (2026-12-17)

- No longer reports a brief freeze right after starting Windows or waking from sleep as an error (it was waiting for Windows to get the screen ready; now only noted in the log)

## 0.56.0 (2026-12-12)

- Text color and highlight color: select text, then Format → Text Color / Highlight Color, or use the color buttons on the top bar (only the selection changes; Ctrl+Shift+C / Ctrl+Shift+H reuse the last color)
- A color picker (color wheel and hex code) and up to 10 saved colors, shared by all your PCs
- Note colors: right-click a note → Note Color (a color strip in the list); type color:red in the search box to show only those notes
- Korean initial-consonant search (ㅎㄱㄷ finds 홍길동), and English typed on the Korean layout is found too
- Saved and recent searches: earlier searches appear under the search box as you type; funnel → Save This Search (shared by all PCs)
- Paste as plain text (Ctrl+Shift+V)
- Arrange popup windows side by side (Ctrl+Alt+A or the Popup Notes menu): this monitor or all monitors, undo right away with Ctrl+Z
- Right double-click a note in the list to open it with your saved window layout; the list's right-click menu is grouped by kind
- Formatting marks (** and {red} etc.) are now hidden even on the caret line by default; hold the left Alt key to peek at them
- All right-click menus use the new look (drag the handle at the top to move one, and it remembers the spot); menu bar menus open on hover
- Safer saving: notes are written to a temporary file first and then swapped in, and settings changed on two PCs are merged key by key instead of overwritten
- 'Floating notes' are now called 'popup notes' in Korean, a shorter connection button, fixed a freeze while checking real files changed on other PCs, and many other fixes

## 0.55.0 (2026-12-10)

- / insert menu: type / at the start of a line to insert a checkbox, heading, table, date, link or template (keep typing to narrow it, / Enter repeats the last one, Esc keeps a plain /) — at first a faint hint shows on empty lines
- Command palette (Ctrl+Shift+P): find any menu or right-click command by name and run it
- Back and Forward (Alt+← →, mouse side buttons): move between the notes you just viewed, like a browser
- Outline pane (Ctrl+Shift+O): the note's # headings on the right; click one to jump there
- #tags and [[note links]]: click #word to search that tag, click [[title]] to open that note (typing [[ opens a picker)
- Search filters: folder:name · mark: · has:attach · #tag · -exclude — or pick them from the funnel button. Results found inside attached documents show where, e.g. 'PDF p. 27'
- More in Replace (Ctrl+H): whole word, regex, a preview before replacing, and common fixes (remove blank lines, join lines copied from a PDF, etc.)
- Select occurrences: Alt+J adds the next one, Ctrl+Shift+L selects all — then type to change them all at once
- Template fields: names like {customer} in a template are asked for before inserting
- Show whitespace (Ctrl+Shift+8), and export to Markdown or HTML (Save As)
- The secondary backup keeps earlier versions of each note by date, and you can restore one from the note's right-click menu (30 days)
- Changes from other PCs are read in the background, so large incoming notes no longer freeze the window, and titles, folders and marks changed on two PCs at once are merged
- Right-click a picture or GIF → Copy Image, monitor info in error reports, smoother text in search boxes, and many other fixes

## 0.54.1 (2026-12-04)

- Fixed a long freeze when opening the font list in Settings on PCs with many fonts

## 0.54.0 (2026-12-02)

- Besides Google Drive, you can now sync through OneDrive, Dropbox, iCloud, Synology, MEGA or Naver MYBOX folders
- On first run you choose the main sync folder and the secondary backup separately (also in Change Data Folder)
- The secondary backup folder is now set per PC (the same NAS can have a different path on each PC)
- The connection status at the right of the menu bar is more accurate — it also shows when the cloud app isn't running or the backup is failing
- You can change the data folder right from the Sync Status window
- Animated GIFs now play inside the editor and in the image viewer
- Attaching a picture shows it in the note right away, and deleting the attachment removes it too (can be turned off in Settings)
- The editor's right-click menu no longer flashes
- Matching bracket highlights now fit the character size
- Fixed freezes when opening notes with many pictures and when following source files
- Fixed an error when typing special characters on an [Attachment] line
- Fixed the status bar font button text touching its border on monitors with a different scale (e.g. 150%)
- Notes and backups from the previous data folder no longer get mixed in when you change the data folder

## 0.53.0 (2026-12-01)

- Much easier editing: fold under # headings (▾, Ctrl+Shift+[), line numbers, word wrap off, focus mode (F11), go to line (Ctrl+G), word count (Ctrl+Shift+G)
- Column block selection: Alt+drag, or F4 like Hangul (F4 twice locks it until Esc, Ctrl+Alt+drag adds more boxes) — typing or deleting goes into every line
- Smart brackets and quotes: typing ( gives (), the closer is stepped over, an empty pair goes with one Backspace, and Enter at the end of an unclosed line closes it
- Matching brackets are highlighted (Delete before one removes the pair, right-click → Remove Brackets), and so is the same word (F3 / Shift+F3 for next / previous)
- Wrap the selection (type * ( [ with text selected), insert links (Ctrl+K, or paste an address over selected text), change case (Ctrl+Shift+U), jump by paragraph (Ctrl+↑↓)
- > quotes show a side bar and --- a divider line · Character map (Ctrl+F10, a symbol table like Hangul + the emoji panel)
- Auto-capitalize English sentences · fixing words typed in the wrong Korean/English mode now also works mid-word, over a selection and in column blocks (with a button to convert undone words again)
- Attached pictures show right under their line in the editor · the image viewer zooms and pans smoothly on the graphics card (up to 120Hz monitors)
- Checklists: checking a header checks the items under it · checked items move to the bottom (setting; unchecking puts them back) · tip bubbles for list tricks
- Note list: click the 📌 to pin or unpin, and hover the icons before a title for a short hint · double-click the character count in the status bar for word count
- The editing settings are split into five pages: Editor, Formatting, Typing, Lists & Checkboxes, Selection Buttons
- Fixes: search inside a PDF in a floating window, a freeze after Ctrl+Z, the error report window cut off on monitors with a different scale, tip bubbles flickering, and notes with many pictures stuttering

## 0.52.1 (2026-11-30)

- Formatting fixes: italic now works on highlighted or struck-through text, and stacked formats no longer get their marks tangled
- Clear Formatting removes all stacked formats in one go
- Pressing the same format button (B and so on) again removes it, even across several lines or mixed with other formats (it used to add the marks again)
- Applying a format, heading, checkbox, bullet or text size to part of several lines keeps exactly that selection (it used to select whole lines)
- Bold and italic now apply properly even when the selection starts in the middle of a word or next to a symbol

