# GNOME Shell tweaks

Two small GNOME Shell extensions, to install together or apart:

- [Panel Tweaks](#panel-tweaks): the keyboard layout indicator where you want it, no
  screen-sharing indicator, and a red dot on the apps that have notifications.
- [Last Browser](#last-browser): links open in the browser you used last.

Tested on GNOME Shell 50 (Ubuntu 26.04).

## Panel Tweaks

Three panel tweaks, the first two switchable in the preferences:

- **Keyboard layout indicator in the center box.** GNOME keeps the layout indicator
  (`fr`, `en`…) with the tray icons. With [Dash to Panel](https://github.com/home-sweet-gnome/dash-to-panel),
  where every panel box can be placed freely, this lets you keep the tray on one side and the
  layout indicator next to the system menu: put Dash to Panel's *Center box* on the right.
- **Hide the screen-sharing indicator.** The orange pill shows whenever the screen is shared,
  for instance for the whole length of a GNOME Remote Desktop session, and its stop button
  ends the session on a misclick. Turn this off if you want the reminder for other screen
  shares.
- **Red dot for notifications.** Dash to Panel can show how many notifications an open app
  has; this draws a plain red dot on the icon's corner instead of the number, sized for a
  48 px panel. Dash to Panel's own setting turns it on or off (`progress-show-count`, off by
  default). The dot goes when the app gets the focus or its notifications are dismissed.

GNOME restores its indicators whenever it rebuilds the panel (unlocking the screen, session
mode changes); the extension re-applies its tweaks right after.

Tested with Dash to Panel 74.

### Install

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

### Settings

| Key | Default | Effect |
|---|---|---|
| `move-keyboard-indicator` | `true` | Moves the keyboard layout indicator into the panel's center box |
| `hide-screen-sharing-indicator` | `true` | Hides the screen-sharing indicator and its stop button |

## Last Browser

GNOME opens every link in one default browser. With several browsers, or several instances of
one (work, personal, a client), this opens links in the one that had the focus last.

- The extension writes the name of the last focused browser to `~/.local/state/last-browser`.
  Other windows, installed web apps included, are ignored.
- The script `open-in-last-browser` stands in the default browser's launcher: it reads that
  name and starts the matching command. Without a link, it starts the first browser listed.

### Install

```bash
cp -r last-browser@coval-tech.com ~/.local/share/gnome-shell/extensions/
install -m 755 bin/open-in-last-browser ~/.local/bin/
```

List your browsers in `~/.config/last-browser.conf`, the default one first. The name is the one
of the desktop file, without `.desktop`:

```ini
brave-browser = /usr/bin/brave-browser-stable
brave-client = /usr/bin/brave-browser-stable --user-data-dir=$HOME/.config/brave-client --class=brave-client
firefox = /usr/bin/firefox
```

Then make your default browser's launcher call the script, in a copy of its desktop file. The
default browser itself does not change, so no browser asks to become the default again:

```bash
cp /usr/share/applications/brave-browser.desktop ~/.local/share/applications/
sed -i "s#^Exec=/usr/bin/brave-browser-stable %U#Exec=$HOME/.local/bin/open-in-last-browser %U#" \
  ~/.local/share/applications/brave-browser.desktop
```

Log out and back in, then `gnome-extensions enable last-browser@coval-tech.com`. The list is
read when the extension starts: after a change, turn it off and on again.

## See also

For an emoji panel on Super+; like the one of Windows, use
[Emoji Copy](https://github.com/felipeftn/emoji-copy), with its window location set to the cursor.

## License

GPL-2.0-or-later, see [LICENSE](LICENSE).
