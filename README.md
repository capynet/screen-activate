# screen-activate

Botón para la barra superior de GNOME que enciende y apaga el monitor secundario,
cambiando también su entrada por DDC/CI.

| Clic | GNOME | Entrada del monitor |
|---|---|---|
| Encender | añade el monitor a la derecha del principal | DisplayPort |
| Apagar | lo desactiva | HDMI2 |

Si el enlace DisplayPort falla al encender, se reintenta una vez.

El icono de la barra parpadea mientras el cambio está en curso (solo si se lanza
desde el botón). Con el reintento puede tardar unos dos minutos.
Si `gdctl` no responde en 20 segundos, el cambio se cancela y se notifica.

## Requisitos

- GNOME Shell 50 en Wayland (`gdctl`)
- `ddcutil`
- `notify-send`

## Instalación

```bash
sudo apt install ddcutil
./install.sh
```

Después hay que cerrar sesión y volver a entrar.

## Uso

Desde el botón de la barra superior, el lanzador "Monitor secundario" o la terminal:

```bash
toggle-monitor2            # alterna el estado
toggle-monitor2 --verify   # comprueba la configuración sin aplicarla
```

## Adaptarlo a otro equipo

Está hecho para un LG en `DP-1` (principal, 2560x1440 a 180 Hz) y un Samsung
CF791 en `DP-2` (3440x1440 a 100 Hz). Para otro hardware, en `bin/toggle-monitor2`
hay que cambiar:

- Conectores y modos (`gdctl show --modes`).
- El modelo que usa `ddcutil` (`ddcutil detect`).
- Los códigos de entrada. El CF791 no sigue el estándar: `0x01` es DisplayPort
  y `0x11` es HDMI2.

## Estructura

- `bin/toggle-monitor2`: el script que hace el cambio.
- `extension/`: extensión de GNOME Shell con el botón.
- `desktop/`: lanzador para el menú de aplicaciones.
