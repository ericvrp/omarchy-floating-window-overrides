const GLib = imports.gi.GLib
const ByteArray = imports.byteArray

const root = GLib.getenv('ROOT')
imports.searchPath.unshift(root)

const model = imports.FloatingWindowOverridesModel
const qmlResult = GLib.file_get_contents(root + '/Service.qml')
const serviceQml = ByteArray.toString(qmlResult[1])

function assert(condition, description) {
  if (!condition) throw new Error('not ok - ' + description)
  print('ok - ' + description)
}

function assertEqual(actual, expected, description) {
  assert(actual === expected, description + ' (expected ' + expected + ', got ' + actual + ')')
}

const installCode = model.installCode()
const removeCode = model.removeCode()

assertEqual(model.ruleSpecs.length, 7, 'keeps all migrated window rules')
assert(installCode.indexOf(model.registryName + ' = {') !== -1, 'stores named rule handles')
assert(installCode.indexOf('hl.window_rule') !== -1, 'registers Hyprland Lua rules')
assert(installCode.indexOf('set_enabled(false)') !== -1, 'replaces stale rules before reinstalling')
assert(removeCode.indexOf('set_enabled(false)') !== -1, 'disables rules during cleanup')

for (let i = 0; i < model.ruleSpecs.length; i++) {
  const rule = model.ruleSpecs[i]
  assert(installCode.indexOf('name = "' + rule.name + '"') !== -1,
    'registers ' + rule.name)
  assert(installCode.indexOf('class = "' + rule.classPattern + '"') !== -1,
    'matches ' + rule.classPattern)
  assert(installCode.indexOf(rule.effects) !== -1,
    'preserves effects for ' + rule.classPattern)
}

assert(serviceQml.indexOf('hyprctl repl') !== -1, 'uses Hyprland Lua configuration mode')
assert(serviceQml.indexOf('Component.onCompleted') !== -1, 'installs rules with the service')
assert(serviceQml.indexOf('Component.onDestruction') !== -1, 'cleans up rules with the service')
assert(serviceQml.indexOf('configreloaded') !== -1, 'reinstalls rules after a Hyprland reload')
assert(serviceQml.indexOf('Util.shellQuote') !== -1, 'quotes Lua passed to the shell')
