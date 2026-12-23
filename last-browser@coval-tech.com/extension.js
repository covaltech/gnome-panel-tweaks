// SPDX-License-Identifier: GPL-2.0-or-later
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Shell from 'gi://Shell';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

// Both files are shared with bin/open-in-last-browser.
const CONFIG = GLib.build_filenamev([GLib.get_user_config_dir(), 'last-browser.conf']);
const STATE = GLib.build_filenamev([GLib.get_user_state_dir(), 'last-browser']);

export default class LastBrowserExtension extends Extension {
    enable() {
        this._last = null;
        this._browsers = this._readBrowsers();
        this._focusId = global.display.connect('notify::focus-window', () => this._remember());
        this._remember();
    }

    disable() {
        global.display.disconnect(this._focusId);
        this._focusId = 0;
        this._browsers = null;
        this._last = null;
    }

    // The part before the "=" of each line: a desktop file's name, without ".desktop".
    _readBrowsers() {
        try {
            const [, bytes] = GLib.file_get_contents(CONFIG);
            return new TextDecoder().decode(bytes).split('\n')
                .filter(line => !line.trim().startsWith('#') && line.includes('='))
                .map(line => line.split('=')[0].trim());
        } catch (e) {
            console.error(`last-browser: ${CONFIG} cannot be read: ${e.message}`);
            return [];
        }
    }

    _remember() {
        const window = global.display.focus_window;
        if (!window)
            return;
        const app = Shell.WindowTracker.get_default().get_window_app(window);
        const names = [app?.get_id()?.replace(/\.desktop$/, ''), window.get_wm_class()];
        const browser = this._browsers.find(id => names.includes(id));
        if (!browser || browser === this._last)
            return;
        try {
            GLib.mkdir_with_parents(GLib.path_get_dirname(STATE), 0o700);
            Gio.File.new_for_path(STATE).replace_contents(
                new TextEncoder().encode(browser), null, false, Gio.FileCreateFlags.NONE, null);
            this._last = browser;
        } catch (e) {
            console.error(`last-browser: ${STATE} cannot be written: ${e.message}`);
        }
    }
}
