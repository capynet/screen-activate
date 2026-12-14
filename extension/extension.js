import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import St from 'gi://St';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';

export default class Monitor2ToggleExtension extends Extension {
    enable() {
        this._button = new PanelMenu.Button(0.0, 'Monitor secundario', true);
        this._icon = new St.Icon({style_class: 'system-status-icon'});
        this._button.add_child(this._icon);

        const click = new Clutter.ClickGesture();
        click.connect('recognize', () => this._toggle());
        this._button.add_action(click);

        Main.layoutManager.connectObject('monitors-changed',
            () => this._sync(), this);
        this._sync();

        Main.panel.addToStatusArea(this.uuid, this._button);
    }

    disable() {
        Main.layoutManager.disconnectObject(this);
        this._button.destroy();
        this._button = null;
        this._icon = null;
    }

    _sync() {
        this._icon.icon_name = Main.layoutManager.monitors.length > 1
            ? 'video-joined-displays-symbolic'
            : 'video-single-display-symbolic';
    }

    _toggle() {
        const script = GLib.build_filenamev(
            [GLib.get_home_dir(), '.local', 'bin', 'toggle-monitor2']);
        try {
            Gio.Subprocess.new([script], Gio.SubprocessFlags.NONE);
        } catch (e) {
            Main.notifyError('Monitor secundario', e.message);
        }
    }
}
