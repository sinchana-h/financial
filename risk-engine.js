// risk-engine.js
// Small, deterministic demo calculations for the dashboard.
// This is not a production options-pricing or market-risk library.

(function (global) {
  const INITIAL_RISK = {
    requiredMargin: 47.3,
    collateral: 60.8,
    var95: 12.9,
    var99: 26.7,
    var999: 90.8,
    cvar99: 47.3,
    cvar999: 116.5,
    worstScenario: 136.0
  };

  function calculateCoverage(collateral, requiredMargin) {
    if (requiredMargin <= 0) return 0;
    return (collateral / requiredMargin) * 100;
  }

  function calculateRequiredMargin(cvar99, namedScenarioLosses) {
    const worstNamedScenario = Math.max(...namedScenarioLosses.map(Math.abs));
    return Math.max(cvar99, worstNamedScenario);
  }

  function summarizeLosses(losses, confidence = 0.99) {
    if (!Array.isArray(losses) || losses.length === 0) {
      throw new Error("Provide at least one simulated loss value.");
    }
    const sorted = [...losses].map(Number).sort((a, b) => a - b);
    const index = Math.min(sorted.length - 1, Math.ceil(confidence * sorted.length) - 1);
    const varValue = sorted[index];
    const tail = sorted.slice(index);
    const cvar = tail.reduce((sum, value) => sum + value, 0) / tail.length;
    return { var: varValue, cvar };
  }

  function generateDemoLosses(count = 1000) {
    // A simple heavy-tail-like mixture for visualization only.
    const losses = [];
    for (let i = 0; i < count; i += 1) {
      const normalLike = (Math.random() + Math.random() + Math.random() - 1.5) * 12;
      const tailShock = Math.random() < 0.025 ? Math.random() * 90 : 0;
      losses.push(Math.max(0, normalLike + tailShock));
    }
    return losses.sort((a, b) => a - b);
  }

  global.RiskEngine = {
    INITIAL_RISK,
    calculateCoverage,
    calculateRequiredMargin,
    summarizeLosses,
    generateDemoLosses
  };
})(window);