var registryName = "ericvrp_floating_window_overrides"

var ruleSpecs = [
  {
    name: "ericvrp-tile-omarchy-terminal",
    classPattern: "org.omarchy.terminal",
    effects: 'tag = "-floating-window", tile = true'
  },
  {
    name: "ericvrp-tile-omarchy-bash",
    classPattern: "org.omarchy.bash",
    effects: 'tag = "-floating-window", tile = true'
  },
  {
    name: "ericvrp-tile-omarchy-btop",
    classPattern: "org.omarchy.btop",
    effects: 'tag = "-floating-window", tile = true'
  },
  {
    name: "ericvrp-tile-steam",
    classPattern: "steam",
    effects: "tile = true"
  },
  {
    name: "ericvrp-tile-omarchy-about",
    classPattern: "org.omarchy.about",
    effects: "tile = true"
  },
  {
    name: "ericvrp-tile-tensaku",
    classPattern: "dev.tensaku.Tensaku",
    effects: "tile = true"
  },
  {
    name: "ericvrp-tile-mpv",
    classPattern: "mpv",
    effects: 'tag = "-floating-window", tile = true'
  }
]

function ruleCode(rule) {
  return 'hl.window_rule({ name = "' + rule.name
    + '", match = { class = "' + rule.classPattern
    + '" }, ' + rule.effects + " })"
}

function removeCode() {
  return "if " + registryName
    + " then for _, rule in ipairs(" + registryName
    + ") do if rule then pcall(function() rule:set_enabled(false) end) end end end; "
    + registryName + " = nil"
}

function installCode() {
  var rules = []
  for (var i = 0; i < ruleSpecs.length; i++) rules.push(ruleCode(ruleSpecs[i]))
  return removeCode() + "; " + registryName + " = {" + rules.join("; ") + "}"
}

if (typeof module !== "undefined") {
  module.exports = {
    installCode: installCode,
    removeCode: removeCode,
    registryName: registryName,
    ruleSpecs: ruleSpecs
  }
}
