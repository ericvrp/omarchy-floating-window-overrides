import Quickshell
import Quickshell.Hyprland
import QtQuick
import qs.Commons
import "FloatingWindowOverridesModel.js" as WindowRulesModel

Item {
  id: root

  property bool rulesActive: false

  function runLua(code) {
    Util.execDetached("hyprctl repl " + Util.shellQuote(code))
  }

  function installRules() {
    if (root.rulesActive) return
    root.runLua(WindowRulesModel.installCode())
    root.rulesActive = true
  }

  function removeRules() {
    if (!root.rulesActive) return
    root.runLua(WindowRulesModel.removeCode())
    root.rulesActive = false
  }

  function handleHyprlandEvent(event) {
    if (!event || String(event.name || "") !== "configreloaded") return
    root.rulesActive = false
    Qt.callLater(root.installRules)
  }

  Component.onCompleted: Qt.callLater(root.installRules)
  Component.onDestruction: root.removeRules()

  Connections {
    target: Hyprland
    function onRawEvent(event) { root.handleHyprlandEvent(event) }
  }
}
