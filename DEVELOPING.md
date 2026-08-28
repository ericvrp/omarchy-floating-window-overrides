# Developing Omarchy Floating Window Overrides

This repository contains a third-party service plugin for the Omarchy 4
Quickshell shell. It is not a standalone Quickshell application.

## Architecture

`Service.qml` runs in the existing `omarchy-shell` process. On startup it sends
named `hl.window_rule` definitions to Hyprland through `hyprctl repl`. The named
rules take precedence over Omarchy's anonymous default rules, so the service can
override the stock floating behavior without modifying `/usr/share/omarchy/`.
The service listens for `configreloaded` and registers the rules again because
Hyprland clears runtime rules during a configuration reload.

The rule handles are kept in a Hyprland Lua global. Reinstalling the rules first
disables any handles left by an earlier service instance. Destroying the service
disables the handles so disabling or removing the plugin restores the defaults.

## Validate

Run the local checks from the repository root:

```bash
omarchy plugin validate .
./test/floating-window-overrides-test.sh
qmllint -I "$OMARCHY_PATH/shell" Service.qml
```

## Local Testing

Install the current working tree:

```bash
./scripts/dev-install.sh
```

The development installer copies the runtime files to
`~/.config/omarchy/plugins/ericvrp.floating-window-overrides`, adds the service to
`~/.config/omarchy/shell.json`, and restarts the shell. It creates a timestamped
backup before changing an existing shell configuration.

Remove the local installation with:

```bash
./scripts/dev-uninstall.sh
```

Pass `--no-restart` to either helper when testing configuration changes without
restarting the live shell.
