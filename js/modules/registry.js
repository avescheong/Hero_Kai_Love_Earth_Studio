// Extensible ModuleRegistry Plugin Loader for Hero Kai: Love & Earth Studio
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.ModuleRegistry = (function () {
  const phases = {};

  function registerPhase(phaseObj) {
    phases[phaseObj.id] = phaseObj;
  }

  function getPhase(id) {
    return phases[id] || null;
  }

  function getAllPhases() {
    return Object.keys(phases)
      .map(Number)
      .sort((a, b) => a - b)
      .map((id) => phases[id]);
  }

  function getAllSteps() {
    const list = [];
    getAllPhases().forEach((p) => {
      p.steps.forEach((s) => list.push({ ...s, phaseId: p.id }));
    });
    return list;
  }

  function getStepById(stepId) {
    return getAllSteps().find((s) => s.id === stepId) || null;
  }

  return {
    registerPhase,
    getPhase,
    getAllPhases,
    getAllSteps,
    getStepById
  };
})();
