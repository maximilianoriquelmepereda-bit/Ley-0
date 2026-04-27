// Lightweight simulators engine
(function(){
  const sims = new Map();
  let speed = 1.0;
  function loop(now){
    // delta is ignored for safety if first frame
    sims.forEach((s) => {
      if (s.active && typeof s.update === 'function') {
        try { s.update(s.dt || 0); } catch(e) { /* ignore */ }
      }
      // reset dt for next frame
      s.dt = 0;
    });
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.SimEngine = {
    register: function(id, updater){
      if (typeof updater !== 'function') return;
      sims.set(id, { update: updater, active: true, dt: 0 });
    },
    setSpeed: function(v){ speed = v; },
    pause: function(id){ const s = sims.get(id); if (s) s.active = false; },
    play: function(id){ const s = sims.get(id); if (s) s.active = true; },
    // helper to attach updater with a compatible interface
    registerWithDt: function(id, updater){ this.register(id, function(dt){ updater(dt); }); }
  };

  // helper used by pages to gracefully register a simulator if present
  window.RegisterIfExists = function(simId, updater){
    if (typeof updater !== 'function') updater = function(){};
    if (window.SimEngine && typeof window.SimEngine.register === 'function') {
      window.SimEngine.register(simId, updater);
    }
  };
})();
