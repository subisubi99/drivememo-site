# DriveMemo - 更新日志

## 0.60.0 (2026-12-24)

- 便利贴模式：收起主窗口，把笔记像便利贴一样贴在屏幕上。支持颜色、图钉、透明度、贴在桌面上、卷起，屏幕边缘还有环形菜单（用顶部一行的便利贴按钮或 Win+Alt+P 随时切换）
- 提醒：在设定的日期和时间提醒你某条笔记，也可以重复（在列表中右键单击 → 提醒，或输入 /reminder）
- 今日 (Ctrl+Shift+T)：在一个窗口里查看今天的提醒和所有笔记中未勾选的复选框，并直接勾选
- 反向链接：在底部的“链接 n”中查看哪些笔记链接到这条笔记；重命名笔记后链接会自动更新，鼠标指向链接可预览该笔记
- 笔记关系图 (Ctrl+Shift+M)：以图形查看相互链接的笔记，拖动即可建立新链接；把 + 按钮拖到另一条笔记上也会添加链接
- 打印：连同格式、表格和图片一起预览并打印笔记 (Ctrl+Alt+P)；PDF 也会先显示每页在纸上的位置
- 复制笔记和文件夹 (Ctrl+D)、标签建议、从网页拖入链接或文字，以及连同来源粘贴 (Ctrl+Alt+V)
- 新增四种界面语言：简体中文、日语、西班牙语和俄语（设置 → 语言）
- 选中多条笔记后可一起拖动调整顺序；拖到列表边缘停住时，列表会平滑滚动
- 中键滚动、列表和 Markdown 视图的滚动更加流畅，未在查看的图片会从内存中释放
- 文字现在会占满整个窗口宽度（想要居中栏，请在 设置 → 编辑器 中把“文字宽度”设为 680）
- 浮动窗口的图钉每次单击依次切换：普通、窗口置顶、贴在桌面上
- 修复：带复选框的行无法清除格式、Ctrl+滚轮调整文字大小时只在 90% 到 110% 之间变化，以及图片右键菜单过大的问题

## 0.58.1 (2026-12-23)

- 修复：只有你一个人在编辑时，也会自动多出一条内容相同或文字混杂的“冲突”笔记（在 Google 云端硬盘上，几秒内保存同一条笔记两次时会出现）。在另一台电脑上编辑的内容仍会像以前一样单独保留。

## 0.58.0 (2026-12-23)

- 左侧栏：所有笔记、今天编辑的笔记、待办、文件夹外的笔记和带附件的笔记会自动归集，收藏和文件夹也集中在一处（默认开启；用搜索框左侧的按钮或 Ctrl+Shift+E 可在所有电脑上同时开关）
- 关闭左侧栏后功能照常可用：列表上方的收藏行，以及 查看 → 快捷列表
- 把多个文件夹拖到另一个文件夹上，只会移动其中的笔记并删除被拖动的文件夹（按住 Shift 则移动文件夹本身）；文件夹旁的数字表示直接包含的笔记数 / 含子文件夹的笔记数
- 把笔记拖到另一个文件夹时，会询问是移动还是复制（可在 设置 → 列表 中设为始终移动或始终复制）
- 在列表中按住 Ctrl 拖动，可框选多条笔记
- 把资源管理器中的文件拖到文件夹上，即可直接放入该文件夹
- 删除收藏的笔记时，可以选择仅从收藏中移除
- 单击文件夹行只会选中它；再次单击或使用箭头即可展开或折叠
- 开关左侧栏、展开文件夹、移动笔记，以及缩放、字体、行距和日历弹窗，现在都有平滑动画
- 开关左侧栏和调整其宽度也可以用 Ctrl+Z / Ctrl+Y 撤销和重做
- 修复编辑器和 Markdown 视图滚动时偶尔卡顿的问题
- 双击浮动笔记按钮可把所有浮动窗口移到最前；修复关闭提示窗口后浮动窗口被其他程序遮住的问题
- 修复一次附加多张图片时，有时会有一张不在笔记中显示的问题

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

