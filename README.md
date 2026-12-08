# Hover Dropdown Animation UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.2-second video.

## Video-matched UI
- Heading: HOVER DROPDOWN ANIMATION UI UPGRADE
- Basic Hover Dropdown: My Workspace trigger and Dashboard, My Projects, Settings, Logout menu
- Premium Hover Dropdown: green workspace icon, My Workspace title, Manage your space subtitle and animated chevron
- Premium menu rows: Dashboard / Your overview; My Projects / Manage your work; Settings / Customize preferences; Logout
- Premium icons, soft green hover row, divider above Logout, rounded white surfaces and subtle shadows

## Interactions
- Hover opens/closes menus on pointer devices.
- Click toggles menus for touch devices.
- Escape closes an open menu; ArrowDown from the trigger focuses the first menu item.
- Clicking a menu item closes the menu and displays a selection status message.
- `aria-expanded` updates with the menu state.

## Run
Open `index.html` or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000

## Source fidelity
The title, labels, menu entries, visible visual states and hover-dropdown behavior are taken from the video. The tiny code panels are not legible enough for a complete original-source transcription; the HTML/CSS/JS here reconstruct the demonstrated UI and interactions as a complete runnable project.
