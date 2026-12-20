// SPDX-License-Identifier: GPL-2.0-or-later
import GLib from 'gi://GLib';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

// GNOME puts its indicators back in place on every panel rebuild (unlock, session mode
// change, other extensions rebuilding the panel): re-apply then, and every few seconds as a
// safety net.
const RECHECK_SECONDS = 3;

export default class PanelTweaksExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._settingsId = this._settings.connect('changed', () => this._apply());
        this._sessionId = Main.sessionMode.connect('updated', () => this._apply());
        this._timeoutId = GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, RECHECK_SECONDS, () => {
            this._apply();
            return GLib.SOURCE_CONTINUE;
        });
        this._apply();
    }

    disable() {
        if (this._timeoutId) {
            GLib.source_remove(this._timeoutId);
            this._timeoutId = 0;
        }
        if (this._sessionId) {
            Main.sessionMode.disconnect(this._sessionId);
            this._sessionId = 0;
        }
        if (this._settingsId) {
            this._settings.disconnect(this._settingsId);
            this._settingsId = 0;
        }
        this._settings = null;

        this._restoreKeyboardIndicator();
        this._showScreenSharingIndicator();
    }

    _apply() {
        if (this._settings.get_boolean('move-keyboard-indicator'))
            this._moveKeyboardIndicator();
        else
            this._restoreKeyboardIndicator();

        if (this._settings.get_boolean('hide-screen-sharing-indicator'))
            this._hideScreenSharingIndicator();
        else
            this._showScreenSharingIndicator();
    }

    _moveKeyboardIndicator() {
        const keyboard = Main.panel.statusArea.keyboard?.container;
        const target = Main.panel._centerBox;
        if (!keyboard || !target || keyboard.get_parent() === target)
            return;
        keyboard.get_parent()?.remove_child(keyboard);
        target.add_child(keyboard);
    }

    _restoreKeyboardIndicator() {
        const keyboard = Main.panel.statusArea.keyboard?.container;
        if (!keyboard || keyboard.get_parent() !== Main.panel._centerBox)
            return;
        Main.panel._centerBox.remove_child(keyboard);
        Main.panel._rightBox.insert_child_at_index(keyboard, 0);
    }

    _hideScreenSharingIndicator() {
        const sharing = Main.panel.statusArea.screenSharing;
        if (!sharing)
            return;
        if (this._sharing !== sharing) {
            this._disconnectSharing();
            this._sharing = sharing;
            this._sharingId = sharing.connect('notify::visible', () => sharing.container.hide());
        }
        if (sharing.container.visible)
            sharing.container.hide();
    }

    _showScreenSharingIndicator() {
        const sharing = this._sharing;
        this._disconnectSharing();
        sharing?.container.show();
    }

    _disconnectSharing() {
        if (this._sharing && this._sharingId)
            this._sharing.disconnect(this._sharingId);
        this._sharing = null;
        this._sharingId = 0;
    }
}
