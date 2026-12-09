---
"@bloopy/ui": minor
---

Add the desktop navigation parts. `Sidebar` is a side panel that collapses to icons on a wide screen and slides in from the start side as a sheet on a phone. `CommandPalette` searches for any action, with groups, an empty state, and keyboard hints, in a dialog on a desktop and a bottom sheet on a phone. `NavigationMenu` gives a site header pressable triggers and springy panels of links. `Menubar` and `ContextMenu` open menus with the look of `Menu`, and a long press opens a context menu on a touch screen. `Breadcrumb` shows the trail of pages, with a menu for a long middle and separators that mirror right to left. `Kbd` and `KbdGroup` show keys and shortcuts. `menu.tsx` now exports `MenuDropdown` and `menuPopupStyles`, which the new menus share.
