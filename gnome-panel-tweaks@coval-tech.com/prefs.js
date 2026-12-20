// SPDX-License-Identifier: GPL-2.0-or-later
import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class PanelTweaksPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({title: 'Panel'});
        page.add(group);

        const rows = [
            ['move-keyboard-indicator', 'Keyboard layout indicator in the center box',
                'With Dash to Panel, put the center box on the right to get the indicator there'],
            ['hide-screen-sharing-indicator', 'Hide the screen-sharing indicator',
                'Also hides its stop button, which ends a remote desktop session'],
        ];
        for (const [key, title, subtitle] of rows) {
            const row = new Adw.SwitchRow({title, subtitle});
            settings.bind(key, row, 'active', Gio.SettingsBindFlags.DEFAULT);
            group.add(row);
        }

        window.add(page);
    }
}
