# Panel Tweaks

A small GNOME Shell extension with two panel tweaks, each one switchable in the preferences:

- **Keyboard layout indicator in the center box.** GNOME keeps the layout indicator
  (`fr`, `en`…) with the tray icons. With [Dash to Panel](https://github.com/home-sweet-gnome/dash-to-panel),
  where every panel box can be placed freely, this lets you keep the tray on one side and the
  layout indicator next to the system menu: put Dash to Panel's *Center box* on the right.
- **Hide the screen-sharing indicator.** The orange pill shows whenever the screen is shared,
  for instance for the whole length of a GNOME Remote Desktop session, and its stop button
  ends the session on a misclick. Turn this off if you want the reminder for other screen
  shares.

GNOME restores its indicators whenever it rebuilds the panel (unlocking the screen, session
mode changes); the extension re-applies its tweaks right after.

Tested on GNOME Shell 50 (Ubuntu 26.04) with Dash to Panel 74.

## Install

```bash
git clone https://github.com/covaltech/gnome-panel-tweaks.git
cd gnome-panel-tweaks
glib-compile-schemas gnome-panel-tweaks@coval-tech.com/schemas
cp -r gnome-panel-tweaks@coval-tech.com ~/.local/share/gnome-shell/extensions/
```

Log out and back in (GNOME Shell only loads new extensions at login on Wayland), then:

```bash
gnome-extensions enable gnome-panel-tweaks@coval-tech.com
gnome-extensions prefs gnome-panel-tweaks@coval-tech.com   # optional: turn a tweak off
```

## Settings

| Key | Default | Effect |
|---|---|---|
| `move-keyboard-indicator` | `true` | Moves the keyboard layout indicator into the panel's center box |
| `hide-screen-sharing-indicator` | `true` | Hides the screen-sharing indicator and its stop button |

## License

GPL-2.0-or-later, see [LICENSE](LICENSE).
