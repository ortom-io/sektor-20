(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-ZnxkAe/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-ZnxkAe/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/rules.ts
  var MAX_ROUNDS = 29;
  var ROCKET_FUEL_TARGET = 4;
  var MAX_TURRETS = 3;
  var MAX_MINES = 4;
  var MAX_POWER = 6;
  var MAX_BIOMASS = 9;
  var MAX_SPAWNS_PER_TURN = 2;
  var SWARM_RUSH_COST = 3;
  var INITIAL_CHASMS = [
    { id: 1, cell: 7, cost: 3 },
    { id: 2, cell: 12, cost: 4 },
    { id: 3, cell: 17, cost: 4 }
  ];
  var SWARM_UNITS = {
    roevik: {
      kind: "roevik",
      name: "\u0420\u043E\u0435\u0432\u0438\u043A",
      shortName: "\u0420\u043E\u0435\u0432.",
      cost: 2,
      maxHp: 1,
      speed: 3,
      damage: 1,
      ranged: false,
      diesOnAttack: true,
      desc: "1 HP \u2022 \u0448\u0430\u0433 +3 \u2022 \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 (1 \u0443\u0440\u043E\u043D, \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442)"
    },
    plevaka: {
      kind: "plevaka",
      name: "\u041F\u043B\u0435\u0432\u0430\u043A\u0430",
      shortName: "\u041F\u043B\u0435\u0432.",
      cost: 4,
      maxHp: 1,
      speed: 2,
      damage: 1,
      ranged: true,
      diesOnAttack: false,
      desc: "1 HP \u2022 \u0448\u0430\u0433 +2 \u2022 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0438 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043E \u0441\u043B\u0435\u0434. \u0445\u043E\u0434\u0430 (1 \u0443\u0440\u043E\u043D, \u041D\u0415 \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442)"
    },
    begemot: {
      kind: "begemot",
      name: "\u0411\u0435\u0433\u0435\u043C\u043E\u0442",
      shortName: "\u0411\u0435\u0433.",
      cost: 5,
      maxHp: 2,
      speed: 3,
      damage: 2,
      ranged: false,
      diesOnAttack: true,
      desc: "2 HP \u2022 \u0448\u0430\u0433 +3 \u2022 \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 (2 \u0443\u0440\u043E\u043D\u0430, \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442; \u0440\u0430\u043D\u0435\u043D\u044B\u0439 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0431\u044C\u0451\u0442 \u043D\u0430 2)"
    }
  };
  var SWARM_KINDS_ORDER = ["roevik", "plevaka", "begemot"];
  var BIOMASS_ZONES = [
    { id: 0, minCell: 0, maxCell: 4, label: "\u0417\u043E\u043D\u0430 I (+2 \u0411\u0438\u043E)", bioIncome: 2, color: "#eab308" },
    { id: 1, minCell: 5, maxCell: 12, label: "\u0417\u043E\u043D\u0430 II (+3 \u0411\u0438\u043E)", bioIncome: 3, color: "#f97316" },
    { id: 2, minCell: 13, maxCell: 19, label: "\u0417\u043E\u043D\u0430 III (+4 \u0411\u0438\u043E)", bioIncome: 4, color: "#a855f7" },
    { id: 3, minCell: 20, maxCell: 20, label: "\u0428\u0430\u0445\u0442\u0430 (+6 \u0411\u0438\u043E, +3\u0414)", bioIncome: 6, color: "#ef4444" }
  ];
  function getBiomassIncome(basePos) {
    if (basePos >= 20) return 6;
    if (basePos >= 13) return 4;
    if (basePos >= 5) return 3;
    return 2;
  }
  function getZoneBandForCell(cell) {
    if (cell >= 20) return BIOMASS_ZONES[3];
    if (cell >= 13) return BIOMASS_ZONES[2];
    if (cell >= 5) return BIOMASS_ZONES[1];
    return BIOMASS_ZONES[0];
  }
  function getBaseZoneCells(basePos) {
    const cells = [];
    const minCell = Math.max(0, basePos - 3);
    const maxCell = basePos - 1;
    for (let c = minCell; c <= maxCell; c++) {
      if (c >= 0 && c <= 20) cells.push(c);
    }
    return cells;
  }
  function isInBaseZone(basePos, cell) {
    return cell >= Math.max(0, basePos - 3) && cell <= basePos - 1 && cell >= 0;
  }
  function isInShootRange(basePos, cell) {
    return cell >= Math.max(0, basePos - 4) && cell <= basePos && cell >= 0;
  }
  function getSpawnPointCell(basePos) {
    return Math.max(0, basePos - 4);
  }
  function getLaneShort(lane) {
    return lane === 0 ? "\u041B" : "\u041F";
  }
  function formatCoord(lane, pos) {
    return `${getLaneShort(lane)}${pos}`;
  }
  function getActiveChasmAt(state, cell) {
    return state.chasms.find((c) => !c.cleared && c.cell === cell);
  }
  function getChasmAhead(state) {
    return getActiveChasmAt(state, state.basePos + 1);
  }
  function canLogistMove1(state) {
    if (state.basePos >= 20) {
      return { allowed: false, targetPos: 20, reason: "\u0411\u0430\u0437\u0430 \u0443\u0436\u0435 \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)" };
    }
    const targetPos = state.basePos + 1;
    const chasm = getActiveChasmAt(state, targetPos);
    if (chasm) {
      return {
        allowed: false,
        targetPos: state.basePos,
        reason: `\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \u041E\u0431\u0440\u044B\u0432 \u043D\u0430 \u043A\u043B. ${targetPos} (${chasm.invested}/${chasm.cost} \u0414.) \u2014 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \xAB\u041E\u0431\u0440\u044B\u0432\xBB`
      };
    }
    return { allowed: true, targetPos };
  }
  function canLogistMove2(state) {
    if (state.basePos >= 20) {
      return { allowed: false, targetPos: 20, reason: "\u0411\u0430\u0437\u0430 \u0443\u0436\u0435 \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)" };
    }
    if (state.parts < 1) {
      return { allowed: false, targetPos: state.basePos, reason: "\u041D\u0443\u0436\u043D\u0430 1 \u0414\u0435\u0442\u0430\u043B\u044C \u0434\u043B\u044F \u0445\u043E\u0434\u0430 +2" };
    }
    if (state.basePos === 19) {
      return { allowed: false, targetPos: 20, reason: "\u0414\u043E \u0428\u0430\u0445\u0442\u044B 1 \u043A\u043B\u0435\u0442\u043A\u0430 \u2014 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u0445\u043E\u0434 +1" };
    }
    const c1 = getActiveChasmAt(state, state.basePos + 1);
    if (c1) {
      return { allowed: false, targetPos: state.basePos, reason: `\u0421\u0422\u041E\u041F \u043F\u0435\u0440\u0435\u0434 \u041E\u0431\u0440\u044B\u0432\u043E\u043C \u043D\u0430 \u043A\u043B. ${c1.cell}` };
    }
    const targetPos = state.basePos + 2;
    const c2 = getActiveChasmAt(state, targetPos);
    if (c2) {
      return { allowed: false, targetPos: state.basePos, reason: `\u041D\u0430 \u043A\u043B. ${c2.cell} \u041E\u0431\u0440\u044B\u0432 \u2014 \u043D\u0435\u043B\u044C\u0437\u044F \u0437\u0430\u0439\u0442\u0438 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C` };
    }
    return { allowed: true, targetPos };
  }
  function getPowerUpgradeCost(power) {
    return power >= 3 ? 1 : 0;
  }
  function canLogistUpgradePower(state) {
    const cost = getPowerUpgradeCost(state.power);
    if (state.power >= MAX_POWER) {
      return { allowed: false, cost: 0, reason: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430 \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C 6" };
    }
    if (state.parts < cost) {
      return { allowed: false, cost, reason: `\u041D\u0443\u0436\u043D\u0430 ${cost} \u0414\u0435\u0442\u0430\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u0434\u044A\u0451\u043C\u0430 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 \u0434\u043E ${state.power + 1}` };
    }
    return { allowed: true, cost };
  }
  function canLogistDismantleStay(state) {
    return state.basePos < 20;
  }
  function canLogistDismantleBack(state) {
    return state.basePos > 0 && state.basePos < 20;
  }
  function canLogistInvestChasm(state) {
    const chasm = getChasmAhead(state);
    if (!chasm) {
      return { allowed: false, chasm: null, maxInvest: 0, reason: "\u0411\u0430\u0437\u0430 \u043D\u0435 \u0441\u0442\u043E\u0438\u0442 \u043F\u0435\u0440\u0435\u0434 \u041E\u0431\u0440\u044B\u0432\u043E\u043C" };
    }
    const remaining = Math.max(0, chasm.cost - chasm.invested);
    if (state.parts < 1) {
      return {
        allowed: false,
        chasm,
        maxInvest: 0,
        reason: `\u041D\u0443\u0436\u043D\u0430 \u043C\u0438\u043D\u0438\u043C\u0443\u043C 1 \u0414\u0435\u0442\u0430\u043B\u044C \u0434\u043B\u044F \u041E\u0431\u0440\u044B\u0432\u0430 \u043D\u0430 \u043A\u043B. ${chasm.cell}`
      };
    }
    return {
      allowed: remaining > 0,
      chasm,
      maxInvest: Math.min(state.parts, remaining)
    };
  }
  function canLogistFuelRocket(state) {
    if (state.basePos !== 20) {
      return { allowed: false, reason: "\u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u0420\u0430\u043A\u0435\u0442\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)" };
    }
    if (state.power < 4) {
      return { allowed: false, reason: "\u041D\u0443\u0436\u043D\u0430 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C 4+ (\u0437\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u043D\u0430 \u043F\u0430\u0443\u0437\u0435 \u0434\u043E \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u0437\u0430\u0432\u043E\u0434\u0430)" };
    }
    if (state.rocketFuel >= ROCKET_FUEL_TARGET) {
      return { allowed: false, reason: "\u0420\u0430\u043A\u0435\u0442\u0430 \u0443\u0436\u0435 \u0437\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 (4/4)" };
    }
    if (state.parts < 1) {
      return { allowed: false, reason: "\u041D\u0443\u0436\u043D\u0430 1 \u0414\u0435\u0442\u0430\u043B\u044C \u0434\u043B\u044F \u0437\u0430\u043F\u0440\u0430\u0432\u043A\u0438 \u0420\u0430\u043A\u0435\u0442\u044B" };
    }
    return { allowed: true };
  }
  function getMineAt(state, lane, pos) {
    return state.mines.find((m) => m.lane === lane && m.pos === pos);
  }
  function getEmptyBaseZoneCoords(state) {
    const cells = getBaseZoneCells(state.basePos);
    const res = [];
    for (const pos of cells) {
      for (const lane of [0, 1]) {
        const hasMine = state.mines.some((m) => m.lane === lane && m.pos === pos);
        const hasBug = state.swarms.some((s) => s.lane === lane && s.pos === pos);
        if (!hasMine && !hasBug) {
          res.push({ lane, pos });
        }
      }
    }
    return res;
  }
  function getMinesInBaseZone(state) {
    return state.mines.filter((m) => isInBaseZone(state.basePos, m.pos));
  }
  function getShootableBugs(state) {
    return state.swarms.filter((s) => isInShootRange(state.basePos, s.pos));
  }
  function canDefenderBuyTurret(state) {
    return state.parts >= 1 && state.turrets < MAX_TURRETS;
  }
  function canDefenderBuyMine(state) {
    return state.parts >= 1 && getEmptyBaseZoneCoords(state).length > 0;
  }
  function canDefenderShoot(state) {
    return !state.defenderActionDone && getShootableBugs(state).length > 0;
  }
  function canDefenderSapper(state) {
    if (state.defenderActionDone) {
      return { allowed: false, mode: "none", reason: "\u0411\u0430\u0437\u043E\u0432\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0432 \u044D\u0442\u043E\u043C \u0445\u043E\u0434\u0443" };
    }
    const emptyCoords = getEmptyBaseZoneCoords(state);
    if (emptyCoords.length === 0) {
      return { allowed: false, mode: "none", reason: "\u041D\u0435\u0442 \u043F\u0443\u0441\u0442\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B" };
    }
    const zoneMines = getMinesInBaseZone(state);
    if (zoneMines.length === 0) {
      if (state.mines.length < MAX_MINES) {
        return { allowed: true, mode: "free_new" };
      }
      return { allowed: true, mode: "relocate_old_for_free" };
    }
    return { allowed: true, mode: "relocate_zone" };
  }
  var MAX_UNIT_COUNTS = { roevik: 8, plevaka: 3, begemot: 3 };
function canOverseerSpawn(state, kind) {
  if (state.spawnsThisTurn >= MAX_SPAWNS_PER_TURN) return false;
  if (state.biomass < SWARM_UNITS[kind].cost) return false;
  return state.swarms.filter((s) => s.kind === kind).length < MAX_UNIT_COUNTS[kind];
}
  function canOverseerRush(state) {
    if (state.rushUsedThisTurn) return false;
    if (state.biomass < SWARM_RUSH_COST) return false;
    return state.swarms.length > 0;
  }
  var ROLE_HINT_CARDS = {
    logist: {
      id: "logist",
      shortLabel: "\u041B\u043E\u0433\u0438\u0441\u0442",
      icon: "\u2699",
      title: "\u0418\u0433\u0440\u043E\u043A 1 \u2014 \u041B\u041E\u0413\u0418\u0421\u0422",
      subtitle: "\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E, \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0411\u0430\u0437\u044B \u0438 \u0437\u0430\u043F\u0443\u0441\u043A \u0420\u0430\u043A\u0435\u0442\u044B",
      goal: "\u041A \u043A\u043E\u043D\u0446\u0443 \u0440\u0430\u0443\u043D\u0434\u0430 (\u0434\u043E 29-\u0433\u043E) \u0441\u0442\u043E\u044F\u0442\u044C \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20) \u0441 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C\u044E 4+ \u0438 \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u043E\u0439 \u0420\u0430\u043A\u0435\u0442\u044B 4/4.",
      accent: "logist",
      sections: [
        {
          heading: "\u0428\u0430\u0433 1. \u0414\u043E\u0445\u043E\u0434 (\u043A\u0443\u0431\u0438\u043A D6)",
          items: [
            "\u041D\u0430 \u043A\u043B. <b>0\u201319</b>: <b>+1 \u0414\u0435\u0442.</b> (+1 \u0414\u0435\u0442., \u0435\u0441\u043B\u0438 <b>D6 \u2264 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438</b>).",
            "\u0412 <b>\u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)</b>: <b>+3 \u0414\u0435\u0442.</b> (+1 \u0414\u0435\u0442., \u0435\u0441\u043B\u0438 <b>D6 \u2264 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438</b>)."
          ]
        },
        {
          heading: "\u0428\u0430\u0433 2. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u041E\u0414\u041D\u041E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
          items: [
            "<b>\u0415\u0445\u0430\u0442\u044C:</b> +1 \u043A\u043B. (0 \u0414.) \u0438\u043B\u0438 +2 \u043A\u043B. (1 \u0414.) \u2014 \u0421\u0422\u041E\u041F \u043F\u0435\u0440\u0435\u0434 \u041E\u0431\u0440\u044B\u0432\u043E\u043C (\u043A\u043B. 7/12/17).",
            "<b>\u0417\u0430\u0432\u043E\u0434:</b> \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C +1 (\u043C\u0430\u043A\u0441. 6). \u0423\u0440. 1\u20133 \u0441\u0442\u043E\u044F\u0442 <b>0 \u0414.</b>; \u0443\u0440. 4\u20136 (\u0438 3\u21924) \u2014 <b>1 \u0414.</b>",
            "<b>\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 (\u043D\u0435 \u0432 \u0428\u0430\u0445\u0442\u0435):</b> \u0441\u0442\u043E\u044F\u0442\u044C (+1 \u0414.) \u0438\u043B\u0438 \u0441\u043F\u0443\u0441\u043A \u22121 \u043A\u043B. (+2 \u0414.).",
            "<b>\u041E\u0431\u0440\u044B\u0432 (\u043A\u043B. 6/11/16):</b> \u0432\u043B\u043E\u0436\u0438\u0442\u0435 \u22651 \u0414. (\u0446\u0435\u043D\u0430 3/4/4 \u0414.). \u0417\u0430\u043A\u0440\u044B\u043B\u0438 \u2014 \u0411\u0430\u0437\u0430 \u0441\u0440\u0430\u0437\u0443 \u0448\u0430\u0433\u0430\u0435\u0442 \u043D\u0430 \u043A\u043B. \u041E\u0431\u0440\u044B\u0432\u0430!",
            "<b>\u0420\u0430\u043A\u0435\u0442\u0430 (\u043A\u043B. 20, \u041C\u043E\u0449\u043D. 4+):</b> 1 \u0414. \u2192 \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 +1 (\u0446\u0435\u043B\u044C 4/4)."
          ]
        }
      ],
      tip: "\u0414\u0435\u0442\u0430\u043B\u0438 \u043E\u0431\u0449\u0438\u0435 \u0441 \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u043E\u043C: \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0439\u0442\u0435 1\u20132 \u0414. \u043D\u0430 \u0422\u0443\u0440\u0435\u043B\u0438 \u0438 \u041C\u0438\u043D\u044B \u043F\u0435\u0440\u0435\u0434 \u043F\u0440\u043E\u0440\u044B\u0432\u043E\u043C \u0420\u043E\u044F."
    },
    defender: {
      id: "defender",
      shortLabel: "\u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A",
      icon: "\u{1F6E1}",
      title: "\u0418\u0433\u0440\u043E\u043A 2 \u2014 \u0417\u0410\u0429\u0418\u0422\u041D\u0418\u041A",
      subtitle: "\u041E\u0431\u043E\u0440\u043E\u043D\u0430 \u0411\u0430\u0437\u044B, \u0422\u0443\u0440\u0435\u043B\u0438 \u0438 \u043C\u0438\u043D\u043D\u044B\u0435 \u043F\u043E\u043B\u044F",
      goal: "\u041F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043E\u0431\u0449\u0443\u044E \u0411\u0430\u0437\u0443 \u043E\u0442 \u0430\u0442\u0430\u043A \u0420\u043E\u044F, \u043D\u0435 \u0434\u0430\u0432\u0430\u044F \u043F\u0440\u043E\u0431\u0438\u0442\u044C \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0438 \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u0411\u0430\u0437\u0443 \u043D\u0438\u0436\u0435 \u043A\u043B. 0.",
      accent: "defender",
      sections: [
        {
          heading: "1. \u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u0437\u0430 \u043E\u0431\u0449\u0438\u0435 \u0414\u0435\u0442\u0430\u043B\u0438 (\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E)",
          items: [
            "<b>\u0422\u0443\u0440\u0435\u043B\u044C (1 \u0414., \u043C\u0430\u043A\u0441. 3):</b> \u0433\u0430\u0441\u0438\u0442 1 \u0443\u0440\u043E\u043D \u043F\u043E \u0411\u0430\u0437\u0435 \u0438 \u0441\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F (\u043C\u043E\u0436\u043D\u043E \u043A\u0443\u043F\u0438\u0442\u044C \u0441\u043D\u043E\u0432\u0430).",
            "<b>\u041C\u0438\u043D\u0430 (1 \u0414., \u043C\u0430\u043A\u0441. 4 \u043D\u0430 \u043F\u043E\u043B\u0435):</b> \u043D\u0430 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B. \u0412\u0437\u0440\u044B\u0432 = <b>\u22121 HP \u0412\u0421\u0415\u041C</b> \u0436\u0443\u043A\u0430\u043C \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435. 5-\u044F \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0441\u0442\u0430\u0440\u0443\u044E."
          ]
        },
        {
          heading: "2. \u041E\u0434\u043D\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 (0 \u0414\u0435\u0442.)",
          items: [
            "<b>\u0412\u044B\u0441\u0442\u0440\u0435\u043B:</b> \u22121 HP \u043B\u044E\u0431\u043E\u043C\u0443 \u0436\u0443\u043A\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B (3 \u043A\u043B. \u043F\u043E\u0434 \u0411\u0430\u0437\u043E\u0439) \u0438\u043B\u0438 \u043D\u0430 \u0441\u0430\u043C\u043E\u0439 \u0411\u0430\u0437\u0435.",
            "<b>\u0421\u0430\u043F\u0451\u0440:</b> \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u0442\u044C 1 \u041C\u0438\u043D\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B <b>\u0418\u041B\u0418</b> \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0437\u0430 0 \u0414. (\u0435\u0441\u043B\u0438 \u0432 \u0417\u043E\u043D\u0435 0 \u043C\u0438\u043D)."
          ]
        }
      ],
      tip: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0443\u0440\u043E\u043D\u0430 \u043F\u043E \u0411\u0430\u0437\u0435: 1) \u0422\u0443\u0440\u0435\u043B\u044C \u2192 2) \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u22121 \u2192 3) \u043F\u0440\u0438 \u041C\u043E\u0449\u043D. 0 \u043E\u0442\u043A\u0430\u0442 \u0411\u0430\u0437\u044B \u043D\u0430 \u22121 \u043A\u043B."
    },
    overseer: {
      id: "overseer",
      shortLabel: "\u0420\u043E\u0439",
      icon: "\u{1F982}",
      title: "\u0418\u0433\u0440\u043E\u043A 3 \u2014 \u041F\u041E\u0412\u0415\u041B\u0418\u0422\u0415\u041B\u042C \u0420\u041E\u042F",
      subtitle: "\u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430, \u0432\u043E\u043B\u043D\u044B \u0436\u0443\u043A\u043E\u0432 \u0438 \u0448\u0442\u0443\u0440\u043C \u0411\u0430\u0437\u044B",
      goal: "\u041E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u0411\u0430\u0437\u0443 \u043D\u0438\u0436\u0435 \u043A\u043B. 0 \u0418\u041B\u0418 \u043F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u0432\u0441\u0435 29 \u0440\u0430\u0443\u043D\u0434\u043E\u0432, \u0441\u043E\u0440\u0432\u0430\u0432 \u0437\u0430\u043F\u0443\u0441\u043A \u0420\u0430\u043A\u0435\u0442\u044B.",
      accent: "overseer",
      sections: [
        {
          heading: "\u0428\u0430\u0433\u0438 1\u20132. \u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430 (\u043C\u0430\u043A\u0441. 9) \u0438 \u0412\u044B\u043F\u0443\u0441\u043A (\u0434\u043E 2/\u0445\u043E\u0434)",
          items: [
            "\u0414\u043E\u0445\u043E\u0434 \u043F\u043E \u043A\u043B. \u0411\u0430\u0437\u044B: 0\u20134 (<b>+2\u0411</b>), 5\u201312 (<b>+3\u0411</b>), 13\u201319 (<b>+4\u0411</b>), \u0428\u0430\u0445\u0442\u0430 20 (<b>+6\u0411</b>).",
            "\u0422\u043E\u0447\u043A\u0430 \u0432\u044B\u043F\u0443\u0441\u043A\u0430 \u2014 4-\u044F \u043A\u043B. \u043F\u043E\u0434 \u0411\u0430\u0437\u043E\u0439 (\u22650), \u041B/\u041F; \u043D\u043E\u0432\u044B\u0435 \u0445\u043E\u0434\u044F\u0442 \u0441\u0440\u0430\u0437\u0443:",
            "\u2022 <b>\u0420\u043E\u0435\u0432\u0438\u043A (2\u0411):</b> 1 HP, \u0448\u0430\u0433 +3, \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 1 \u0443\u0440\u043E\u043D (\u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442).",
            "\u2022 <b>\u041F\u043B\u0435\u0432\u0430\u043A\u0430 (4\u0411):</b> 1 HP, \u0448\u0430\u0433 +2, \u0441\u0442\u043E\u043F \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B, \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 1 \u0443\u0440\u043E\u043D (\u0432\u044B\u0436\u0438\u0432\u0430\u0435\u0442).",
            "\u2022 <b>\u0411\u0435\u0433\u0435\u043C\u043E\u0442 (5\u0411):</b> 2 HP, \u0448\u0430\u0433 +3, \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 2 \u0443\u0440\u043E\u043D\u0430 (\u0440\u0430\u043D\u0435\u043D\u044B\u0439 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0431\u044C\u0451\u0442 \u043D\u0430 2)."
          ]
        },
        {
          heading: "\u0428\u0430\u0433\u0438 3\u20134. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0438 \u0410\u0442\u0430\u043A\u0430",
          items: [
            "\u0416\u0443\u043A\u0438 \u0438\u0434\u0443\u0442 \u043F\u043E 1 \u043A\u043B. \u0432\u0432\u0435\u0440\u0445 (\u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0432\u044B; \u041E\u0431\u0440\u044B\u0432\u044B \u043D\u0435 \u043C\u0435\u0448\u0430\u044E\u0442).",
            "<b>\xAB\u0420\u044B\u0432\u043E\u043A \u0420\u043E\u044F\xBB (3\u0411, 1/\u0445\u043E\u0434):</b> \u0412\u0421\u0415 \u0436\u0443\u043A\u0438 \u0434\u0435\u043B\u0430\u044E\u0442 +1 \u0448\u0430\u0433 \u0432\u0432\u0435\u0440\u0445.",
            "\u0410\u0442\u0430\u043A\u0430: \u0441\u043F\u0435\u0440\u0432\u0430 \u041F\u043B\u0435\u0432\u0430\u043A\u0438 \u0438\u0437 \u0417\u043E\u043D\u044B \u0411\u0430\u0437\u044B, \u0437\u0430\u0442\u0435\u043C \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430 \u0411\u0430\u0437\u0435."
          ]
        }
      ],
      tip: "\u041F\u0443\u0441\u043A\u0430\u0439\u0442\u0435 \u0411\u0435\u0433\u0435\u043C\u043E\u0442\u0430 \u043F\u0435\u0440\u0432\u044B\u043C \u043D\u0430 \u0437\u0430\u043C\u0438\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0443\u044E \u0434\u043E\u0440\u043E\u0436\u043A\u0443 \u2014 \u043E\u043D \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0451\u0442 \u0432\u0437\u0440\u044B\u0432 (2 HP) \u0438 \u0440\u0430\u0441\u0447\u0438\u0441\u0442\u0438\u0442 \u043F\u0443\u0442\u044C!"
    }
  };
  var RULES_HTML = `
  <div class="rule-block">
    <h4>\u{1F3AF} \u0421\u0443\u0442\u044C \u0438\u0433\u0440\u044B (2 \u043F\u0440\u043E\u0442\u0438\u0432 1) \u2014 \xAB\u0421\u0435\u043A\u0442\u043E\u0440 20\xBB (\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \xAB\u041F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u044F\xBB)</h4>
    <p>\u0410\u0441\u0438\u043C\u043C\u0435\u0442\u0440\u0438\u0447\u043D\u043E\u0435 \u0432\u044B\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0434\u043B\u044F 3 \u0438\u0433\u0440\u043E\u043A\u043E\u0432: \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B (<b>\u041B\u043E\u0433\u0438\u0441\u0442</b> + <b>\u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A</b>) \u043F\u0440\u043E\u0442\u0438\u0432 <b>\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044F \u0420\u043E\u044F</b>.</p>
    <p>\u2022 <b>\u0426\u0435\u043B\u044C \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432:</b> \u043A \u043A\u043E\u043D\u0446\u0443 \u043B\u044E\u0431\u043E\u0433\u043E \u0440\u0430\u0443\u043D\u0434\u0430 (\u043D\u0435 \u043F\u043E\u0437\u0436\u0435 <b>29-\u0433\u043E</b>) \u0441\u0442\u043E\u044F\u0442\u044C \u0432 <b>\u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)</b> \u0441 <b>\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C\u044E 4+</b> \u0438 <b>\u0417\u0430\u043F\u0440\u0430\u0432\u043A\u043E\u0439 \u0420\u0430\u043A\u0435\u0442\u044B 4/4</b>.</p>
    <p>\u2022 <b>\u0426\u0435\u043B\u044C \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044F \u0420\u043E\u044F:</b> \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u044C \u0411\u0430\u0437\u0443 <b>\u043D\u0438\u0436\u0435 \u043A\u043B. 0</b> \u0418\u041B\u0418 \u043F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u0432\u0441\u0435 <b>29 \u0440\u0430\u0443\u043D\u0434\u043E\u0432</b>.</p>
  </div>

  <div class="rule-block">
    <h4>\u{1F5FA} \u041F\u043E\u043B\u0435, \u0441\u043B\u043E\u0432\u0430\u0440\u044C \u0438 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430</h4>
    <p><b>\u041F\u043E\u043B\u0435:</b> 2 \u0434\u043E\u0440\u043E\u0436\u043A\u0438 (<b>\u041B\u0435\u0432\u0430\u044F</b> \u0438 <b>\u041F\u0440\u0430\u0432\u0430\u044F</b>), \u043A\u043B\u0435\u0442\u043A\u0438 <b>0\u201320</b>. <b>\u0411\u0430\u0437\u0430</b> \u2014 \u043E\u0431\u0449\u0430\u044F \u0444\u0438\u0448\u043A\u0430 \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432 (\u043E\u0431\u0435 \u0434\u043E\u0440\u043E\u0436\u043A\u0438). \u041D\u0430 \u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u043E\u044F\u0442\u044C \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E \u0436\u0443\u043A\u043E\u0432.</p>
    <p><b>\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430:</b> \u0422\u0430\u0439\u043C\u0435\u0440 \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \u2014 <b>1/29</b>, \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u0420\u0430\u043A\u0435\u0442\u044B \u2014 <b>0/4</b>. \u041E\u0431\u0440\u044B\u0432\u044B \u043D\u0430 \u043A\u043B. <b>7</b> (3 \u0414\u0435\u0442.), \u043A\u043B. <b>12</b> (4 \u0414\u0435\u0442.) \u0438 \u043A\u043B. <b>17</b> (4 \u0414\u0435\u0442.). \u0411\u0430\u0437\u0430 \u043D\u0430 <b>\u043A\u043B. 2</b>, \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u2014 <b>2</b>, \u043E\u0431\u0449\u0438\u0435 \u0414\u0435\u0442\u0430\u043B\u0438 \u2014 <b>2</b>, \u0422\u0443\u0440\u0435\u043B\u0438 \u2014 <b>0</b> (\u043C\u0430\u043A\u0441. 3), \u041C\u0438\u043D\u044B \u2014 <b>0</b> (\u043C\u0430\u043A\u0441. 4). \u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430 \u0420\u043E\u044F \u2014 <b>2</b> (\u043C\u0430\u043A\u0441. 9).</p>
    <p>\u2022 <b>\u041E\u0431\u0440\u044B\u0432\u044B (\u043A\u043B. 7, 12, 17):</b> \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0411\u0430\u0437\u044B \u2014 \u0436\u0443\u043A\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E.</p>
    <p>\u2022 <b>\u0417\u043E\u043D\u0430 \u0411\u0430\u0437\u044B:</b> 3 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E\u0434 \u0411\u0430\u0437\u043E\u0439 (\u043E\u0431\u0435 \u0434\u043E\u0440\u043E\u0436\u043A\u0438; \u0441\u0430\u043C\u0430 \u0411\u0430\u0437\u0430 \u043D\u0435 \u0432\u0445\u043E\u0434\u0438\u0442) \u2014 \u0434\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u041C\u0438\u043D, \u0412\u044B\u0441\u0442\u0440\u0435\u043B\u0430 \u0438 \u041F\u043B\u0435\u0432\u0430\u043A.</p>
    <p>\u2022 <b>\u0422\u043E\u0447\u043A\u0430 \u0432\u044B\u043F\u0443\u0441\u043A\u0430:</b> 4-\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u043F\u043E\u0434 \u0411\u0430\u0437\u043E\u0439 (\u043D\u0435 \u043D\u0438\u0436\u0435 \u043A\u043B. 0) \u2014 \u043A\u0443\u0434\u0430 \u0420\u043E\u0439 \u0441\u0442\u0430\u0432\u0438\u0442 \u043D\u043E\u0432\u044B\u0445 \u0436\u0443\u043A\u043E\u0432.</p>
    <p>\u2022 <b>\u0423\u0440\u043E\u043D \u043F\u043E \u0411\u0430\u0437\u0435:</b> \u043A\u0430\u0436\u0434\u044B\u0439 1 \u0443\u0440\u043E\u043D \u0431\u044C\u0451\u0442 \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438: <b>1) \u0422\u0443\u0440\u0435\u043B\u044C</b> (\u0441\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F) \u2192 <b>2) \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u22121</b> \u2192 <b>3) \u043F\u0440\u0438 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 0 \u043E\u0442\u043A\u0430\u0442 \u0411\u0430\u0437\u044B \u043D\u0430 \u22121 \u043A\u043B\u0435\u0442\u043A\u0443</b> (\u043D\u0438\u0436\u0435 \u043A\u043B. 0 = \u043F\u043E\u0431\u0435\u0434\u0430 \u0420\u043E\u044F!).</p>
  </div>

  <div class="rule-block">
    <h4>\u2699 \u0425\u043E\u0434 \u0418\u0433\u0440\u043E\u043A\u0430 1 \u2014 \u041B\u041E\u0413\u0418\u0421\u0422 (\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u0438 \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435)</h4>
    <p><b>\u0428\u0430\u0433 1. \u0414\u043E\u0445\u043E\u0434 (D6):</b><br/>
    \u2022 \u041D\u0430 \u043A\u043B. <b>0\u201319</b>: \u0432\u043E\u0437\u044C\u043C\u0438\u0442\u0435 <b>1 \u0414\u0435\u0442.</b> (+1 \u0414\u0435\u0442., \u0435\u0441\u043B\u0438 \u043D\u0430 D6 \u2264 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438).<br/>
    \u2022 \u0412 <b>\u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)</b>: \u0432\u043E\u0437\u044C\u043C\u0438\u0442\u0435 <b>3 \u0414\u0435\u0442.</b> (+1 \u0414\u0435\u0442., \u0435\u0441\u043B\u0438 \u043D\u0430 D6 \u2264 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438).</p>
    <p><b>\u0428\u0430\u0433 2. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u041E\u0414\u041D\u041E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435:</b><br/>
    1) <b>\u0415\u0445\u0430\u0442\u044C:</b> +1 \u043A\u043B\u0435\u0442\u043A\u0430 \u0432\u0432\u0435\u0440\u0445 (0 \u0414\u0435\u0442.) \u0438\u043B\u0438 +2 \u043A\u043B\u0435\u0442\u043A\u0438 \u0432\u0432\u0435\u0440\u0445 (1 \u0414\u0435\u0442.) \u2014 \u0421\u0422\u041E\u041F \u043F\u0435\u0440\u0435\u0434 \u041E\u0431\u0440\u044B\u0432\u043E\u043C.<br/>
    2) <b>\u0417\u0430\u0432\u043E\u0434:</b> \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C +1 (\u043C\u0430\u043A\u0441. 6). \u0423\u0440\u043E\u0432\u043D\u0438 1\u20133 \u0441\u0442\u043E\u044F\u0442 <b>0 \u0414\u0435\u0442.</b>; \u0443\u0440\u043E\u0432\u043D\u0438 4\u20136 (\u0432\u043A\u043B\u044E\u0447\u0430\u044F \u043F\u0435\u0440\u0435\u0445\u043E\u0434 3\u21924) \u0441\u0442\u043E\u044F\u0442 <b>1 \u0414\u0435\u0442.</b><br/>
    3) <b>\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 (\u043D\u0435 \u0432 \u0428\u0430\u0445\u0442\u0435):</b> \u0441\u0442\u043E\u044F\u0442\u044C \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 (+1 \u0414\u0435\u0442.) \u0438\u043B\u0438 \u043E\u0442\u044A\u0435\u0445\u0430\u0442\u044C \u043D\u0430 1 \u043A\u043B\u0435\u0442\u043A\u0443 \u0432\u043D\u0438\u0437 (+2 \u0414\u0435\u0442.).<br/>
    4) <b>\u041E\u0431\u0440\u044B\u0432 (\u0441\u0442\u043E\u044F \u043F\u0440\u044F\u043C\u043E \u043F\u0435\u0440\u0435\u0434 \u043D\u0438\u043C \u2014 \u043A\u043B. 6, 11 \u0438\u043B\u0438 16):</b> \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435 \u043D\u0430 \u041E\u0431\u0440\u044B\u0432 1 \u0438\u043B\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u0414\u0435\u0442\u0430\u043B\u0435\u0439. \u041D\u0430\u0431\u0440\u0430\u043B\u0430\u0441\u044C \u0446\u0435\u043D\u0430 (3 \u0438\u043B\u0438 4 \u0414\u0435\u0442.) \u2014 \u0443\u0431\u0435\u0440\u0438\u0442\u0435 \u041E\u0431\u0440\u044B\u0432 \u0438 \u0434\u0435\u0442\u0430\u043B\u0438, \u0430 <b>\u0411\u0430\u0437\u0430 \u0441\u0440\u0430\u0437\u0443 \u0432 \u044D\u0442\u043E\u0442 \u0436\u0435 \u0445\u043E\u0434 \u0448\u0430\u0433\u0430\u0435\u0442 \u043D\u0430 \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0432\u0448\u0443\u044E\u0441\u044F \u043A\u043B\u0435\u0442\u043A\u0443</b>.<br/>
    5) <b>\u0420\u0430\u043A\u0435\u0442\u0430 (\u0432 \u0428\u0430\u0445\u0442\u0435 \u043F\u0440\u0438 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 4+):</b> \u0441\u0431\u0440\u043E\u0441\u044C\u0442\u0435 1 \u0414\u0435\u0442. \u2192 \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u0420\u0430\u043A\u0435\u0442\u044B +1 (\u043D\u0443\u0436\u043D\u043E 4/4). \u041F\u0440\u0438 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 \u043D\u0438\u0436\u0435 4 \u0437\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u043D\u0430 \u043F\u0430\u0443\u0437\u0435 \u0434\u043E \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u0437\u0430\u0432\u043E\u0434\u0430.</p>
  </div>

  <div class="rule-block">
    <h4>\u{1F6E1} \u0425\u043E\u0434 \u0418\u0433\u0440\u043E\u043A\u0430 2 \u2014 \u0417\u0410\u0429\u0418\u0422\u041D\u0418\u041A (\u041E\u0431\u043E\u0440\u043E\u043D\u0430 \u0438 \u041C\u0438\u043D\u044B)</h4>
    <p>\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043E\u0431\u0430 \u043F\u0443\u043D\u043A\u0442\u0430 (\u0414\u0435\u0442\u0430\u043B\u0438 \u043E\u0431\u0449\u0438\u0435 \u0441 \u041B\u043E\u0433\u0438\u0441\u0442\u043E\u043C):</p>
    <p><b>1) \u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u0437\u0430 \u0414\u0435\u0442\u0430\u043B\u0438 (\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E, \u043C\u043E\u0436\u043D\u043E 0):</b><br/>
    \u2022 <b>\u0422\u0443\u0440\u0435\u043B\u044C \u043D\u0430 \u0411\u0430\u0437\u0443 (1 \u0414\u0435\u0442., \u043C\u0430\u043A\u0441. 3):</b> \u0433\u0430\u0441\u0438\u0442 1 \u0443\u0440\u043E\u043D \u043F\u0440\u0438 \u0430\u0442\u0430\u043A\u0435 \u0436\u0443\u043A\u043E\u0432 \u0438 \u0441\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F (\u043F\u043E\u0442\u043E\u043C \u043C\u043E\u0436\u043D\u043E \u043A\u0443\u043F\u0438\u0442\u044C \u0441\u043D\u043E\u0432\u0430).<br/>
    \u2022 <b>\u041C\u0438\u043D\u0430 (1 \u0414\u0435\u0442., \u043C\u0430\u043A\u0441. 4 \u043D\u0430 \u0432\u0441\u0451 \u043F\u043E\u043B\u0435):</b> \u0441\u0440\u0430\u0437\u0443 \u0441\u0442\u0430\u0432\u0438\u0442\u0441\u044F \u043D\u0430 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 (\u0431\u0435\u0437 \u0436\u0443\u043A\u043E\u0432 \u0438 \u043C\u0438\u043D) \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B. \u0412\u0437\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 <b>1 \u0443\u0440\u043E\u043D \u0412\u0421\u0415\u041C \u0436\u0443\u043A\u0430\u043C \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435</b>. \u0421\u0442\u0430\u0440\u044B\u0435 \u043C\u0438\u043D\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F; \u0441\u0442\u0430\u0432\u044F 5-\u044E, \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043B\u044E\u0431\u0443\u044E \u0441\u0442\u0430\u0440\u0443\u044E.</p>
    <p><b>2) \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u041E\u0414\u041D\u041E \u0431\u0430\u0437\u043E\u0432\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 (0 \u0414\u0435\u0442.):</b><br/>
    \u2022 <b>\u0412\u044B\u0441\u0442\u0440\u0435\u043B:</b> 1 \u0443\u0440\u043E\u043D \u043B\u044E\u0431\u043E\u043C\u0443 \u0436\u0443\u043A\u0443 \u043D\u0430 \u0411\u0430\u0437\u0435, \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0438\u043B\u0438 \u0432 \u0422\u043E\u0447\u043A\u0435 \u0432\u044B\u043F\u0443\u0441\u043A\u0430 (\u0434\u043E 4 \u043A\u043B. \u043F\u043E\u0434 \u0411\u0430\u0437\u043E\u0439).<br/>
    \u2022 <b>\u0421\u0430\u043F\u0451\u0440:</b> \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u0442\u044C 1 \u041C\u0438\u043D\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0418\u041B\u0418 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0437\u0430 0 \u0414\u0435\u0442. (\u0435\u0441\u043B\u0438 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B 0 \u043C\u0438\u043D).</p>
  </div>

  <div class="rule-block">
    <h4>\u{1F982} \u0425\u043E\u0434 \u0418\u0433\u0440\u043E\u043A\u0430 3 \u2014 \u041F\u041E\u0412\u0415\u041B\u0418\u0422\u0415\u041B\u042C \u0420\u041E\u042F</h4>
    <p><b>\u0428\u0430\u0433 1. \u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430 (\u043C\u0430\u043A\u0441. 9 \u0432 \u0437\u0430\u043F\u0430\u0441\u0435)</b> \u043F\u043E \u043A\u043B\u0435\u0442\u043A\u0435 \u0411\u0430\u0437\u044B: \u043A\u043B. 0\u20134 (<b>+2</b>), \u043A\u043B. 5\u201312 (<b>+3</b>), \u043A\u043B. 13\u201319 (<b>+4</b>), \u0428\u0430\u0445\u0442\u0430 \u043A\u043B. 20 (<b>+6</b>).</p>
    <p><b>\u0428\u0430\u0433 2. \u0412\u044B\u043F\u0443\u0441\u043A \u0436\u0443\u043A\u043E\u0432 (\u0434\u043E 2 \u0436\u0443\u043A\u043E\u0432 \u0437\u0430 \u0445\u043E\u0434)</b> \u0432 \u0422\u043E\u0447\u043A\u0443 \u0432\u044B\u043F\u0443\u0441\u043A\u0430 \u043D\u0430 \u041B\u0435\u0432\u0443\u044E \u0438\u043B\u0438 \u041F\u0440\u0430\u0432\u0443\u044E \u0434\u043E\u0440\u043E\u0436\u043A\u0443 (\u0432\u0441\u0442\u0430\u043B \u043D\u0430 \u041C\u0438\u043D\u0443 \u2014 \u0432\u0437\u0440\u044B\u0432 \u0441\u0440\u0430\u0437\u0443; \u043D\u043E\u0432\u044B\u0435 \u0445\u043E\u0434\u044F\u0442 \u0432 \u044D\u0442\u043E\u0442 \u0436\u0435 \u0445\u043E\u0434):<br/>
    \u2022 <b>\u0420\u043E\u0435\u0432\u0438\u043A (2 \u0411\u0438\u043E):</b> 1 HP, \u0448\u0430\u0433 +3, \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430 \u0411\u0430\u0437\u0435 (1 \u0443\u0440\u043E\u043D, \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442).<br/>
    \u2022 <b>\u041F\u043B\u0435\u0432\u0430\u043A\u0430 (4 \u0411\u0438\u043E):</b> 1 HP, \u0448\u0430\u0433 +2, \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0438 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043E \u0441\u043B\u0435\u0434. \u0445\u043E\u0434\u0430 (1 \u0443\u0440\u043E\u043D, \u041D\u0415 \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442).<br/>
    \u2022 <b>\u0411\u0435\u0433\u0435\u043C\u043E\u0442 (5 \u0411\u0438\u043E):</b> 2 HP, \u0448\u0430\u0433 +3, \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430 \u0411\u0430\u0437\u0435 (2 \u0443\u0440\u043E\u043D\u0430, \u043F\u043E\u0433\u0438\u0431\u0430\u0435\u0442; \u0440\u0430\u043D\u0435\u043D\u044B\u0439 \u0441 1 HP \u0438\u0434\u0451\u0442 \u0434\u0430\u043B\u044C\u0448\u0435 \u0438 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0431\u044C\u0451\u0442 \u043D\u0430 2 \u0443\u0440\u043E\u043D\u0430).</p>
    <p><b>\u0428\u0430\u0433 3. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 (\u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0436\u0443\u043A\u043E\u0432 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0432\u044B):</b> \u0436\u0443\u043A\u0438 \u0438\u0434\u0443\u0442 \u043F\u043E \u043A\u043B\u0435\u0442\u043A\u0435 \u0432\u0432\u0435\u0440\u0445. \u041D\u0430 \u041C\u0438\u043D\u0435 \u2014 1 \u0443\u0440\u043E\u043D \u0432\u0441\u0435\u043C \u0436\u0443\u043A\u0430\u043C \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435.<br/>
    \u2022 <b>\xAB\u0420\u044B\u0432\u043E\u043A \u0420\u043E\u044F\xBB (3 \u0411\u0438\u043E \u0437\u0430 \u0432\u0441\u0435\u0445, 1 \u0440\u0430\u0437 \u0437\u0430 \u0445\u043E\u0434):</b> \u0412\u0421\u0415 \u0436\u0443\u043A\u0438 \u0434\u0435\u043B\u0430\u044E\u0442 +1 \u0448\u0430\u0433 \u0432\u0432\u0435\u0440\u0445 (\u041F\u043B\u0435\u0432\u0430\u043A\u0438 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u043C\u043E\u0433\u0443\u0442 \u0441\u0442\u043E\u044F\u0442\u044C).</p>
    <p><b>\u0428\u0430\u0433 4. \u0410\u0442\u0430\u043A\u0430:</b> \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0442\u0440\u0435\u043B\u044F\u044E\u0442 \u041F\u043B\u0435\u0432\u0430\u043A\u0438 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B, \u0437\u0430\u0442\u0435\u043C \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430 \u0411\u0430\u0437\u0435. \u0412 \u043A\u043E\u043D\u0446\u0435 \u0440\u0430\u0443\u043D\u0434\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0431\u0435\u0434\u0430 \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432; \u0435\u0441\u043B\u0438 \u043D\u0435\u0442 \u2014 \u0441\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u0422\u0430\u0439\u043C\u0435\u0440 \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \u043D\u0430 +1 (\u043F\u043E\u0441\u043B\u0435 29-\u0433\u043E \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u0420\u043E\u0439).</p>
  </div>
`;

  // src/engine.ts
  var GameEngine = class extends eventemitter3_default {
    state;
    queue = [];
    fastForward = false;
    constructor() {
      super();
      this.state = this.buildInitialState("title");
    }
    buildInitialState(screen) {
      const st = {
        screen,
        round: 1,
        activeRole: "logist",
        subPhase: "logist_dice",
        basePos: 2,
        power: 2,
        parts: 2,
        turrets: 0,
        rocketFuel: 0,
        chasms: INITIAL_CHASMS.map((c) => ({ ...c, invested: 0, cleared: false })),
        mines: [],
        swarms: [],
        nextMineId: 1,
        nextSwarmId: 1,
        biomass: 2,
        spawnsThisTurn: 0,
        rushUsedThisTurn: false,
        lastDice: null,
        defenderActionDone: false,
        phaseBusy: false,
        result: null,
        logs: [],
        nextLogId: 1
      };
      this.pushLogTo(
        st,
        null,
        "info",
        `\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u0442\u0430 (2 \u043F\u0440\u043E\u0442\u0438\u0432 1): \u0411\u0430\u0437\u0430 \u043D\u0430 \u043A\u043B. 2 (\u041C\u043E\u0449\u043D. 2, 2 \u0414\u0435\u0442.). \u041E\u0431\u0440\u044B\u0432\u044B: 7 (3\u0414), 12 (4\u0414), 17 (4\u0414). \u041B\u0438\u043C\u0438\u0442: ${MAX_ROUNDS} \u0440\u0430\u0443\u043D\u0434\u043E\u0432.`
      );
      return st;
    }
    startNewGame() {
      this.queue = [];
      this.fastForward = false;
      this.state = this.buildInitialState("playing");
      this.emit("stateChanged", this.state);
    }
    pushLogTo(st, role, tone, text) {
      st.logs.unshift({
        id: st.nextLogId++,
        round: st.round,
        role,
        tone,
        text
      });
      if (st.logs.length > 90) {
        st.logs.length = 90;
      }
    }
    log(role, tone, text) {
      this.pushLogTo(this.state, role, tone, text);
    }
    emitVisual(ev) {
      this.emit("visualEvent", ev);
    }
    // ==================== TURN 1: LOGIST ====================
    rollLogistDice(forcedRoll) {
      if (this.state.screen !== "playing" || this.state.activeRole !== "logist" || this.state.subPhase !== "logist_dice" || this.state.phaseBusy) {
        return;
      }
      const roll = forcedRoll !== void 0 ? Math.max(1, Math.min(6, Math.floor(forcedRoll))) : 1 + Math.floor(Math.random() * 6);
      const inSilo = this.state.basePos === 20;
      const baseParts = inSilo ? 3 : 1;
      const bonusPart = roll <= this.state.power;
      const totalParts = baseParts + (bonusPart ? 1 : 0);
      this.state.parts += totalParts;
      const summary = bonusPart ? `+${totalParts} \u0414\u0435\u0442. (\u0431\u0430\u0437\u0430 +${baseParts}, D6\u2264${this.state.power} +1)` : `+${totalParts} \u0414\u0435\u0442. (D6>${this.state.power})`;
      this.state.lastDice = {
        roll,
        baseParts,
        bonusPart,
        totalParts,
        inSilo,
        summary
      };
      this.log("logist", bonusPart ? "good" : "info", `\u{1F3B2} \u041B\u043E\u0433\u0438\u0441\u0442 \u0432\u044B\u0431\u0440\u043E\u0441\u0438\u043B [${roll}]: ${summary}. \u0412\u0441\u0435\u0433\u043E: ${this.state.parts} \u0414\u0435\u0442.`);
      this.emitVisual({ type: "dice", roll, baseParts, bonusPart, totalParts });
      this.emitVisual({ type: "partGain", amount: totalParts, source: "dice" });
      this.state.subPhase = "logist_action";
      this.emit("stateChanged", this.state);
    }
    doLogistMove1() {
      if (!this.isLogistActionReady()) return false;
      const check = canLogistMove1(this.state);
      if (!check.allowed) return false;
      const from = this.state.basePos;
      this.state.basePos = check.targetPos;
      this.log("logist", "info", `\u25B6 \u041B\u043E\u0433\u0438\u0441\u0442: \u0415\u0445\u0430\u0442\u044C +1 (0 \u0414\u0435\u0442.): \u0411\u0430\u0437\u0430 \u043A\u043B. ${from} \u2192 ${this.state.basePos}.`);
      this.emitVisual({ type: "baseMove", from, to: this.state.basePos, boost: false });
      this.startDefenderTurn();
      return true;
    }
    doLogistMove2() {
      if (!this.isLogistActionReady()) return false;
      const check = canLogistMove2(this.state);
      if (!check.allowed) return false;
      const from = this.state.basePos;
      this.state.parts -= 1;
      this.state.basePos = check.targetPos;
      this.log("logist", "good", `\u{1F525} \u041B\u043E\u0433\u0438\u0441\u0442: \u0415\u0445\u0430\u0442\u044C +2 (1 \u0414\u0435\u0442.): \u0411\u0430\u0437\u0430 \u043A\u043B. ${from} \u2192 ${this.state.basePos}.`);
      this.emitVisual({ type: "baseMove", from, to: this.state.basePos, boost: true });
      this.startDefenderTurn();
      return true;
    }
    doLogistUpgradePower() {
      if (!this.isLogistActionReady()) return false;
      const check = canLogistUpgradePower(this.state);
      if (!check.allowed) return false;
      this.state.parts -= check.cost;
      this.state.power += 1;
      const costTxt = check.cost > 0 ? `${check.cost} \u0414\u0435\u0442.` : "0 \u0414\u0435\u0442.";
      this.log("logist", "good", `\u{1F50B} \u041B\u043E\u0433\u0438\u0441\u0442: \u0417\u0430\u0432\u043E\u0434 (${costTxt}) \u2192 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C ${this.state.power}/6.`);
      this.emitVisual({ type: "powerUp", power: this.state.power });
      this.startDefenderTurn();
      return true;
    }
    doLogistDismantleStay() {
      if (!this.isLogistActionReady() || !canLogistDismantleStay(this.state)) return false;
      this.state.parts += 1;
      this.log("logist", "good", `\u{1F527} \u041B\u043E\u0433\u0438\u0441\u0442: \u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u2192 +1 \u0414\u0435\u0442\u0430\u043B\u044C (\u0432\u0441\u0435\u0433\u043E ${this.state.parts}).`);
      this.emitVisual({ type: "partGain", amount: 1, source: "dismantle" });
      this.startDefenderTurn();
      return true;
    }
    doLogistDismantleBack() {
      if (!this.isLogistActionReady() || !canLogistDismantleBack(this.state)) return false;
      const from = this.state.basePos;
      this.state.basePos -= 1;
      this.state.parts += 2;
      this.log("logist", "good", `\u{1F527} \u041B\u043E\u0433\u0438\u0441\u0442: \u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u0441\u043E \u0441\u043F\u0443\u0441\u043A\u043E\u043C (\u043A\u043B. ${from} \u2192 ${this.state.basePos}) \u2192 +2 \u0414\u0435\u0442\u0430\u043B\u0438!`);
      this.emitVisual({ type: "baseMove", from, to: this.state.basePos, boost: false });
      this.emitVisual({ type: "partGain", amount: 2, source: "dismantle" });
      this.startDefenderTurn();
      return true;
    }
    doLogistInvestChasm(amount) {
      if (!this.isLogistActionReady()) return false;
      const check = canLogistInvestChasm(this.state);
      if (!check.allowed || !check.chasm) return false;
      const cleanAmount = Math.max(1, Math.min(check.maxInvest, Math.floor(amount)));
      if (cleanAmount < 1) return false;
      const chasm = check.chasm;
      this.state.parts -= cleanAmount;
      chasm.invested += cleanAmount;
      if (chasm.invested >= chasm.cost) {
        chasm.cleared = true;
        const from = this.state.basePos;
        this.state.basePos = chasm.cell;
        this.log(
          "logist",
          "good",
          `\u{1F9F1} \u041B\u043E\u0433\u0438\u0441\u0442 \u0432\u043B\u043E\u0436\u0438\u043B ${cleanAmount} \u0414\u0435\u0442. \u0432 \u041E\u0431\u0440\u044B\u0432 (\u043A\u043B. ${chasm.cell}) \u2014 \u041E\u0411\u0420\u042B\u0412 \u0423\u0411\u0420\u0410\u041D! \u0411\u0430\u0437\u0430 \u0441\u0440\u0430\u0437\u0443 \u0448\u0430\u0433\u043D\u0443\u043B\u0430 \u043D\u0430 \u043A\u043B. ${chasm.cell}!`
        );
        this.emitVisual({
          type: "chasmInvest",
          cell: chasm.cell,
          amount: cleanAmount,
          invested: chasm.invested,
          cost: chasm.cost,
          cleared: true
        });
        this.emitVisual({ type: "baseMove", from, to: this.state.basePos, boost: false });
      } else {
        this.log(
          "logist",
          "good",
          `\u{1F9F1} \u041B\u043E\u0433\u0438\u0441\u0442 \u0432\u043B\u043E\u0436\u0438\u043B ${cleanAmount} \u0414\u0435\u0442. \u0432 \u041E\u0431\u0440\u044B\u0432 (\u043A\u043B. ${chasm.cell}): ${chasm.invested}/${chasm.cost}.`
        );
        this.emitVisual({
          type: "chasmInvest",
          cell: chasm.cell,
          amount: cleanAmount,
          invested: chasm.invested,
          cost: chasm.cost,
          cleared: false
        });
      }
      this.startDefenderTurn();
      return true;
    }
    doLogistFuelRocket() {
      if (!this.isLogistActionReady()) return false;
      const check = canLogistFuelRocket(this.state);
      if (!check.allowed) return false;
      this.state.parts -= 1;
      this.state.rocketFuel += 1;
      this.log(
        "logist",
        "good",
        `\u{1F680} \u041B\u043E\u0433\u0438\u0441\u0442: \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u0420\u0430\u043A\u0435\u0442\u044B (-1 \u0414\u0435\u0442.) \u2192 ${this.state.rocketFuel}/${ROCKET_FUEL_TARGET}!`
      );
      this.emitVisual({ type: "rocketFuel", fuel: this.state.rocketFuel });
      this.startDefenderTurn();
      return true;
    }
    isLogistActionReady() {
      return this.state.screen === "playing" && this.state.activeRole === "logist" && this.state.subPhase === "logist_action" && !this.state.phaseBusy;
    }
    // ==================== TURN 2: DEFENDER ====================
    startDefenderTurn() {
      this.state.activeRole = "defender";
      this.state.subPhase = "defender_turn";
      this.state.defenderActionDone = false;
      this.log("defender", "info", `\u{1F6E1} \u0425\u043E\u0434 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0438\u0442 \u043A \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u0443 (\u043E\u0431\u0449\u0438\u0435 \u0414\u0435\u0442\u0430\u043B\u0438: ${this.state.parts}).`);
      this.emit("stateChanged", this.state);
    }
    isDefenderReady() {
      return this.state.screen === "playing" && this.state.activeRole === "defender" && this.state.subPhase === "defender_turn" && !this.state.phaseBusy;
    }
    isCellEmptyForMine(lane, pos) {
      if (!isInBaseZone(this.state.basePos, pos)) return false;
      const hasMine = this.state.mines.some((m) => m.lane === lane && m.pos === pos);
      const hasBug = this.state.swarms.some((s) => s.lane === lane && s.pos === pos);
      return !hasMine && !hasBug;
    }
    doDefenderBuyTurret() {
      if (!this.isDefenderReady() || !canDefenderBuyTurret(this.state)) return false;
      this.state.parts -= 1;
      this.state.turrets += 1;
      this.log("defender", "good", `\u{1F6E1} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A \u043A\u0443\u043F\u0438\u043B \u0422\u0443\u0440\u0435\u043B\u044C (1 \u0414\u0435\u0442.) \u2192 \u043D\u0430 \u0411\u0430\u0437\u0435 ${this.state.turrets}/${MAX_TURRETS}.`);
      this.emitVisual({ type: "turretBuilt", turrets: this.state.turrets });
      this.emit("stateChanged", this.state);
      return true;
    }
    doDefenderBuyMine(lane, pos, relocateMineId) {
      if (!this.isDefenderReady() || !canDefenderBuyMine(this.state)) return false;
      if (!this.isCellEmptyForMine(lane, pos)) return false;
      if (this.state.mines.length >= MAX_MINES) {
        const targetMine = relocateMineId !== void 0 ? this.state.mines.find((m) => m.id === relocateMineId) : this.state.mines[0];
        if (!targetMine) return false;
        const fromLane = targetMine.lane;
        const fromPos = targetMine.pos;
        const oldCoord = formatCoord(fromLane, fromPos);
        this.state.parts -= 1;
        targetMine.lane = lane;
        targetMine.pos = pos;
        this.log(
          "defender",
          "good",
          `\u{1F4A3} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A \u043A\u0443\u043F\u0438\u043B \u041C\u0438\u043D\u0443 (1 \u0414\u0435\u0442., \u043B\u0438\u043C\u0438\u0442 ${MAX_MINES}): \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430 ${oldCoord} \u2192 ${formatCoord(lane, pos)}.`
        );
        this.emitVisual({
          type: "minePlaced",
          lane,
          pos,
          relocated: true,
          fromLane,
          fromPos,
          mineId: targetMine.id
        });
      } else {
        this.state.parts -= 1;
        const newMineId = this.state.nextMineId++;
        this.state.mines.push({ id: newMineId, lane, pos });
        this.log(
          "defender",
          "good",
          `\u{1F4A3} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A \u043A\u0443\u043F\u0438\u043B \u041C\u0438\u043D\u0443 (1 \u0414\u0435\u0442.) \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u0430 ${formatCoord(lane, pos)} (${this.state.mines.length}/${MAX_MINES}).`
        );
        this.emitVisual({ type: "minePlaced", lane, pos, relocated: false, mineId: newMineId });
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    doDefenderShoot(swarmId) {
      if (!this.isDefenderReady() || !canDefenderShoot(this.state)) return false;
      const idx = this.state.swarms.findIndex((s) => s.id === swarmId);
      if (idx === -1) return false;
      const sw = this.state.swarms[idx];
      if (!isInShootRange(this.state.basePos, sw.pos)) return false;
      const unit = SWARM_UNITS[sw.kind];
      sw.hp -= 1;
      const killed = sw.hp <= 0;
      if (killed) {
        this.state.swarms.splice(idx, 1);
      }
      this.state.defenderActionDone = true;
      this.log(
        "defender",
        "good",
        killed ? `\u{1F3AF} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A: \u0412\u044B\u0441\u0442\u0440\u0435\u043B (0 \u0414\u0435\u0442.) \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u043B ${unit.name} \u043D\u0430 ${formatCoord(sw.lane, sw.pos)}!` : `\u{1F3AF} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A: \u0412\u044B\u0441\u0442\u0440\u0435\u043B (0 \u0414\u0435\u0442.) \u0440\u0430\u043D\u0438\u043B ${unit.name} \u043D\u0430 ${formatCoord(sw.lane, sw.pos)} (\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${sw.hp}/${sw.maxHp} HP).`
      );
      this.emitVisual({ type: "defenderShot", swarmId: sw.id, lane: sw.lane, pos: sw.pos, killed, kind: sw.kind });
      this.emit("stateChanged", this.state);
      return true;
    }
    doDefenderSapper(lane, pos, relocateMineId) {
      if (!this.isDefenderReady()) return false;
      const check = canDefenderSapper(this.state);
      if (!check.allowed) return false;
      if (!this.isCellEmptyForMine(lane, pos)) return false;
      if (check.mode === "free_new") {
        const newMineId = this.state.nextMineId++;
        this.state.mines.push({ id: newMineId, lane, pos });
        this.state.defenderActionDone = true;
        this.log(
          "defender",
          "good",
          `\u{1F527} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A (\u0421\u0430\u043F\u0451\u0440, 0 \u0414\u0435\u0442.): \u0432 \u0437\u043E\u043D\u0435 0 \u043C\u0438\u043D \u2014 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u043E\u0432\u0443\u044E \u041C\u0438\u043D\u0443 \u043D\u0430 ${formatCoord(lane, pos)}!`
        );
        this.emitVisual({ type: "minePlaced", lane, pos, relocated: false, mineId: newMineId });
      } else {
        const pool = check.mode === "relocate_zone" ? getMinesInBaseZone(this.state) : this.state.mines;
        const mine = relocateMineId !== void 0 ? pool.find((m) => m.id === relocateMineId) : pool[0];
        if (!mine) return false;
        const fromLane = mine.lane;
        const fromPos = mine.pos;
        const oldCoord = formatCoord(fromLane, fromPos);
        mine.lane = lane;
        mine.pos = pos;
        this.state.defenderActionDone = true;
        this.log(
          "defender",
          "good",
          `\u{1F527} \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A (\u0421\u0430\u043F\u0451\u0440, 0 \u0414\u0435\u0442.): \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u043B \u041C\u0438\u043D\u0443 ${oldCoord} \u2192 ${formatCoord(lane, pos)}.`
        );
        this.emitVisual({
          type: "minePlaced",
          lane,
          pos,
          relocated: true,
          fromLane,
          fromPos,
          mineId: mine.id
        });
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    finishDefenderTurn() {
      if (!this.isDefenderReady()) return;
      this.startOverseerTurn();
    }
    // ==================== TURN 3: SWARM OVERSEER ====================
    startOverseerTurn() {
      this.state.activeRole = "overseer";
      this.state.subPhase = "overseer_spawn";
      this.state.spawnsThisTurn = 0;
      this.state.rushUsedThisTurn = false;
      for (const sw of this.state.swarms) { sw.justSpawned = false; }
      const gain = getBiomassIncome(this.state.basePos);
      const prev = this.state.biomass;
      this.state.biomass = Math.min(MAX_BIOMASS, prev + gain);
      const actualGain = this.state.biomass - prev;
      this.log(
        "overseer",
        "swarm",
        `\u{1F982} \u0425\u043E\u0434 \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044F \u0420\u043E\u044F: +${actualGain} \u0411\u0438\u043E (\u0434\u043E\u0445\u043E\u0434 +${gain} \u043D\u0430 \u043A\u043B. ${this.state.basePos}) \u2192 \u0437\u0430\u043F\u0430\u0441 ${this.state.biomass}/${MAX_BIOMASS}.`
      );
      this.emitVisual({ type: "biomassGain", amount: actualGain, total: this.state.biomass });
      this.emit("stateChanged", this.state);
    }
    detonateMineAt(lane, pos) {
      const mineIdx = this.state.mines.findIndex((m) => m.lane === lane && m.pos === pos);
      if (mineIdx === -1) return;
      this.state.mines.splice(mineIdx, 1);
      let killedCount = 0;
      let woundedCount = 0;
      const survivors = [];
      for (const sw of this.state.swarms) {
        if (sw.lane === lane && sw.pos === pos) {
          sw.hp -= 1;
          if (sw.hp <= 0) {
            killedCount += 1;
          } else {
            woundedCount += 1;
            survivors.push(sw);
          }
        } else {
          survivors.push(sw);
        }
      }
      this.state.swarms = survivors;
      const partsTxt = [];
      if (killedCount > 0) partsTxt.push(`\u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u043E: ${killedCount}`);
      if (woundedCount > 0) partsTxt.push(`\u0440\u0430\u043D\u0435\u043D\u043E: ${woundedCount}`);
      this.log(
        null,
        "good",
        `\u{1F4A5} \u041C\u0418\u041D\u0410 \u043D\u0430 ${formatCoord(lane, pos)} \u0432\u0437\u043E\u0440\u0432\u0430\u043B\u0430\u0441\u044C (\u22121 HP \u0432\u0441\u0435\u043C \u0436\u0443\u043A\u0430\u043C \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435: ${partsTxt.join(", ") || "0"})!`
      );
      this.emitVisual({ type: "mineExplode", lane, pos, killedCount, woundedCount });
    }
    doOverseerSpawn(kind, lane) {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_spawn" || this.state.phaseBusy) {
        return false;
      }
      if (!canOverseerSpawn(this.state, kind)) return false;
      const unit = SWARM_UNITS[kind];
      const spawnPos = getSpawnPointCell(this.state.basePos);
      this.state.biomass -= unit.cost;
      this.state.spawnsThisTurn += 1;
      const sw = {
        id: this.state.nextSwarmId++,
        kind,
        lane,
        pos: spawnPos,
        hp: unit.maxHp,
        maxHp: unit.maxHp,
        movedThisTurn: false,
        justSpawned: true
      };
      this.state.swarms.push(sw);
      this.log(
        "overseer",
        "swarm",
        `\u{1F95A} \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F \u0432\u044B\u043F\u0443\u0441\u0442\u0438\u043B ${unit.name} (${unit.cost} \u0411\u0438\u043E) \u043D\u0430 ${formatCoord(lane, spawnPos)}.`
      );
      this.emitVisual({ type: "swarmSpawn", swarmId: sw.id, lane, pos: spawnPos, kind });
      if (getMineAt(this.state, lane, spawnPos)) {
        this.detonateMineAt(lane, spawnPos);
      }
      if (this.state.spawnsThisTurn >= MAX_SPAWNS_PER_TURN) {
        this.enterOverseerMove();
        return true;
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    finishOverseerSpawn() {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_spawn" || this.state.phaseBusy) {
        return;
      }
      this.enterOverseerMove();
    }
    enterOverseerMove() {
      this.state.subPhase = "overseer_move";
      for (const sw of this.state.swarms) {
        sw.movedThisTurn = false;
      }
      if (this.state.swarms.length === 0) {
        this.emit("stateChanged", this.state);
        return;
      }
      this.emit("stateChanged", this.state);
    }
    moveBugSteps(sw, steps, isRush = false) {
      const unit = SWARM_UNITS[sw.kind];
      const startPos = sw.pos;
      const baseZoneMin = Math.max(0, this.state.basePos - 3);
      for (let s = 0; s < steps; s++) {
        if (!this.state.swarms.some((b) => b.id === sw.id)) break;
        if (unit.ranged) {
          if (sw.pos >= baseZoneMin) break;
        } else {
          if (sw.pos >= this.state.basePos) break;
        }
        sw.pos = Math.min(20, sw.pos + 1);
        if (getMineAt(this.state, sw.lane, sw.pos)) {
          this.detonateMineAt(sw.lane, sw.pos);
          if (!this.state.swarms.some((b) => b.id === sw.id)) break;
        }
        if (unit.ranged && sw.pos >= baseZoneMin) break;
        if (!unit.ranged && sw.pos >= this.state.basePos) break;
      }
      if (sw.pos !== startPos) {
        this.emitVisual({
          type: "swarmMove",
          swarmId: sw.id,
          lane: sw.lane,
          from: startPos,
          to: sw.pos,
          kind: sw.kind,
          isRush
        });
      }
    }
    doOverseerMoveBug(swarmId) {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_move" || this.state.phaseBusy) {
        return false;
      }
      const sw = this.state.swarms.find((b) => b.id === swarmId && !b.movedThisTurn);
      if (!sw) return false;
      const unit = SWARM_UNITS[sw.kind];
      const from = sw.pos;
      sw.movedThisTurn = true;
      this.moveBugSteps(sw, unit.speed, false);
      const alive = this.state.swarms.some((b) => b.id === swarmId);
      if (alive) {
        if (sw.pos !== from) {
          this.log("overseer", "swarm", `\u{1F982} ${unit.name}: ${formatCoord(sw.lane, from)} \u2192 ${formatCoord(sw.lane, sw.pos)}.`);
        } else {
          this.log("overseer", "info", `\u{1F982} ${unit.name} \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u043D\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 ${formatCoord(sw.lane, sw.pos)}.`);
        }
      }
      this.emit("stateChanged", this.state);
      return true;
    }
    doOverseerMoveAll() {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_move" || this.state.phaseBusy) {
        return false;
      }
      const priority = { begemot: 0, roevik: 1, plevaka: 2 };
      const unmovedIds = this.state.swarms.filter((b) => !b.movedThisTurn).sort((a, b) => priority[a.kind] - priority[b.kind] || b.pos - a.pos).map((b) => b.id);
      if (unmovedIds.length === 0) return false;
      let movedCount = 0;
      for (const id of unmovedIds) {
        const sw = this.state.swarms.find((b) => b.id === id);
        if (!sw || sw.movedThisTurn) continue;
        sw.movedThisTurn = true;
        const from = sw.pos;
        this.moveBugSteps(sw, SWARM_UNITS[sw.kind].speed, false);
        if (sw.pos !== from) movedCount += 1;
      }
      this.log("overseer", "swarm", `\u{1F982} \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0420\u043E\u044F: \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u043E \u0436\u0443\u043A\u043E\u0432 \u2014 ${movedCount}.`);
      this.emit("stateChanged", this.state);
      return true;
    }
    doOverseerRush() {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_move" || this.state.phaseBusy) {
        return false;
      }
      if (!canOverseerRush(this.state)) return false;
      this.state.biomass -= SWARM_RUSH_COST;
      this.state.rushUsedThisTurn = true;
      this.emitVisual({ type: "swarmRush" });
      const priority = { begemot: 0, roevik: 1, plevaka: 2 };
      const bugIds = this.state.swarms.slice().sort((a, b) => priority[a.kind] - priority[b.kind] || b.pos - a.pos).map((b) => b.id);
      for (const id of bugIds) {
        const sw = this.state.swarms.find((b) => b.id === id);
        if (!sw) continue;
        this.moveBugSteps(sw, 1, true);
      }
      this.log("overseer", "warn", `\u26A1 \u0420\u042B\u0412\u041E\u041A \u0420\u041E\u042F (${SWARM_RUSH_COST} \u0411\u0438\u043E): \u0432\u0441\u0435 \u0436\u0443\u043A\u0438 \u0441\u0434\u0435\u043B\u0430\u043B\u0438 +1 \u0448\u0430\u0433 \u0432\u0432\u0435\u0440\u0445!`);
      this.emit("stateChanged", this.state);
      return true;
    }
    startOverseerAttack() {
      if (this.state.screen !== "playing" || this.state.activeRole !== "overseer" || this.state.subPhase !== "overseer_move" || this.state.phaseBusy) {
        return;
      }
      if (this.state.swarms.some((b) => !b.movedThisTurn)) {
        this.doOverseerMoveAll();
      }
      this.state.subPhase = "overseer_attack";
      this.state.phaseBusy = true;
      const rangedIds = this.state.swarms.filter((s) => s.kind === "plevaka" && !s.justSpawned && (isInBaseZone(this.state.basePos, s.pos) || s.pos === this.state.basePos)).map((s) => s.id);
      const meleeIds = this.state.swarms.filter((s) => s.kind !== "plevaka" && s.pos === this.state.basePos).map((s) => s.id);
      const attackerQueue = [...rangedIds, ...meleeIds];
      if (attackerQueue.length === 0) {
        this.log("overseer", "info", "\u{1F982} \u0410\u0442\u0430\u043A\u0430 \u0420\u043E\u044F: \u043D\u0438 \u043E\u0434\u0438\u043D \u0436\u0443\u043A \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u043B \u0434\u043E \u0411\u0430\u0437\u044B.");
        this.emit("stateChanged", this.state);
        this.schedule(0.35, () => this.finishRound());
        return;
      }
      this.emit("stateChanged", this.state);
      this.schedule(0.28, () => this.resolveNextAttacker(attackerQueue));
    }
    resolveNextAttacker(attackerQueue) {
      if (this.state.screen !== "playing") return;
      if (attackerQueue.length === 0) {
        this.schedule(0.35, () => this.finishRound());
        return;
      }
      const id = attackerQueue.shift();
      const idx = this.state.swarms.findIndex((s) => s.id === id);
      if (idx === -1) {
        this.resolveNextAttacker(attackerQueue);
        return;
      }
      const sw = this.state.swarms[idx];
      const unit = SWARM_UNITS[sw.kind];
      if (unit.ranged) {
        this.emitVisual({
          type: "acidShot",
          lane: sw.lane,
          fromPos: sw.pos,
          toPos: this.state.basePos
        });
        this.log(
          "overseer",
          "danger",
          `\u{1F9EA} \u041F\u043B\u0435\u0432\u0430\u043A\u0430 \u0441 ${formatCoord(sw.lane, sw.pos)} \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u0438\u043B\u0430 \u043F\u043E \u0411\u0430\u0437\u0435 (1 \u0443\u0440\u043E\u043D, \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B)!`
        );
        const fatal = this.applyDamageToBase(1);
        if (fatal) return;
      } else {
        this.state.swarms.splice(idx, 1);
        this.emitVisual({
          type: "meleeAttack",
          lane: sw.lane,
          pos: this.state.basePos,
          kind: sw.kind,
          damage: unit.damage
        });
        this.log(
          "overseer",
          "danger",
          `\u{1F4A5} ${unit.name} \u043D\u0430 \u0411\u0430\u0437\u0435 (\u043A\u043B. ${this.state.basePos}) \u043D\u0430\u043D\u0451\u0441 ${unit.damage} \u0443\u0440\u043E\u043D(\u0430) \u0438 \u043F\u043E\u0433\u0438\u0431!`
        );
        const fatal = this.applyDamageToBase(unit.damage);
        if (fatal) return;
      }
      this.emit("stateChanged", this.state);
      this.schedule(0.48, () => this.resolveNextAttacker(attackerQueue));
    }
    /** Applies `amount` damage to Base, 1 point at a time: Turret -> Power -1 -> Base -1. Returns true if Swarm wins. */
    applyDamageToBase(amount) {
      for (let i = 0; i < amount; i++) {
        if (this.state.turrets > 0) {
          this.state.turrets -= 1;
          this.log(null, "good", `\u{1F6E1} \u0422\u0443\u0440\u0435\u043B\u044C \u043F\u043E\u0433\u0430\u0441\u0438\u043B\u0430 1 \u0443\u0440\u043E\u043D \u0438 \u0441\u043D\u044F\u0442\u0430 (\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${this.state.turrets}/${MAX_TURRETS}).`);
          this.emitVisual({ type: "turretBlock", turretsLeft: this.state.turrets, pos: this.state.basePos });
        } else if (this.state.power > 0) {
          this.state.power -= 1;
          this.log(null, "warn", `\u26A1 \u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0437\u0430\u0432\u043E\u0434! \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0441\u043D\u0438\u0436\u0435\u043D\u0430 \u0434\u043E ${this.state.power}/6.`);
          this.emitVisual({ type: "powerHit", powerLeft: this.state.power, pos: this.state.basePos });
        } else {
          const from = this.state.basePos;
          this.state.basePos -= 1;
          this.log(null, "danger", `\u{1F480} \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C 0 \u2014 \u0411\u0410\u0417\u0410 \u041E\u0422\u041A\u0410\u0422\u0418\u041B\u0410\u0421\u042C: \u043A\u043B. ${from} \u2192 ${this.state.basePos}!`);
          this.emitVisual({ type: "baseRollback", from, to: this.state.basePos });
          if (this.state.basePos < 0) {
            this.triggerSwarmVictory(
              "\u{1F982} \u041F\u041E\u0411\u0415\u0414\u0410 \u041F\u041E\u0412\u0415\u041B\u0418\u0422\u0415\u041B\u042F \u0420\u041E\u042F!",
              "\u0411\u0430\u0437\u0430 \u043E\u0442\u043A\u0430\u0442\u0438\u043B\u0430\u0441\u044C \u043D\u0438\u0436\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 0! \u0420\u043E\u0439 \u043F\u0440\u043E\u0440\u0432\u0430\u043B \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440 \u0438 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u043B \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u0443\u044E \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0443."
            );
            return true;
          }
        }
      }
      return false;
    }
    // ==================== END OF ROUND & VICTORY/DEFEAT ====================
    finishRound() {
      if (this.state.screen !== "playing") return;
      this.state.phaseBusy = false;
      this.fastForward = false;
      if (this.state.basePos === 20 && this.state.power >= 4 && this.state.rocketFuel >= ROCKET_FUEL_TARGET) {
        this.triggerEngineersVictory();
        return;
      }
      if (this.state.round >= MAX_ROUNDS) {
        this.triggerSwarmVictory(
          "\u{1F982} \u041F\u041E\u0411\u0415\u0414\u0410 \u041F\u041E\u0412\u0415\u041B\u0418\u0422\u0415\u041B\u042F \u0420\u041E\u042F!",
          `\u0418\u0441\u0442\u0435\u043A\u043B\u0438 \u0432\u0441\u0435 ${MAX_ROUNDS} \u0440\u0430\u0443\u043D\u0434\u043E\u0432! \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B \u043D\u0435 \u0443\u0441\u043F\u0435\u043B\u0438 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0420\u0430\u043A\u0435\u0442\u0443 (\u0411\u0430\u0437\u0430: \u043A\u043B. ${this.state.basePos}, \u041C\u043E\u0449\u043D. ${this.state.power}, \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 ${this.state.rocketFuel}/${ROCKET_FUEL_TARGET}).`
        );
        return;
      }
      this.state.round += 1;
      this.state.activeRole = "logist";
      this.state.subPhase = "logist_dice";
      this.state.lastDice = null;
      this.state.defenderActionDone = false;
      this.log(
        "logist",
        "info",
        `\u2550\u2550\u2550 \u0420\u0430\u0443\u043D\u0434 ${this.state.round} / ${MAX_ROUNDS}: \u0445\u043E\u0434 \u041B\u043E\u0433\u0438\u0441\u0442\u0430 \u2550\u2550\u2550`
      );
      this.emit("stateChanged", this.state);
    }
    triggerEngineersVictory() {
      this.queue = [];
      this.state.phaseBusy = false;
      this.state.screen = "gameover";
      this.state.result = {
        winner: "engineers",
        title: "\u{1F680} \u041F\u041E\u0411\u0415\u0414\u0410 \u0418\u041D\u0416\u0415\u041D\u0415\u0420\u041E\u0412! \u0417\u0410\u041F\u0423\u0421\u041A \u0420\u0410\u041A\u0415\u0422\u042B!",
        reason: `\u041D\u0430 \u0440\u0430\u0443\u043D\u0434\u0435 ${this.state.round}/${MAX_ROUNDS} \u041B\u043E\u0433\u0438\u0441\u0442 \u0438 \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A \u0443\u0434\u0435\u0440\u0436\u0430\u043B\u0438 \u0428\u0430\u0445\u0442\u0443 (\u043A\u043B. 20) \u0441 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C\u044E ${this.state.power}/6 \u0438 \u043F\u043E\u043B\u043D\u043E\u0439 \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u043E\u0439 ${ROCKET_FUEL_TARGET}/${ROCKET_FUEL_TARGET}!`
      };
      this.log(null, "good", "\u{1F680} \u0420\u0410\u041A\u0415\u0422\u0410 \u0417\u0410\u041F\u0423\u0429\u0415\u041D\u0410! \u041F\u043E\u0431\u0435\u0434\u0430 \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432 (\u041B\u043E\u0433\u0438\u0441\u0442 + \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A)!");
      this.emitVisual({ type: "launch" });
      this.emit("stateChanged", this.state);
    }
    triggerSwarmVictory(title, reason) {
      this.queue = [];
      this.state.phaseBusy = false;
      this.state.screen = "gameover";
      this.state.result = {
        winner: "swarm",
        title,
        reason
      };
      this.log("overseer", "danger", `${title} ${reason}`);
      this.emitVisual({ type: "swarmVictory" });
      this.emit("stateChanged", this.state);
    }
    speedUpPending() {
      this.fastForward = true;
      this.stepTime(10);
    }
    schedule(delay, fn) {
      if (this.fastForward) {
        fn();
        return;
      }
      this.queue.push({ delay, fn });
    }
    stepTime(dt) {
      if (this.queue.length === 0) return;
      let remaining = dt;
      while (this.queue.length > 0 && remaining >= 0) {
        const head = this.queue[0];
        if (remaining >= head.delay) {
          remaining -= head.delay;
          this.queue.shift();
          head.fn();
        } else {
          head.delay -= remaining;
          break;
        }
      }
    }
  };

  // src/audio.ts
  var AudioManager = class {
    sound;
    bgm;
    muted = false;
    unlocked = false;
    bind(soundManager, muted) {
      this.sound = soundManager;
      this.muted = muted;
      this.sound.mute = muted;
    }
    unlockAndStartBgm() {
      if (!this.sound) return;
      this.unlocked = true;
      try {
        const ctx = this.sound.context;
        if (ctx && ctx.state === "suspended") {
          void ctx.resume();
        }
      } catch {
      }
      if (!this.bgm && this.sound.game.cache.audio.exists("bgm_quarry")) {
        this.bgm = this.sound.add("bgm_quarry", { loop: true, volume: 0.28 });
        this.bgm.play();
      } else if (this.bgm && !this.bgm.isPlaying) {
        this.bgm.play();
      }
    }
    play(key, volume = 0.6) {
      if (!this.sound || this.muted || !this.unlocked) return;
      if (!this.sound.game.cache.audio.exists(key)) return;
      this.sound.play(key, { volume });
    }
    toggleMute() {
      this.muted = !this.muted;
      if (this.sound) {
        this.sound.mute = this.muted;
      }
      return this.muted;
    }
  };

  // src/boardScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BOARD_SCALE = 1.25;
  var SILO_H_RAW = 176;
  var ROW_H_RAW = 88;
  var BOARD_TOTAL_H = 1980 * BOARD_SCALE;
  var LANE_OFFSET_X = 58;
  var BoardScene = class extends import_phaser.default.Scene {
    engine;
    audio;
    onReadyCallback;
    worldLampGfx;
    worldLamps = [];
    worldVentAcc = 0;
    boardImage;
    conveyorGfx;
    zoneGfx;
    decalGfx;
    cellHighlightGfx;
    chasmUnderGfx;
    chasmGfx;
    chasmBeamGfx;
    siloVfxGfx;
    vfxGfx;
    // Chasm raster sprites & progressive bridge build animation state
    chasmSprites = /* @__PURE__ */ new Map();
    chasmBadges = /* @__PURE__ */ new Map();
    chasmVisuals = /* @__PURE__ */ new Map();
    chasmBuildBeams = [];
    chasmMistAcc = 0;
    // Swarm spore nest sprites at Spawn Point
    nestLeft;
    nestRight;
    // Shared Base container (spans both tracks)
    baseContainer;
    baseUnderGfx;
    baseCrawlerSprite;
    baseCoreGfx;
    logistSprite;
    defenderSprite;
    baseLabel;
    baseTurretContainer;
    turretSprites = [];
    baseMoveMotionTimer = 0;
    baseHitFlashTimer = 0;
    basePowerSurgeTimer = 0;
    basePowerHitTimer = 0;
    baseShieldFlashTimer = 0;
    siloFuelFlashTimer = 0;
    siloLastFueledIdx = -1;
    swarmRushLinesTimer = 0;
    pendingTurretAnimIdx = -1;
    animatingSwarms = /* @__PURE__ */ new Set();
    animatingMines = /* @__PURE__ */ new Set();
    steamEmitAcc = 0;
    ambientEmitAcc = 0;
    lastVisualBasePos = 2;
    baseMoveTween;
    baseTreadPhase = 0;
    basePrevY = 0;
    baseMoveDir = 0;
    baseMoveIsBoost = false;
    baseMoveIsRollback = false;
    baseEngineGlow = 0;
    baseTreadMarkAcc = 0;
    baseDustAcc = 0;
    pendingBaseMoveDelay = 0;
    treadMarks = [];
    cellStepFlashes = [];
    // Zone badges
    baseZoneBadge;
    spawnPointBadge;
    rocketFuelBadge;
    // World-space animated D6 die near the Base
    boardDieContainer;
    boardDieGfx;
    boardDieTag;
    boardDieRolling = false;
    boardDieFace = 1;
    boardDieTimer = 0;
    boardDieVisibleTimer = 0;
    boardDieTone = "neutral";
    // Entity pools
    minePool = /* @__PURE__ */ new Map();
    swarmPool = /* @__PURE__ */ new Map();
    // Ambient world-space smog motes & dynamic VFX pools
    smogMotes = [];
    smogGfx;
    particles = [];
    arcs = [];
    decals = [];
    previewAction = "none";
    pickMode = { type: "none" };
    overviewMode = false;
    targetScrollY = 1800;
    targetZoom = 1;
    manualFocusCell = null;
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartScrollY = 0;
    launchRocketGfx;
    launchActive = false;
    launchProgress = 0;
    elapsedTime = 0;
    constructor() {
      super("BoardScene");
    }
    initDeps(engine, audio, onReady) {
      this.engine = engine;
      this.audio = audio;
      this.onReadyCallback = onReady;
    }
    setPickMode(mode) {
      this.pickMode = mode;
    }
    setPreviewAction(action) {
      this.previewAction = action;
    }
    preload() {
      this.load.image("bg_sector_reactor", "assets/backgrounds/bg_sector_reactor.png");
      this.load.image("bg_sector_quarry", "assets/backgrounds/bg_sector_quarry.png");
      this.load.image("bg_sector_chem", "assets/backgrounds/bg_sector_chem.png");
      this.load.image("bg_sector_foundry", "assets/backgrounds/bg_sector_foundry.png");
      this.load.image("bg_sector_silo", "assets/backgrounds/bg_sector_silo.png");
      this.load.image("board_tower", "assets/sprites/board_tower.png");
      this.load.image("base_crawler", "assets/sprites/base_crawler.png");
      this.load.image("chasm_ravine", "assets/sprites/chasm_ravine.png");
      this.load.image("swarm_nest", "assets/sprites/swarm_nest.png");
      this.load.image("turret_mounted", "assets/sprites/turret_mounted.png");
      this.load.image("engineer_1", "assets/sprites/engineer_1.png");
      this.load.image("engineer_2", "assets/sprites/engineer_2.png");
      this.load.image("turret", "assets/sprites/turret.png");
      this.load.image("mine", "assets/sprites/mine.png");
      this.load.image("part_token", "assets/sprites/part_token.png");
      this.load.image("swarm", "assets/sprites/swarm.png");
      this.load.image("swarm_acid", "assets/sprites/swarm_acid.png");
      this.load.image("swarm_brute", "assets/sprites/swarm_brute.png");
      this.load.image("power_tower", "assets/sprites/power_tower.png");
      this.load.image("module_chem", "assets/sprites/module_chem.png");
      this.load.image("module_steam", "assets/sprites/module_steam.png");
      this.load.image("base_rig", "assets/sprites/base_rig.png");
      this.load.image("quarry_cliff", "assets/sprites/quarry_cliff.png");
      this.load.audio("bgm_quarry", "assets/audio/bgm_quarry.mp3");
      this.load.audio("sfx_click", "assets/audio/sfx_click.wav");
      this.load.audio("sfx_dice", "assets/audio/sfx_dice.wav");
      this.load.audio("sfx_move", "assets/audio/sfx_move.wav");
      this.load.audio("sfx_turret", "assets/audio/sfx_turret.wav");
      this.load.audio("sfx_power", "assets/audio/sfx_power.wav");
      this.load.audio("sfx_part", "assets/audio/sfx_part.wav");
      this.load.audio("sfx_alarm", "assets/audio/sfx_alarm.wav");
      this.load.audio("sfx_swarm", "assets/audio/sfx_swarm.wav");
      this.load.audio("sfx_launch", "assets/audio/sfx_launch.wav");
      this.load.audio("sfx_explosion", "assets/audio/sfx_explosion.wav");
    }
    create() {
      this.swarmPool.clear();
      this.minePool.clear();
      this.chasmSprites.clear();
      this.chasmBadges.clear();
      this.chasmVisuals.clear();
      this.chasmBuildBeams = [];
      this.chasmMistAcc = 0;
      this.turretSprites = [];
      this.worldLamps = [];
      this.worldVentAcc = 0;
      this.smogMotes = [];
      this.particles = [];
      this.arcs = [];
      this.decals = [];
      this.treadMarks = [];
      this.cellStepFlashes = [];
      this.animatingSwarms.clear();
      this.animatingMines.clear();
      this.launchActive = false;
      this.launchProgress = 0;
      this.launchRocketGfx = void 0;
      this.previewAction = "none";
      this.pickMode = { type: "none" };
      this.boardDieRolling = false;
      this.boardDieFace = 1;
      this.boardDieTimer = 0;
      this.boardDieVisibleTimer = 0;
      this.boardDieTone = "neutral";
      this.overviewMode = false;
      this.targetScrollY = 1800;
      this.targetZoom = 1;
      this.manualFocusCell = null;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartScrollY = 0;
      this.baseMoveMotionTimer = 0;
      this.baseHitFlashTimer = 0;
      this.basePowerSurgeTimer = 0;
      this.basePowerHitTimer = 0;
      this.baseShieldFlashTimer = 0;
      this.siloFuelFlashTimer = 0;
      this.siloLastFueledIdx = -1;
      this.swarmRushLinesTimer = 0;
      this.pendingTurretAnimIdx = -1;
      this.steamEmitAcc = 0;
      this.ambientEmitAcc = 0;
      this.lastVisualBasePos = this.engine.state.basePos;
      this.baseMoveTween = void 0;
      this.baseTreadPhase = 0;
      this.baseMoveDir = 0;
      this.baseMoveIsBoost = false;
      this.baseMoveIsRollback = false;
      this.baseEngineGlow = 0;
      this.baseTreadMarkAcc = 0;
      this.baseDustAcc = 0;
      this.pendingBaseMoveDelay = 0;
      this.elapsedTime = 0;
      this.buildWorldEnvironment();
      this.boardImage = this.add.image(0, 0, "board_tower").setOrigin(0.5, 0).setScale(BOARD_SCALE).setDepth(4);
      this.drawBoardLabels();
      this.conveyorGfx = this.add.graphics().setDepth(4.4);
      this.zoneGfx = this.add.graphics().setDepth(4.8);
      this.decalGfx = this.add.graphics().setDepth(5.2);
      this.cellHighlightGfx = this.add.graphics().setDepth(5.6);
      this.chasmUnderGfx = this.add.graphics().setDepth(5.9);
      this.chasmGfx = this.add.graphics().setDepth(6.6);
      this.siloVfxGfx = this.add.graphics().setDepth(7.2);
      this.chasmBeamGfx = this.add.graphics().setDepth(15.5);
      this.vfxGfx = this.add.graphics().setDepth(16.5);
      const initSpY = this.getCellY(0);
      this.nestLeft = this.add.image(-LANE_OFFSET_X, initSpY, "swarm_nest").setScale(0.34).setDepth(5.1).setAlpha(0.92);
      this.nestRight = this.add.image(LANE_OFFSET_X, initSpY, "swarm_nest").setScale(0.34).setFlipX(true).setDepth(5.1).setAlpha(0.92);
      const startY = this.getCellY(Math.max(0, this.engine.state.basePos));
      this.basePrevY = startY;
      this.baseContainer = this.add.container(0, startY).setDepth(9);
      this.baseUnderGfx = this.add.graphics();
      this.baseCrawlerSprite = this.add.image(0, 0, "base_crawler").setScale(0.56);
      this.baseCoreGfx = this.add.graphics();
      this.logistSprite = this.add.image(-76, -8, "engineer_1").setScale(0.44);
      this.defenderSprite = this.add.image(76, -8, "engineer_2").setScale(0.44);
      this.baseTurretContainer = this.add.container(0, 34);
      this.baseLabel = this.add.text(0, -82, "\u2699 \u0411\u0410\u0417\u0410 (\u043A\u043B. 2)", {
        fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
        fontSize: "12px",
        color: "#fef3c7",
        backgroundColor: "#0f172af2",
        padding: { x: 8, y: 2 }
      }).setOrigin(0.5);
      this.baseContainer.add([
        this.baseUnderGfx,
        this.baseCrawlerSprite,
        this.baseCoreGfx,
        this.logistSprite,
        this.defenderSprite,
        this.baseTurretContainer,
        this.baseLabel
      ]);
      this.baseZoneBadge = this.add.text(-166, this.getCellY(1), "\u{1F6E1} \u0417\u041E\u041D\u0410 \u0411\u0410\u0417\u042B", {
        fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
        fontSize: "10.5px",
        color: "#bae6fd",
        backgroundColor: "#0c4a6eee",
        padding: { x: 5, y: 2 }
      }).setOrigin(1, 0.5).setDepth(11.5);
      this.spawnPointBadge = this.add.text(-166, this.getCellY(0), "\u{1F95A} \u0422\u041E\u0427\u041A\u0410 \u0412\u042B\u041F\u0423\u0421\u041A\u0410", {
        fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
        fontSize: "10.5px",
        color: "#fecaca",
        backgroundColor: "#7f1d1dee",
        padding: { x: 5, y: 2 }
      }).setOrigin(1, 0.5).setDepth(11.5);
      this.rocketFuelBadge = this.add.text(0, 26, `\u26FD \u0417\u0410\u041F\u0420\u0410\u0412\u041A\u0410 \u0420\u0410\u041A\u0415\u0422\u042B: 0/${ROCKET_FUEL_TARGET}`, {
        fontFamily: "SteelMono, monospace",
        fontSize: "11.5px",
        color: "#fef08a",
        backgroundColor: "#0f172ae6",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(11.5);
      this.boardDieContainer = this.add.container(0, 0).setDepth(19).setVisible(false);
      this.boardDieGfx = this.add.graphics();
      this.boardDieTag = this.add.text(0, 34, "", {
        fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
        fontSize: "12px",
        color: "#ffffff",
        backgroundColor: "#0f172aee",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5);
      this.boardDieContainer.add([this.boardDieGfx, this.boardDieTag]);
      this.input.on("pointerdown", (pointer) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartScrollY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dist = Math.hypot(pointer.x - this.dragStartX, pointer.y - this.dragStartY);
        if (dist > 7) this.dragMoved = true;
        if (this.overviewMode) return;
        if (this.dragMoved) {
          this.manualFocusCell = null;
          const dy = (this.dragStartY - pointer.y) / Math.max(0.4, this.cameras.main.zoom);
          this.targetScrollY = import_phaser.default.Math.Clamp(this.camStartScrollY + dy, -100, BOARD_TOTAL_H + 100);
        }
      });
      this.input.on("pointerup", (pointer) => {
        const wasClick = this.isDragging && !this.dragMoved;
        this.isDragging = false;
        if (wasClick) {
          this.handleBoardClick(pointer);
        }
      });
      this.input.on("wheel", (_ptr, _objs, _dx, dy) => {
        if (this.overviewMode) return;
        this.manualFocusCell = null;
        this.targetScrollY = import_phaser.default.Math.Clamp(this.targetScrollY + dy * 0.65, -80, BOARD_TOTAL_H + 80);
      });
      const onResize = () => {
        this.updateCameraFraming(true);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      this.engine.off("stateChanged", this.onEngineStateChanged, this);
      this.engine.off("visualEvent", this.handleVisualEvent, this);
      this.engine.on("stateChanged", this.onEngineStateChanged, this);
      this.engine.on("visualEvent", this.handleVisualEvent, this);
      this.syncFromState();
      this.updateCameraFraming(true);
      if (this.onReadyCallback) {
        this.onReadyCallback();
      }
    }
    drawBaseDynamicOverlays(timeSec) {
      const st = this.engine.state;
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.5);
      const fastPulse = 0.5 + 0.5 * Math.sin(timeSec * 12);
      const isMoving = this.baseMoveMotionTimer > 0;
      const engBoost = this.baseEngineGlow;
      const ug = this.baseUnderGfx;
      ug.clear();
      ug.fillStyle(132631, 0.58);
      ug.fillRoundedRect(-146, -64, 292, 138, 12);
      const roleCol = st.activeRole === "logist" ? 16096779 : st.activeRole === "defender" ? 3718648 : 12616956;
      ug.lineStyle(2.5, roleCol, 0.42 + 0.35 * pulse);
      ug.strokeRoundedRect(-144, -68, 288, 136, 10);
      if (isMoving && this.baseMoveDir < 0) {
        const beamCol = this.baseMoveIsBoost ? 16628340 : 12248829;
        const beamAlpha = (0.16 + 0.14 * fastPulse) * Math.max(0.4, engBoost);
        for (const hx of [-64, 64]) {
          ug.fillStyle(beamCol, beamAlpha);
          ug.fillTriangle(hx - 8, -64, hx + 8, -64, hx - 28, -118);
          ug.fillTriangle(hx - 8, -64, hx + 8, -64, hx + 28, -118);
          ug.fillStyle(16777215, 0.85);
          ug.fillCircle(hx, -64, 4);
        }
      } else if (isMoving && this.baseMoveDir > 0) {
        const revCol = this.baseMoveIsRollback ? 15680580 : 16498468;
        for (const rx of [-64, 64]) {
          ug.fillStyle(revCol, 0.25 + 0.45 * fastPulse);
          ug.fillCircle(rx, 66, 14 + fastPulse * 5);
          ug.fillStyle(16707722, 0.9);
          ug.fillCircle(rx, 64, 4);
        }
      }
      if (isMoving || st.power >= 4) {
        const heatAlpha = isMoving ? 0.55 + 0.35 * engBoost : 0.22 + 0.12 * pulse;
        const heatCol = this.baseMoveIsRollback ? 15680580 : this.baseMoveIsBoost ? 16347926 : isMoving ? 16498468 : 3718648;
        const rOuter = isMoving ? (this.baseMoveIsBoost ? 22 : 16) + fastPulse * 4 : 10;
        for (const ex of [-94, 94]) {
          ug.fillStyle(heatCol, heatAlpha);
          ug.fillCircle(ex, 62, rOuter);
          if (isMoving) {
            ug.fillStyle(16707722, 0.75 * engBoost);
            ug.fillCircle(ex, 62, rOuter * 0.45);
            if (this.baseMoveIsBoost && this.baseMoveDir < 0) {
              const flameLen = 46 + fastPulse * 26;
              ug.fillStyle(16347926, 0.85 * Math.max(0.45, engBoost));
              ug.fillTriangle(ex - 13, 64, ex + 13, 64, ex, 64 + flameLen);
              ug.fillStyle(16707722, 0.95 * Math.max(0.5, engBoost));
              ug.fillTriangle(ex - 6, 64, ex + 6, 64, ex, 64 + flameLen * 0.65);
            }
          }
        }
      }
      const cg = this.baseCoreGfx;
      cg.clear();
      const powerRatio = st.power / 6;
      if (st.power === 0) {
        cg.fillStyle(15680580, 0.3 + 0.45 * fastPulse);
        cg.fillCircle(0, -4, 18 + fastPulse * 5);
        cg.lineStyle(2, 16557477, 0.7 * fastPulse);
        cg.strokeCircle(0, -4, 22);
      } else {
        const coreCol = this.baseMoveIsBoost && isMoving ? 16347926 : st.power >= 4 ? 2282478 : 3718648;
        const surgeBoost = (this.basePowerSurgeTimer > 0 ? 14 * (this.basePowerSurgeTimer / 0.65) : 0) + engBoost * 11;
        cg.fillStyle(coreCol, (0.2 + 0.28 * powerRatio + 0.22 * engBoost) * (0.75 + 0.25 * pulse));
        cg.fillCircle(0, -4, 18 + powerRatio * 14 + surgeBoost);
        cg.fillStyle(14742270, 0.58 + 0.35 * pulse);
        cg.fillCircle(0, -4, 6 + powerRatio * 4 + engBoost * 3);
        cg.lineStyle(2 + engBoost * 1.5, coreCol, 0.38 + 0.4 * Math.max(pulse * powerRatio, engBoost));
        cg.lineBetween(-106, -4, -14, -4);
        cg.lineBetween(14, -4, 106, -4);
        if (st.power >= 4 || isMoving) {
          cg.lineStyle(1.6, this.baseMoveIsBoost && isMoving ? 16707722 : 6809849, 0.55 * pulse + 0.3 * engBoost);
          cg.strokeCircle(0, -4, 24 + pulse * 4 + engBoost * 4);
        }
      }
      if (this.basePowerSurgeTimer > 0) {
        const sr = this.basePowerSurgeTimer / 0.65;
        const gearR = 26 + (1 - sr) * 32;
        cg.lineStyle(3, 6809849, 0.85 * sr);
        cg.strokeCircle(0, -4, gearR);
        const teeth = 8;
        const rot = timeSec * 7;
        for (let t = 0; t < teeth; t++) {
          const a = rot + t * Math.PI * 2 / teeth;
          cg.lineStyle(3.5, 16707722, 0.9 * sr);
          cg.lineBetween(
            Math.cos(a) * (gearR - 4),
            -4 + Math.sin(a) * (gearR - 4),
            Math.cos(a) * (gearR + 7),
            -4 + Math.sin(a) * (gearR + 7)
          );
        }
      }
      const ledStartX = -35;
      const ledY = -44;
      cg.fillStyle(988970, 0.88);
      cg.fillRoundedRect(ledStartX - 5, ledY - 5, 80, 10, 3);
      const surgeSweep = this.basePowerSurgeTimer > 0 ? (1 - this.basePowerSurgeTimer / 0.65) * 6 : -1;
      for (let i = 0; i < 6; i++) {
        const lx = ledStartX + i * 14;
        const lit = i < st.power;
        let ledColor = lit ? i >= 3 ? 2282478 : 3718648 : 1976635;
        if (this.basePowerHitTimer > 0 && (i === st.power || lit && Math.sin(timeSec * 48 + i) > 0.2)) {
          ledColor = 15680580;
        } else if (surgeSweep >= 0 && lit && Math.abs(i - surgeSweep) < 1.3) {
          ledColor = 16707722;
        }
        cg.fillStyle(ledColor, lit || this.basePowerHitTimer > 0 ? 0.95 : 0.75);
        cg.fillRect(lx, ledY - 3, 10, 6);
        if (lit) {
          cg.fillStyle(16777215, 0.45 * pulse);
          cg.fillRect(lx + 1, ledY - 2, 8, 2);
        }
      }
      if (this.baseShieldFlashTimer > 0) {
        const sf = this.baseShieldFlashTimer / 0.55;
        cg.lineStyle(10, 2278750, 0.28 * sf);
        cg.beginPath();
        cg.arc(0, 18, 126, 0.12 * Math.PI, 0.88 * Math.PI, false);
        cg.strokePath();
        cg.lineStyle(4, 8843180, 0.95 * sf);
        cg.beginPath();
        cg.arc(0, 18, 126, 0.12 * Math.PI, 0.88 * Math.PI, false);
        cg.strokePath();
        cg.lineStyle(2, 16777215, 0.85 * sf);
        cg.beginPath();
        cg.arc(0, 18, 122, 0.18 * Math.PI, 0.82 * Math.PI, false);
        cg.strokePath();
      }
      if (st.activeRole === "logist") {
        cg.lineStyle(2, 16498468, 0.65 + 0.3 * pulse);
        cg.strokeCircle(-76, 4, 22 + pulse * 2);
        cg.fillStyle(16498468, 0.14);
        cg.fillCircle(-76, 4, 20);
      } else if (st.activeRole === "defender") {
        cg.lineStyle(2, 3718648, 0.65 + 0.3 * pulse);
        cg.strokeCircle(76, 4, 22 + pulse * 2);
        cg.fillStyle(3718648, 0.14);
        cg.fillCircle(76, 4, 20);
      }
      const treadSpacing = 13;
      const treadOffset = (this.baseTreadPhase % treadSpacing + treadSpacing) % treadSpacing;
      const cleatCol = !isMoving ? 9741240 : this.baseMoveIsRollback ? 16281969 : this.baseMoveIsBoost ? 16498468 : 8246268;
      const cleatAlpha = isMoving ? 0.92 : 0.28;
      for (const side of [-1, 1]) {
        const tx0 = side < 0 ? -136 : 112;
        const tw = 24;
        if (isMoving) {
          cg.fillStyle(593172, 0.45);
          cg.fillRect(tx0, -58, tw, 116);
        }
        for (let ty = -56 + treadOffset; ty <= 54; ty += treadSpacing) {
          cg.fillStyle(988970, isMoving ? 0.88 : 0.35);
          cg.fillRect(tx0 + 1, ty - 2, tw - 2, 5);
          cg.fillStyle(cleatCol, cleatAlpha);
          cg.fillRect(tx0 + 2, ty - 1, tw - 4, 2.5);
        }
        if (isMoving) {
          cg.lineStyle(1.8, cleatCol, 0.55 + 0.35 * fastPulse);
          cg.strokeRect(tx0, -58, tw, 116);
          cg.fillStyle(cleatCol, 0.75 * fastPulse);
          cg.fillRect(tx0 + 4, -56, tw - 8, 4);
          cg.fillRect(tx0 + 4, 52, tw - 8, 4);
        }
      }
      const socketXs = [-42, 0, 42];
      for (let i = 0; i < MAX_TURRETS; i++) {
        const sx = socketXs[i];
        const sy = 34;
        const active = i < st.turrets;
        if (active) {
          cg.lineStyle(1.8, 4906624, 0.55 + 0.35 * pulse);
          cg.strokeCircle(sx, sy, 17);
        } else {
          cg.lineStyle(1.2, 6583435, 0.35);
          cg.strokeCircle(sx, sy, 13);
        }
      }
    }
    handleBoardClick(pointer) {
      const st = this.engine.state;
      if (st.screen !== "playing" || st.phaseBusy) return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const wx = worldPt.x;
      const wy = worldPt.y;
      if (this.pickMode.type === "mine_cell") {
        const coords = getEmptyBaseZoneCoords(st);
        let best = null;
        for (const c of coords) {
          const cx = c.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const cy = this.getCellY(c.pos);
          const d = Math.hypot(wx - cx, wy - cy);
          if (d < 54 && (!best || d < best.dist)) {
            best = { lane: c.lane, pos: c.pos, dist: d };
          }
        }
        if (best) {
          this.audio.play("sfx_click", 0.45);
          this.pickMode.onPick(best.lane, best.pos);
        }
        return;
      }
      if (this.pickMode.type === "shoot_bug") {
        const bugs = getShootableBugs(st);
        let bestId = null;
        let bestDist = 48;
        for (const sw of bugs) {
          const sv = this.swarmPool.get(sw.id);
          if (!sv) continue;
          const d = Math.hypot(wx - sv.container.x, wy - sv.container.y);
          if (d < bestDist) {
            bestDist = d;
            bestId = sw.id;
          }
        }
        if (bestId !== null) {
          this.audio.play("sfx_click", 0.45);
          this.pickMode.onPick(bestId);
        }
        return;
      }
      if (st.activeRole === "overseer" && st.subPhase === "overseer_move") {
        let bestId = null;
        let bestDist = 46;
        for (const sw of st.swarms) {
          if (sw.movedThisTurn) continue;
          const sv = this.swarmPool.get(sw.id);
          if (!sv) continue;
          const d = Math.hypot(wx - sv.container.x, wy - sv.container.y);
          if (d < bestDist) {
            bestDist = d;
            bestId = sw.id;
          }
        }
        if (bestId !== null) {
          this.audio.play("sfx_click", 0.4);
          this.engine.doOverseerMoveBug(bestId);
        }
      }
    }
    onEngineStateChanged = () => {
      this.previewAction = "none";
      this.syncFromState();
    };
    startDiceRollVisual() {
      if (!this.boardDieContainer || !this.boardDieContainer.active) return;
      this.boardDieRolling = true;
      this.boardDieTone = "neutral";
      this.boardDieTimer = 0;
      this.boardDieVisibleTimer = 1.6;
      this.boardDieFace = 1 + Math.floor(Math.random() * 6);
      const cellY = this.getCellY(this.engine.state.basePos) - 22;
      this.boardDieContainer.setPosition(-158, cellY).setScale(0.95).setAlpha(1).setVisible(true);
      this.boardDieTag.setText("\u0411\u0420\u041E\u0421\u041E\u041A D6...").setBackgroundColor("#1e293bee").setColor("#fde68a");
      this.redrawBoardDie();
    }
    showLandedBoardDie(roll, bonusPart, totalParts) {
      if (!this.boardDieContainer || !this.boardDieContainer.active) return;
      this.boardDieRolling = false;
      this.boardDieFace = roll;
      this.boardDieVisibleTimer = 1.6;
      this.boardDieTone = bonusPart ? "good" : "neutral";
      const cellY = this.getCellY(this.engine.state.basePos) - 22;
      this.boardDieContainer.setPosition(-158, cellY).setRotation(0).setAlpha(1).setVisible(true);
      if (bonusPart) {
        this.boardDieTag.setText(`[${roll}] +${totalParts} \u0414\u0415\u0422. (\u0411\u041E\u041D\u0423\u0421!)`).setBackgroundColor("#065f46f0").setColor("#bbf7d0");
      } else {
        this.boardDieTag.setText(`[${roll}] +${totalParts} \u0414\u0415\u0422.`).setBackgroundColor("#1e293bf0").setColor("#e2e8f0");
      }
      this.redrawBoardDie();
      this.boardDieContainer.setScale(1.25);
      this.tweens.add({
        targets: this.boardDieContainer,
        scale: 1,
        duration: 240,
        ease: "Back.easeOut"
      });
    }
    redrawBoardDie() {
      const g = this.boardDieGfx;
      if (!g || !g.active) return;
      g.clear();
      const size = 42;
      const half = size / 2;
      const borderCol = this.boardDieTone === "good" ? 2278750 : this.boardDieRolling ? 16498468 : 9741240;
      const glowCol = this.boardDieTone === "good" ? 4906624 : this.boardDieRolling ? 16096779 : 6583435;
      g.fillStyle(glowCol, 0.38);
      g.fillRoundedRect(-half - 5, -half - 5, size + 10, size + 10, 10);
      g.fillStyle(16317180, 1);
      g.fillRoundedRect(-half, -half, size, size, 7);
      g.lineStyle(3, borderCol, 1);
      g.strokeRoundedRect(-half, -half, size, size, 7);
      const pipOffsets = {
        1: [[0, 0]],
        2: [
          [-10, -10],
          [10, 10]
        ],
        3: [
          [-10, -10],
          [0, 0],
          [10, 10]
        ],
        4: [
          [-10, -10],
          [10, -10],
          [-10, 10],
          [10, 10]
        ],
        5: [
          [-10, -10],
          [10, -10],
          [0, 0],
          [-10, 10],
          [10, 10]
        ],
        6: [
          [-10, -11],
          [10, -11],
          [-10, 0],
          [10, 0],
          [-10, 11],
          [10, 11]
        ]
      };
      const pipColor = this.boardDieTone === "good" ? 1409085 : 988970;
      g.fillStyle(pipColor, 1);
      for (const [px, py] of pipOffsets[this.boardDieFace] || pipOffsets[1]) {
        g.fillCircle(px, py, 3.8);
      }
    }
    ensureFeatheredBiomeTexture(srcKey, outKey, fadeTopFrac, fadeBottomFrac, fadeSideFrac = 0) {
      if (this.textures.exists(outKey)) return outKey;
      const srcTex = this.textures.get(srcKey);
      const srcImg = srcTex?.getSourceImage();
      if (!srcImg) return srcKey;
      const tw = 1024;
      const th = 512;
      const canvasTex = this.textures.createCanvas(outKey, tw, th);
      if (!canvasTex) return srcKey;
      const ctx = canvasTex.getContext();
      ctx.clearRect(0, 0, tw, th);
      ctx.drawImage(srcImg, 0, 0, tw, th);
      if (fadeTopFrac > 0 || fadeBottomFrac > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "destination-in";
        const gradV = ctx.createLinearGradient(0, 0, 0, th);
        if (fadeTopFrac > 0) {
          gradV.addColorStop(0, "rgba(255,255,255,0)");
          gradV.addColorStop(Math.min(0.46, fadeTopFrac), "rgba(255,255,255,1)");
        } else {
          gradV.addColorStop(0, "rgba(255,255,255,1)");
        }
        if (fadeBottomFrac > 0) {
          gradV.addColorStop(Math.max(0.54, 1 - fadeBottomFrac), "rgba(255,255,255,1)");
          gradV.addColorStop(1, "rgba(255,255,255,0)");
        } else {
          gradV.addColorStop(1, "rgba(255,255,255,1)");
        }
        ctx.fillStyle = gradV;
        ctx.fillRect(0, 0, tw, th);
        ctx.restore();
      }
      if (fadeSideFrac > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "destination-in";
        const gradH = ctx.createLinearGradient(0, 0, tw, 0);
        gradH.addColorStop(0, "rgba(255,255,255,0)");
        gradH.addColorStop(Math.min(0.44, fadeSideFrac), "rgba(255,255,255,1)");
        gradH.addColorStop(Math.max(0.56, 1 - fadeSideFrac), "rgba(255,255,255,1)");
        gradH.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gradH;
        ctx.fillRect(0, 0, tw, th);
        ctx.restore();
      }
      canvasTex.refresh();
      return outKey;
    }
    buildWorldEnvironment() {
      const WORLD_BG_W = 8e3;
      const chemKey = this.ensureFeatheredBiomeTexture("bg_sector_chem", "bg_sector_chem_feather", 0.2, 0.2, 0);
      const quarryKey = this.ensureFeatheredBiomeTexture("bg_sector_quarry", "bg_sector_quarry_feather", 0.24, 0.24, 0);
      const siloKey = this.ensureFeatheredBiomeTexture("bg_sector_silo", "bg_sector_silo_feather", 0.22, 0.22, 0.18);
      this.add.tileSprite(0, -100, WORLD_BG_W, 3400, "bg_sector_foundry").setTileScale(0.65, 0.65).setTint(12634322).setDepth(0);
      this.add.tileSprite(0, 3e3, WORLD_BG_W, 2400, "bg_sector_reactor").setTileScale(0.65, 0.65).setTint(12239564).setDepth(0.05);
      this.add.tileSprite(0, 1430, WORLD_BG_W, 1180, chemKey).setTileScale(0.72, 1180 / 512).setTint(12896959).setDepth(0.2);
      this.add.tileSprite(0, 2090, WORLD_BG_W, 740, quarryKey).setTileScale(0.72, 740 / 512).setTint(13812658).setDepth(0.3);
      this.add.image(0, this.getCellY(20), siloKey).setDisplaySize(1580, 790).setTint(14078406).setDepth(0.45);
      const terrainDetailGfx = this.add.graphics().setDepth(1.2);
      const sectorSeams = [
        { y: 220, col: 3718648 },
        // Silo perimeter bulkhead
        { y: 990, col: 8702998 },
        // Foundry <-> Chemical trench bulkhead
        { y: 1870, col: 14251782 },
        // Chemical trench <-> Quarry canyon berm
        { y: 2310, col: 16096779 }
        // Quarry canyon <-> Reactor foundation dock
      ];
      for (const seam of sectorSeams) {
        terrainDetailGfx.fillStyle(592912, 0.42);
        terrainDetailGfx.fillRect(-1600, seam.y - 7, 3200, 14);
        terrainDetailGfx.lineStyle(2, 3359061, 0.55);
        terrainDetailGfx.lineBetween(-1600, seam.y - 6, 1600, seam.y - 6);
        terrainDetailGfx.lineBetween(-1600, seam.y + 6, 1600, seam.y + 6);
        for (let sx = -1200; sx <= 1200; sx += 120) {
          if (Math.abs(sx) < 195) continue;
          terrainDetailGfx.fillStyle(1976635, 0.72);
          terrainDetailGfx.fillRect(sx - 18, seam.y - 5, 36, 10);
          terrainDetailGfx.fillStyle(seam.col, 0.26);
          terrainDetailGfx.fillRect(sx - 12, seam.y - 1.5, 24, 3);
        }
      }
      this.smogGfx = this.add.graphics().setDepth(1.6);
      for (let i = 0; i < 46; i++) {
        const sy = -220 + Math.random() * (BOARD_TOTAL_H + 540);
        const col = sy < 320 ? 9741240 : sy < 1e3 ? 3718648 : sy < 1880 ? 8702998 : sy < 2320 ? 14251782 : 6660877;
        this.smogMotes.push({
          x: (Math.random() - 0.5) * 2200,
          y: sy,
          r: 28 + Math.random() * 68,
          vx: (Math.random() - 0.5) * 16,
          vy: -5 - Math.random() * 11,
          alpha: 0.028 + Math.random() * 0.042,
          color: col
        });
      }
      const propShadowGfx = this.add.graphics().setDepth(1.9);
      const placeProp = (x, y, key, scale, depth, alpha = 0.92, flipX = false) => {
        const rShadow = 140 * scale;
        propShadowGfx.fillStyle(263947, 0.52);
        propShadowGfx.fillEllipse(x + 8, y + 10, rShadow * 2.1, rShadow * 1.55);
        const img = this.add.image(x, y, key).setScale(scale).setDepth(depth).setAlpha(alpha);
        if (flipX) img.setFlipX(true);
      };
      placeProp(-305, this.getCellY(0) + 12, "base_rig", 0.39, 2.2, 0.94, true);
      placeProp(308, this.getCellY(1) + 10, "module_steam", 0.36, 2.2, 0.9, true);
      placeProp(-292, this.getCellY(4), "module_steam", 0.41, 2.2, 0.94, false);
      placeProp(296, this.getCellY(7), "module_chem", 0.41, 2.2, 0.94, false);
      placeProp(292, this.getCellY(12), "power_tower", 0.52, 2.5, 0.95, false);
      placeProp(-308, this.getCellY(14) + 8, "module_chem", 0.38, 2.2, 0.9, false);
      placeProp(-392, this.getCellY(9) - 10, "module_chem", 0.35, 2.1, 0.86, true);
      placeProp(-322, this.getCellY(18) + 12, "power_tower", 0.44, 2.4, 0.92, true);
      placeProp(336, this.getCellY(17) - 8, "module_steam", 0.38, 2.2, 0.9, true);
      placeProp(470, this.getCellY(14) + 20, "base_rig", 0.35, 2.1, 0.84, false);
      placeProp(-340, this.getCellY(20) + 10, "base_rig", 0.34, 2.2, 0.9, true);
      placeProp(340, this.getCellY(20) + 10, "base_rig", 0.34, 2.2, 0.9, false);
      const envGfx = this.add.graphics().setDepth(3.2);
      const trackTop = -26;
      const trackBot = BOARD_TOTAL_H + 38;
      const trackH = trackBot - trackTop;
      envGfx.fillStyle(132620, 0.62);
      envGfx.fillRoundedRect(-204, trackTop - 6, 408, trackH + 16, 12);
      envGfx.fillStyle(1778220, 0.96);
      envGfx.fillRoundedRect(-190, trackTop, 380, trackH, 8);
      envGfx.lineStyle(2.5, 3359061, 0.9);
      envGfx.strokeRoundedRect(-190, trackTop, 380, trackH, 8);
      for (let c = 0; c <= 20; c++) {
        const cy = this.getCellY(c);
        for (const side of [-1, 1]) {
          const bx = side < 0 ? -198 : 178;
          envGfx.fillStyle(2634304, 0.95);
          envGfx.fillRect(bx, cy - 12, 20, 24);
          envGfx.lineStyle(1.2, 4674921, 0.7);
          envGfx.strokeRect(bx, cy - 12, 20, 24);
          envGfx.fillStyle(6583435, 0.8);
          envGfx.fillCircle(bx + 5, cy - 7, 1.8);
          envGfx.fillCircle(bx + 15, cy + 7, 1.8);
        }
      }
      const drawHazardStrip = (x, y, w, h) => {
        envGfx.fillStyle(988970, 0.94);
        envGfx.fillRect(x, y, w, h);
        envGfx.fillStyle(14251782, 0.85);
        const step = 12;
        for (let sy = y - w; sy < y + h; sy += step) {
          const y1 = Math.max(y, sy);
          const y2 = Math.min(y + h, sy + 6);
          if (y2 > y1) {
            envGfx.fillRect(x + 1, y1, w - 2, y2 - y1);
          }
        }
        envGfx.lineStyle(1, 4674921, 0.8);
        envGfx.strokeRect(x, y, w, h);
      };
      drawHazardStrip(-188, this.getCellY(0) - 44, 12, 96);
      drawHazardStrip(176, this.getCellY(0) - 44, 12, 96);
      for (const chCell of [7, 12, 17]) {
        const cy = this.getCellY(chCell);
        drawHazardStrip(-188, cy - 42, 12, 84);
        drawHazardStrip(176, cy - 42, 12, 84);
      }
      drawHazardStrip(-188, 12, 14, SILO_H_RAW * BOARD_SCALE - 24);
      drawHazardStrip(174, 12, 14, SILO_H_RAW * BOARD_SCALE - 24);
      const pipeRuns = [
        { x: -206, w: 7, col: 4674921, hi: 9741240 },
        // Left main steam pipe
        { x: -217, w: 4, col: 7877903, hi: 14251782 },
        // Left copper power cable
        { x: 202, w: 6, col: 3359061, hi: 6583435 },
        // Right main coolant pipe
        { x: 211, w: 3.5, col: 1981023, hi: 3718648 }
        // Right high-voltage conduit
      ];
      for (const pr of pipeRuns) {
        envGfx.fillStyle(329741, 0.55);
        envGfx.fillRect(pr.x - pr.w * 0.5 + 2, trackTop + 14, pr.w, trackH - 28);
        envGfx.fillStyle(pr.col, 0.94);
        envGfx.fillRect(pr.x - pr.w * 0.5, trackTop + 12, pr.w, trackH - 24);
        envGfx.fillStyle(pr.hi, 0.32);
        envGfx.fillRect(pr.x - pr.w * 0.5 + 1, trackTop + 12, Math.max(1.5, pr.w * 0.35), trackH - 24);
      }
      for (let py = 80; py <= BOARD_TOTAL_H - 40; py += 165) {
        for (const px of [-206, 202]) {
          envGfx.fillStyle(1976635, 0.96);
          envGfx.fillRoundedRect(px - 7, py - 4, 14, 8, 2);
          envGfx.lineStyle(1, 6583435, 0.75);
          envGfx.strokeRoundedRect(px - 7, py - 4, 14, 8, 2);
        }
      }
      const feeders = [
        [-217, this.getCellY(0) + 12, -295, this.getCellY(0) + 12, 14251782],
        [-206, this.getCellY(4), -280, this.getCellY(4), 6583435],
        [202, this.getCellY(7), 282, this.getCellY(7), 8702998],
        [211, this.getCellY(12), 280, this.getCellY(12), 3718648],
        [-217, this.getCellY(18) + 12, -310, this.getCellY(18) + 12, 3718648],
        [202, this.getCellY(17) - 8, 320, this.getCellY(17) - 8, 9741240],
        [-206, this.getCellY(20) + 10, -325, this.getCellY(20) + 10, 16096779],
        [202, this.getCellY(20) + 10, 325, this.getCellY(20) + 10, 16096779]
      ];
      for (const [x1, y1, x2, y2, accent] of feeders) {
        envGfx.lineStyle(7, 593172, 0.65);
        envGfx.lineBetween(x1, y1 + 2, x2, y2 + 2);
        envGfx.lineStyle(4.5, 3359061, 0.95);
        envGfx.lineBetween(x1, y1, x2, y2);
        envGfx.lineStyle(1.4, accent, 0.55);
        envGfx.lineBetween(x1, y1 - 1, x2, y2 - 1);
      }
      this.worldLampGfx = this.add.graphics().setDepth(3.6);
      for (let c = 0; c <= 20; c += 2) {
        const cy = this.getCellY(c);
        const lampCol = c === 20 ? 16096779 : c >= 13 ? 3718648 : c >= 5 ? 8702998 : c >= 1 ? 16347926 : 16498468;
        for (const side of [-1, 1]) {
          const lx = side < 0 ? -194 : 194;
          envGfx.fillStyle(988970, 0.95);
          envGfx.fillCircle(lx, cy, 6.5);
          envGfx.lineStyle(1.4, 6583435, 0.85);
          envGfx.strokeCircle(lx, cy, 6.5);
          this.worldLamps.push({
            x: lx,
            y: cy,
            color: lampCol,
            phase: c * 0.7 + (side > 0 ? 1.5 : 0),
            radius: c === 20 ? 30 : 22
          });
        }
      }
    }
    drawWorldLamps(timeSec) {
      if (!this.worldLampGfx) return;
      const g = this.worldLampGfx;
      g.clear();
      for (const lamp of this.worldLamps) {
        const pulse = 0.55 + 0.45 * Math.sin(timeSec * 2.2 + lamp.phase);
        g.fillStyle(lamp.color, 0.08 + 0.07 * pulse);
        g.fillCircle(lamp.x, lamp.y, lamp.radius + pulse * 4);
        g.fillStyle(lamp.color, 0.22 + 0.16 * pulse);
        g.fillCircle(lamp.x, lamp.y, lamp.radius * 0.45);
        g.fillStyle(16710083, 0.65 + 0.3 * pulse);
        g.fillCircle(lamp.x, lamp.y, 2.8);
      }
    }
    getCellY(cell) {
      if (cell >= 20) {
        return SILO_H_RAW * 0.5 * BOARD_SCALE;
      }
      const clamped = Math.max(-1, Math.min(19, cell));
      return (SILO_H_RAW + (19 - clamped + 0.5) * ROW_H_RAW) * BOARD_SCALE;
    }
    drawBoardLabels() {
      const railGfx = this.add.graphics().setDepth(4);
      for (const z of BIOMASS_ZONES) {
        const topY = z.maxCell === 20 ? 12 : this.getCellY(z.maxCell) - 52;
        const botY = z.minCell === 20 ? SILO_H_RAW * BOARD_SCALE - 6 : this.getCellY(z.minCell) + 52;
        const col = import_phaser.default.Display.Color.HexStringToColor(z.color).color;
        railGfx.fillStyle(col, 0.85);
        railGfx.fillRect(-162, topY, 6, Math.max(24, botY - topY));
        railGfx.fillRect(156, topY, 6, Math.max(24, botY - topY));
        const midY = (topY + botY) * 0.5;
        this.add.text(218, midY, `+${z.bioIncome} \u0411\u0438\u043E`, {
          fontFamily: "SteelMono, monospace",
          fontSize: "11px",
          color: "#f8fafc",
          backgroundColor: "#1e1b4be0",
          padding: { x: 5, y: 2 }
        }).setOrigin(0, 0.5).setDepth(5);
      }
      for (const yPos of [SILO_H_RAW * BOARD_SCALE + 6, this.getCellY(0) + 56]) {
        this.add.text(-LANE_OFFSET_X, yPos, "\u041B\u0415\u0412\u0410\u042F (\u041B)", {
          fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
          fontSize: "11px",
          color: "#fde68a",
          backgroundColor: "#0f172ad9",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5).setDepth(5.2);
        this.add.text(LANE_OFFSET_X, yPos, "\u041F\u0420\u0410\u0412\u0410\u042F (\u041F)", {
          fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
          fontSize: "11px",
          color: "#bae6fd",
          backgroundColor: "#0f172ad9",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5).setDepth(5.2);
      }
      for (let c = 0; c <= 20; c++) {
        const cy = this.getCellY(c);
        const z = getZoneBandForCell(c);
        this.add.text(168, cy, c === 20 ? "20 \u2605" : `${c}`, {
          fontFamily: "SteelMono, monospace",
          fontSize: c === 20 || c === 0 ? "14px" : "12px",
          color: c === 20 ? "#fca5a5" : c === 0 ? "#94a3b8" : "#e2e8f0",
          backgroundColor: "#0f172acc",
          padding: { x: 4, y: 1 }
        }).setOrigin(0, 0.5).setDepth(5);
        railGfx.lineStyle(1, import_phaser.default.Display.Color.HexStringToColor(z.color).color, 0.25);
        railGfx.lineBetween(-150, cy - 55, 150, cy - 55);
      }
    }
    focusCell(cell) {
      this.overviewMode = false;
      this.manualFocusCell = cell;
      this.updateCameraFraming(false);
    }
    toggleOverview() {
      this.overviewMode = !this.overviewMode;
      this.manualFocusCell = null;
      this.updateCameraFraming(false);
      return this.overviewMode;
    }
    getOpenCenterRect() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (h <= 520) {
        const left = 204;
        const right = w - 204;
        const top2 = 66;
        const bot2 = h - 122;
        return { cx: (left + right) / 2, cy: (top2 + bot2) / 2, w: Math.max(180, right - left), h: Math.max(120, bot2 - top2) };
      }
      if (w > 1080) {
        const left = 292;
        const right = w - 292;
        const top2 = 88;
        const bot2 = h - 196;
        return { cx: (left + right) / 2, cy: (top2 + bot2) / 2, w: right - left, h: bot2 - top2 };
      }
      if (w > 760) {
        const left = 238;
        const right = w - 238;
        const top2 = 88;
        const bot2 = h - 188;
        return { cx: (left + right) / 2, cy: (top2 + bot2) / 2, w: right - left, h: bot2 - top2 };
      }
      const top = 198;
      const bot = h - 186;
      return { cx: w / 2, cy: (top + bot) / 2, w: w - 20, h: Math.max(180, bot - top) };
    }
    updateCameraFraming(immediate) {
      const cam = this.cameras.main;
      if (!cam) return;
      const box = this.getOpenCenterRect();
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.overviewMode) {
        const zoomH = (box.h - 20) / BOARD_TOTAL_H;
        const zoomW = (box.w - 40) / 520;
        this.targetZoom = import_phaser.default.Math.Clamp(Math.min(zoomH, zoomW), 0.18, 0.9);
        const boardMidY = BOARD_TOTAL_H * 0.5;
        const shiftX = (w / 2 - box.cx) / this.targetZoom;
        const shiftY = (h / 2 - box.cy) / this.targetZoom;
        cam.scrollX = -w / 2 + shiftX;
        this.targetScrollY = boardMidY - h / 2 + shiftY;
      } else {
        const st = this.engine.state;
        const hasChasmAhead = st.screen === "playing" && getChasmAhead(st) !== null;
        const autoCell = st.screen === "title" ? 2 : Math.max(0.8, st.basePos - (hasChasmAhead ? 0.9 : 1.6));
        const focusY = this.manualFocusCell !== null ? this.getCellY(this.manualFocusCell) : this.getCellY(autoCell);
        const idealZoom = import_phaser.default.Math.Clamp(Math.min(box.w / 540, box.h / 680), 0.4, 0.92);
        this.targetZoom = idealZoom;
        const shiftX = (w / 2 - box.cx) / idealZoom;
        const shiftY = (h / 2 - box.cy) / idealZoom;
        cam.scrollX = -w / 2 + shiftX;
        this.targetScrollY = import_phaser.default.Math.Clamp(focusY - h / 2 + shiftY, -140, BOARD_TOTAL_H - 120);
      }
      if (immediate) {
        cam.zoom = this.targetZoom;
        cam.scrollY = this.targetScrollY;
      }
    }
    syncFromState() {
      if (!this.baseContainer) return;
      const st = this.engine.state;
      const baseY = this.getCellY(Math.max(0, st.basePos));
      if (st.basePos !== this.lastVisualBasePos) {
        if (this.baseMoveTween) {
          this.baseMoveTween.stop();
          this.baseMoveTween = void 0;
        }
        this.baseContainer.y = baseY;
        this.basePrevY = baseY;
        this.baseCrawlerSprite.x = 0;
        this.baseCrawlerSprite.y = 0;
        this.baseMoveDir = 0;
        this.lastVisualBasePos = st.basePos;
      }
      const roleTag = st.activeRole === "logist" ? "\u2699 \u0411\u0410\u0417\u0410 \u2022 \u041B\u041E\u0413\u0418\u0421\u0422" : st.activeRole === "defender" ? "\u{1F6E1} \u0411\u0410\u0417\u0410 \u2022 \u0417\u0410\u0429\u0418\u0422\u041D\u0418\u041A" : "\u2699 \u0411\u0410\u0417\u0410";
      this.baseLabel.setText(`${roleTag} (\u043A\u043B. ${st.basePos})`);
      this.baseTurretContainer.removeAll(true);
      this.turretSprites = [];
      const socketXs = [-42, 0, 42];
      const animIdx = this.pendingTurretAnimIdx;
      this.pendingTurretAnimIdx = -1;
      for (let t = 0; t < Math.min(MAX_TURRETS, st.turrets); t++) {
        const ts = this.add.image(socketXs[t] ?? 0, 0, "turret_mounted").setScale(0.155);
        this.baseTurretContainer.add(ts);
        this.turretSprites.push(ts);
        if (t === animIdx) {
          ts.setPosition(socketXs[t] ?? 0, -34).setScale(0.28).setAlpha(0.4);
          this.tweens.add({
            targets: ts,
            y: 0,
            scale: 0.155,
            alpha: 1,
            duration: 300,
            ease: "Back.easeOut",
            onComplete: () => {
              if (!ts.active) return;
              this.tweens.add({
                targets: ts,
                rotation: 0.55,
                duration: 120,
                yoyo: true,
                ease: "Sine.easeInOut"
              });
            }
          });
        }
      }
      const bzCells = getBaseZoneCells(st.basePos);
      if (bzCells.length > 0) {
        const midCell = (bzCells[0] + bzCells[bzCells.length - 1]) * 0.5;
        this.baseZoneBadge.setPosition(-166, this.getCellY(midCell)).setVisible(true);
      } else {
        this.baseZoneBadge.setVisible(false);
      }
      const spCell = getSpawnPointCell(st.basePos);
      const spY = this.getCellY(spCell);
      const spBadgeY = spY + (bzCells.includes(spCell) ? 26 : 0);
      this.spawnPointBadge.setPosition(-166, spBadgeY).setVisible(true);
      this.tweens.add({
        targets: [this.nestLeft, this.nestRight],
        y: spY,
        duration: 280,
        ease: "Cubic.easeOut"
      });
      if (this.rocketFuelBadge) {
        const fuel = st.rocketFuel;
        const pausedTxt = st.basePos === 20 && st.power < 4 ? " (\u041F\u0410\u0423\u0417\u0410: \u041C\u041E\u0429\u041D. < 4)" : "";
        this.rocketFuelBadge.setText(`\u26FD \u0417\u0410\u041F\u0420\u0410\u0412\u041A\u0410 \u0420\u0410\u041A\u0415\u0422\u042B: ${fuel}/${ROCKET_FUEL_TARGET}${pausedTxt}`);
        if (fuel >= ROCKET_FUEL_TARGET) {
          this.rocketFuelBadge.setBackgroundColor("#14532df0").setColor("#bbf7d0");
        } else if (fuel > 0) {
          this.rocketFuelBadge.setBackgroundColor("#065f46f0").setColor("#6ee7b7");
        } else {
          this.rocketFuelBadge.setBackgroundColor("#0f172ae6").setColor("#fde68a");
        }
      }
      this.syncChasmSprites();
      const activeMineIds = new Set(st.mines.map((m) => m.id));
      for (const [id, mv] of this.minePool.entries()) {
        if (!activeMineIds.has(id)) {
          mv.container.destroy();
          this.minePool.delete(id);
          this.animatingMines.delete(id);
        }
      }
      for (const m of st.mines) {
        const mx = m.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const my = this.getCellY(m.pos);
        let mv = this.minePool.get(m.id);
        if (!mv) {
          const cont = this.add.container(mx, my).setDepth(7.8);
          const shadow = this.add.circle(0, 3, 25, 132631, 0.55);
          const radar = this.add.circle(0, 0, 24, 15680580, 0.14).setStrokeStyle(1.8, 16096779, 0.85);
          const img = this.add.image(0, 0, "mine").setScale(0.2);
          const ledGlow = this.add.circle(0, 0, 11, 15680580, 0.45);
          const led = this.add.circle(0, 0, 4.5, 16707722, 0.95);
          cont.add([shadow, radar, img, ledGlow, led]);
          if (this.animatingMines.has(m.id)) {
            cont.setScale(0.2).setAlpha(0);
          } else {
            cont.setScale(0.35);
            this.tweens.add({ targets: cont, scale: 1, duration: 220, ease: "Back.easeOut" });
          }
          mv = { container: cont, radar, led, ledGlow, lane: m.lane, pos: m.pos };
          this.minePool.set(m.id, mv);
        } else {
          mv.lane = m.lane;
          mv.pos = m.pos;
          if (!this.animatingMines.has(m.id)) {
            this.tweens.add({ targets: mv.container, x: mx, y: my, duration: 260, ease: "Cubic.easeOut" });
          }
        }
      }
      const grouped = /* @__PURE__ */ new Map();
      for (const sw of st.swarms) {
        const key = `${sw.lane}:${sw.pos}`;
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push(sw.id);
      }
      const activeSwarmIds = new Set(st.swarms.map((s) => s.id));
      for (const [id, sv] of this.swarmPool.entries()) {
        if (!activeSwarmIds.has(id)) {
          sv.container.destroy();
          this.swarmPool.delete(id);
          this.animatingSwarms.delete(id);
        }
      }
      for (const [, ids] of grouped.entries()) {
        ids.forEach((id, stackIdx) => {
          const sw = st.swarms.find((s) => s.id === id);
          const laneX = sw.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const sameAsBase = st.basePos === sw.pos;
          const spreadX = ids.length > 1 ? (stackIdx % 3 - Math.min(2, ids.length - 1) * 0.5) * 24 : 0;
          const spreadY = Math.floor(stackIdx / 3) * 18;
          const ox = laneX + spreadX;
          const oy = this.getCellY(sw.pos) + (sameAsBase ? 42 : 4) + spreadY;
          const texKey = sw.kind === "plevaka" ? "swarm_acid" : sw.kind === "begemot" ? "swarm_brute" : "swarm";
          const baseScale = sw.kind === "begemot" ? 0.31 : sw.kind === "plevaka" ? 0.3 : 0.16;
          const spriteOffsetY = sw.kind === "plevaka" ? -8 : sw.kind === "begemot" ? -6 : 0;
          let sv = this.swarmPool.get(id);
          if (!sv) {
            const cont = this.add.container(ox, oy + 20).setDepth(10.5);
            const ring = this.add.circle(0, 0, 27, 16498468, 0).setStrokeStyle(2.2, 16498468, 0.92).setVisible(false);
            const shadow = this.add.ellipse(0, 15, 42, 17, 132631, 0.58);
            let acidGlow;
            if (sw.kind === "plevaka") {
              acidGlow = this.add.circle(0, 2, 22, 8702998, 0.22);
            }
            const img = this.add.image(0, spriteOffsetY, texKey).setScale(baseScale);
            if (sw.lane === 0) img.setFlipX(true);
            const tagBg = sw.kind === "plevaka" ? "#365314ee" : sw.kind === "begemot" ? "#9a3412ee" : "#7f1d1dee";
            const tagCol = sw.kind === "plevaka" ? "#d9f99d" : sw.kind === "begemot" ? "#fed7aa" : "#fecaca";
            const badge = this.add.text(0, -28, "", {
              fontFamily: "SteelMono, monospace",
              fontSize: "10.5px",
              color: tagCol,
              backgroundColor: tagBg,
              padding: { x: 4, y: 1 }
            }).setOrigin(0.5);
            const children = acidGlow ? [ring, shadow, acidGlow, img, badge] : [ring, shadow, img, badge];
            cont.add(children);
            cont.setScale(1.3, 0.2).setAlpha(0.2);
            this.tweens.add({
              targets: cont,
              y: oy,
              scaleX: 1,
              scaleY: 1,
              alpha: 1,
              duration: 320,
              ease: "Back.easeOut"
            });
            sv = { container: cont, ring, acidGlow, shadow, sprite: img, badge, kind: sw.kind };
            this.swarmPool.set(id, sv);
          } else if (!this.animatingSwarms.has(id)) {
            this.tweens.add({ targets: sv.container, x: ox, y: oy, duration: 280, ease: "Cubic.easeOut" });
          }
          this.updateSwarmVisual(sv, sw.kind, sw.hp, sw.maxHp, sw.movedThisTurn);
        });
      }
      this.manualFocusCell = null;
      this.updateCameraFraming(false);
    }
    updateSwarmVisual(sv, kind, hp, maxHp, moved) {
      const hpStr = maxHp > 1 ? ` ${"\u2665".repeat(hp)}${"\u2661".repeat(maxHp - hp)}` : "";
      const shortTag = kind === "plevaka" ? "\u041F" : kind === "begemot" ? "\u0411" : "\u0420";
      sv.badge.setText(`${shortTag}${hpStr}`);
      const showMoveRing = this.engine.state.activeRole === "overseer" && this.engine.state.subPhase === "overseer_move" && !moved;
      sv.ring.setVisible(showMoveRing);
    }
    getOrCreateChasmVisual(chasmId, initialInvested) {
      let vis = this.chasmVisuals.get(chasmId);
      if (!vis) {
        vis = {
          displayInvested: initialInvested,
          weldFlash: 0,
          weldX: 0,
          weldY: 0,
          completeFlash: 0,
          lockAnim: 0
        };
        this.chasmVisuals.set(chasmId, vis);
      }
      return vis;
    }
    onChasmBeamLanded(b) {
      const vis = this.getOrCreateChasmVisual(b.chasmId, b.segmentIndex);
      vis.displayInvested = Math.max(vis.displayInvested, b.segmentIndex + 1);
      vis.weldFlash = 1;
      vis.weldX = b.targetX;
      vis.weldY = b.targetY;
      const cy = this.getCellY(b.cell);
      this.spawnElectricArc(-128, b.targetY, -LANE_OFFSET_X, b.targetY, 16707722, 2.6);
      this.spawnElectricArc(LANE_OFFSET_X, b.targetY, 128, b.targetY, 16707722, 2.6);
      for (const wx of [-92, 0, 92]) {
        this.emitParticles("spark", wx, b.targetY, 9, {
          color: 16707722,
          speedMin: 55,
          speedMax: 165,
          sizeMin: 2.8,
          sizeMax: 5.2,
          lifeMin: 0.2,
          lifeMax: 0.45
        });
        this.emitParticles("ember", wx, b.targetY, 4, {
          color: 16347926,
          speedMin: 30,
          speedMax: 95,
          lifeMin: 0.22,
          lifeMax: 0.46
        });
      }
      this.emitParticles("smoke", 0, b.targetY, 5, {
        color: 13358561,
        speedMin: 16,
        speedMax: 55,
        sizeMin: 8,
        sizeMax: 15,
        grow: 18,
        alpha: 0.38
      });
      if (b.isFinal) {
        vis.completeFlash = 1;
        vis.lockAnim = 0.05;
        this.audio.play("sfx_power", 0.82);
        this.cameras.main.shake(190, 75e-4);
        this.spawnShockwave(0, cy, 2278750, 118);
        this.spawnShockwave(0, cy, 16707722, 74);
        this.emitParticles("spark", -126, cy, 18, { color: 4906624, speedMin: 60, speedMax: 180 });
        this.emitParticles("spark", 126, cy, 18, { color: 16498468, speedMin: 60, speedMax: 180 });
        this.spawnFloatingText(0, cy - 52, "\u2705 \u041C\u041E\u0421\u0422 \u0417\u0410\u041C\u041A\u041D\u0423\u0422! \u0411\u0410\u0417\u0410 \u0415\u0414\u0415\u0422!", "#bbf7d0", "#14532df2");
      } else {
        this.audio.play("sfx_click", 0.7);
        this.cameras.main.shake(65, 28e-4);
        this.spawnShockwave(0, b.targetY, 16096779, 48);
      }
      this.syncChasmSprites();
    }
    animateBaseMove(from, to, opts = {}) {
      if (!this.baseContainer) return;
      const fromClamped = Math.max(0, from);
      const toClamped = Math.max(0, to);
      const toY = this.getCellY(toClamped);
      const dir = toClamped > fromClamped ? -1 : toClamped < fromClamped ? 1 : 0;
      const distCells = Math.abs(toClamped - fromClamped);
      const delayMs = opts.delay ?? 0;
      const duration = opts.boost ? 760 : opts.rollback ? 540 : Math.max(480, distCells * 520);
      this.lastVisualBasePos = to;
      this.baseMoveDir = dir;
      this.baseMoveIsBoost = !!opts.boost;
      this.baseMoveIsRollback = !!opts.rollback;
      this.baseMoveMotionTimer = Math.max(this.baseMoveMotionTimer, (duration + delayMs) / 1e3 + 0.22);
      this.baseEngineGlow = 1;
      if (this.baseMoveTween) {
        this.baseMoveTween.stop();
        this.baseMoveTween = void 0;
      }
      const stepColor = opts.rollback ? 15680580 : opts.boost ? 16347926 : dir > 0 ? 16498468 : 3718648;
      let midCellFlashed = false;
      const midCell = distCells === 2 ? Math.round((fromClamped + toClamped) * 0.5) : null;
      const midY = midCell !== null ? this.getCellY(midCell) : 0;
      this.baseMoveTween = this.tweens.add({
        targets: this.baseContainer,
        y: toY,
        duration,
        delay: delayMs,
        ease: "Cubic.easeInOut",
        onStart: () => {
          this.baseEngineGlow = 1;
          this.cellStepFlashes.push({
            cell: fromClamped,
            color: stepColor,
            life: 0.75,
            maxLife: 0.75,
            dir
          });
          this.tweens.add({
            targets: this.baseCrawlerSprite,
            scaleY: 0.535,
            duration: 95,
            yoyo: true,
            ease: "Quad.easeOut"
          });
          const curY = this.baseContainer.y;
          for (const tx of [-120, 120]) {
            this.emitParticles("spark", tx, curY - dir * 48, opts.boost ? 12 : 7, {
              color: opts.rollback ? 15680580 : opts.boost ? 16498468 : 8246268,
              speedMin: 45,
              speedMax: 135,
              lifeMin: 0.2,
              lifeMax: 0.42
            });
          }
          for (const ex of [-94, 94]) {
            this.emitParticles("smoke", ex, curY + 54, opts.boost ? 7 : 4, {
              color: opts.boost ? 16628340 : 9741240,
              speedMin: 22,
              speedMax: 68,
              sizeMin: 8,
              sizeMax: 15,
              grow: 20,
              lifeMin: 0.45,
              lifeMax: 0.85,
              alpha: 0.52
            });
          }
        },
        onUpdate: () => {
          const vib = opts.boost || opts.rollback ? 2.2 : 1.1;
          this.baseCrawlerSprite.x = (Math.random() - 0.5) * vib;
          if (midCell !== null && !midCellFlashed) {
            const crossed = dir < 0 ? this.baseContainer.y <= midY + 12 : this.baseContainer.y >= midY - 12;
            if (crossed) {
              midCellFlashed = true;
              this.cellStepFlashes.push({
                cell: midCell,
                color: stepColor,
                life: 0.9,
                maxLife: 0.9,
                dir
              });
              this.spawnShockwave(0, midY, stepColor, 58);
            }
          }
        },
        onComplete: () => {
          this.baseCrawlerSprite.x = 0;
          this.baseMoveDir = 0;
          this.baseMoveTween = void 0;
          this.cellStepFlashes.push({
            cell: toClamped,
            color: stepColor,
            life: 1.05,
            maxLife: 1.05,
            dir
          });
          this.tweens.add({
            targets: this.baseCrawlerSprite,
            y: dir * 3.5,
            duration: 75,
            yoyo: true,
            ease: "Quad.easeOut",
            onComplete: () => {
              if (this.baseCrawlerSprite) this.baseCrawlerSprite.y = 0;
            }
          });
        }
      });
    }
    syncChasmSprites() {
      const st = this.engine.state;
      for (const ch of st.chasms) {
        const cy = this.getCellY(ch.cell);
        const vis = this.getOrCreateChasmVisual(ch.id, ch.invested);
        const hasActiveBeams = this.chasmBuildBeams.some((b) => b.chasmId === ch.id);
        if (!hasActiveBeams) {
          vis.displayInvested = ch.cleared ? ch.cost : ch.invested;
          if (ch.cleared && vis.lockAnim < 1) vis.lockAnim = 1;
        }
        let sprite = this.chasmSprites.get(ch.id);
        if (!sprite) {
          sprite = this.add.image(0, cy, "chasm_ravine").setDisplaySize(324, 108).setDepth(6.1);
          this.chasmSprites.set(ch.id, sprite);
        } else {
          sprite.setPosition(0, cy);
        }
        const visuallyCleared = ch.cleared && vis.displayInvested >= ch.cost;
        sprite.setAlpha(visuallyCleared ? 0.58 : 0.96);
        let badge = this.chasmBadges.get(ch.id);
        if (visuallyCleared) {
          if (badge) badge.setVisible(false);
        } else {
          const shownInv = Math.min(ch.cost, Math.floor(vis.displayInvested));
          const labelText = `\u26D4 \u041E\u0411\u0420\u042B\u0412 \u2022 ${shownInv}/${ch.cost} \u0414.`;
          if (!badge) {
            badge = this.add.text(0, cy - 36, labelText, {
              fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
              fontSize: "11px",
              color: "#ffedd5",
              backgroundColor: "#7c2d12f2",
              padding: { x: 8, y: 2 }
            }).setOrigin(0.5).setDepth(11.2);
            this.chasmBadges.set(ch.id, badge);
          } else {
            badge.setText(labelText).setPosition(0, cy - 36).setVisible(true);
          }
        }
      }
    }
    drawChasmOverlays(timeSec) {
      if (!this.chasmGfx || !this.chasmUnderGfx) return;
      this.chasmUnderGfx.clear();
      this.chasmGfx.clear();
      const st = this.engine.state;
      const beaconPulse = 0.5 + 0.5 * Math.sin(timeSec * 6.5);
      const slowPulse = 0.5 + 0.5 * Math.sin(timeSec * 2.4);
      const halfW = 156;
      const halfH = 46;
      for (const ch of st.chasms) {
        const cy = this.getCellY(ch.cell);
        const vis = this.getOrCreateChasmVisual(ch.id, ch.invested);
        const shownInv = Math.min(ch.cost, vis.displayInvested);
        const visuallyCleared = ch.cleared && shownInv >= ch.cost;
        this.chasmUnderGfx.fillStyle(197896, 0.97);
        this.chasmUnderGfx.fillRect(-halfW - 2, cy - halfH, (halfW + 2) * 2, halfH * 2);
        this.chasmUnderGfx.fillStyle(1120295, 0.85);
        this.chasmUnderGfx.fillRect(-halfW + 4, cy - halfH + 3, (halfW - 4) * 2, 11);
        this.chasmUnderGfx.fillRect(-halfW + 4, cy + halfH - 14, (halfW - 4) * 2, 11);
        this.chasmUnderGfx.fillStyle(461327, 0.96);
        this.chasmUnderGfx.fillEllipse(0, cy + 2, 260, 62);
        const abyssAlpha = visuallyCleared ? 0.05 : 0.14 + 0.1 * slowPulse;
        this.chasmUnderGfx.fillStyle(6660877, abyssAlpha * 0.85);
        this.chasmUnderGfx.fillEllipse(-44, cy + 4, 130, 34);
        this.chasmUnderGfx.fillStyle(15357964, abyssAlpha);
        this.chasmUnderGfx.fillEllipse(34, cy - 2, 145, 36);
        for (const edgeDir of [-1, 1]) {
          const edgeY = cy + edgeDir * halfH;
          this.chasmUnderGfx.fillStyle(3359061, 0.96);
          this.chasmUnderGfx.fillRect(-halfW, edgeY - 5, halfW * 2, 10);
          this.chasmUnderGfx.fillStyle(16096779, visuallyCleared ? 0.32 : 0.88);
          for (let sx = -halfW + 6; sx < halfW - 14; sx += 22) {
            this.chasmUnderGfx.fillRect(sx, edgeY - 4, 11, 8);
          }
          if (!visuallyCleared) {
            for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
              for (const railOff of [-24, 20]) {
                const rx = lx + railOff;
                this.chasmUnderGfx.fillStyle(6583435, 0.95);
                this.chasmUnderGfx.fillRect(rx, edgeY - edgeDir * 12, 5, 14);
                this.chasmUnderGfx.lineStyle(2, 9741240, 0.9);
                this.chasmUnderGfx.lineBetween(
                  rx + 2,
                  edgeY - edgeDir * 10,
                  rx + (railOff < 0 ? -4 : 6),
                  edgeY - edgeDir * 20
                );
              }
            }
          }
        }
        const segCount = Math.max(1, ch.cost);
        const bridgeTop = cy - 42;
        const bridgeBot = cy + 42;
        const segH = (bridgeBot - bridgeTop) / segCount;
        if (visuallyCleared) {
          this.chasmGfx.fillStyle(1976635, 0.9);
          this.chasmGfx.fillRoundedRect(-144, bridgeTop, 288, bridgeBot - bridgeTop, 4);
          for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
            this.chasmGfx.fillStyle(3359061, 0.95);
            this.chasmGfx.fillRect(lx - 32, bridgeTop, 64, bridgeBot - bridgeTop);
            this.chasmGfx.fillStyle(9741240, 0.95);
            this.chasmGfx.fillRect(lx - 26, bridgeTop, 6, bridgeBot - bridgeTop);
            this.chasmGfx.fillRect(lx + 20, bridgeTop, 6, bridgeBot - bridgeTop);
            this.chasmGfx.lineStyle(2, 4674921, 0.85);
            for (let ty = bridgeTop + 8; ty < bridgeBot - 4; ty += 12) {
              this.chasmGfx.lineBetween(lx - 24, ty, lx + 24, ty);
            }
          }
          this.chasmGfx.fillStyle(4674921, 0.95);
          this.chasmGfx.fillRect(-144, bridgeTop, 14, bridgeBot - bridgeTop);
          this.chasmGfx.fillRect(130, bridgeTop, 14, bridgeBot - bridgeTop);
          this.chasmGfx.lineStyle(2, 9741240, 0.65);
          for (let ty = bridgeTop + 4; ty < bridgeBot - 12; ty += 18) {
            this.chasmGfx.lineBetween(-142, ty, -132, ty + 14);
            this.chasmGfx.lineBetween(-132, ty, -142, ty + 14);
            this.chasmGfx.lineBetween(132, ty, 142, ty + 14);
            this.chasmGfx.lineBetween(142, ty, 132, ty + 14);
          }
          const lockSlide = 1 - vis.lockAnim;
          this.chasmGfx.fillStyle(2278750, 0.85);
          for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
              const cx = sx * (142 + lockSlide * 14);
              const py = cy + sy * 36;
              this.chasmGfx.fillRoundedRect(cx - 8, py - 5, 16, 10, 2);
            }
          }
          if (vis.completeFlash > 0) {
            this.chasmGfx.fillStyle(4906624, 0.38 * vis.completeFlash);
            this.chasmGfx.fillRoundedRect(-146, bridgeTop - 2, 292, bridgeBot - bridgeTop + 4, 5);
            this.chasmGfx.lineStyle(3.5, 12318672, 0.95 * vis.completeFlash);
            this.chasmGfx.strokeRoundedRect(-146, bridgeTop - 2, 292, bridgeBot - bridgeTop + 4, 5);
          }
          this.chasmGfx.lineStyle(2, 2278750, 0.7);
          this.chasmGfx.strokeRoundedRect(-144, bridgeTop, 288, bridgeBot - bridgeTop, 4);
          for (const bx of [-148, 148]) {
            this.chasmGfx.fillStyle(2278750, 0.32 + 0.35 * beaconPulse);
            this.chasmGfx.fillCircle(bx, cy, 9);
            this.chasmGfx.fillStyle(12318672, 0.95);
            this.chasmGfx.fillCircle(bx, cy, 3.5);
          }
          continue;
        }
        for (let seg = 0; seg < segCount; seg++) {
          const bayBot = bridgeBot - seg * segH;
          const bayTop = bayBot - segH;
          const built = seg < shownInv;
          if (built) {
            this.chasmGfx.fillStyle(3359061, 0.94);
            this.chasmGfx.fillRect(-138, bayTop + 1, 276, segH - 2);
            this.chasmGfx.lineStyle(2, 16498468, 0.9);
            this.chasmGfx.strokeRect(-138, bayTop + 1, 276, segH - 2);
            for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
              this.chasmGfx.fillStyle(9741240, 0.95);
              this.chasmGfx.fillRect(lx - 26, bayTop + 1, 6, segH - 2);
              this.chasmGfx.fillRect(lx + 20, bayTop + 1, 6, segH - 2);
            }
            this.chasmGfx.lineStyle(1.6, 16096779, 0.72);
            this.chasmGfx.lineBetween(-134, bayTop + 3, -96, bayBot - 3);
            this.chasmGfx.lineBetween(-96, bayTop + 3, -134, bayBot - 3);
            this.chasmGfx.lineBetween(96, bayTop + 3, 134, bayBot - 3);
            this.chasmGfx.lineBetween(134, bayTop + 3, 96, bayBot - 3);
          } else {
            this.chasmGfx.lineStyle(1.2, 16347926, 0.28 + 0.14 * beaconPulse);
            this.chasmGfx.strokeRect(-134, bayTop + 2, 268, segH - 4);
          }
        }
        if (vis.weldFlash > 0) {
          const wf = vis.weldFlash;
          this.chasmGfx.fillStyle(16707722, 0.55 * wf);
          this.chasmGfx.fillEllipse(0, vis.weldY, 260 * wf, 18 * wf);
          this.chasmGfx.fillStyle(16777215, 0.9 * wf);
          this.chasmGfx.fillCircle(-LANE_OFFSET_X, vis.weldY, 10 * wf);
          this.chasmGfx.fillCircle(LANE_OFFSET_X, vis.weldY, 10 * wf);
        }
        this.chasmGfx.lineStyle(2.8, 16347926, 0.72 + 0.25 * beaconPulse);
        this.chasmGfx.strokeRoundedRect(-halfW, cy - halfH, halfW * 2, halfH * 2, 5);
        for (const side of [-1, 1]) {
          const bx = side * (halfW - 2);
          const altPulse = side < 0 ? beaconPulse : 1 - beaconPulse;
          this.chasmGfx.fillStyle(1841431, 0.96);
          this.chasmGfx.fillCircle(bx, cy, 9);
          this.chasmGfx.fillStyle(15680580, 0.25 + 0.58 * altPulse);
          this.chasmGfx.fillCircle(bx, cy, 15 + altPulse * 6);
          this.chasmGfx.fillStyle(16707722, 0.55 + 0.45 * altPulse);
          this.chasmGfx.fillCircle(bx, cy, 4.2);
        }
      }
    }
    drawRocketSiloVfx(timeSec) {
      if (!this.siloVfxGfx) return;
      const g = this.siloVfxGfx;
      g.clear();
      const st = this.engine.state;
      const siloY = this.getCellY(20);
      const fuel = st.rocketFuel;
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.2);
      const fastPulse = 0.5 + 0.5 * Math.sin(timeSec * 9);
      const powerPaused = st.basePos === 20 && st.power < 4;
      const pipeAnchors = [
        [-128, siloY - 46],
        [128, siloY - 46],
        [-128, siloY + 48],
        [128, siloY + 48]
      ];
      for (let i = 0; i < ROCKET_FUEL_TARGET; i++) {
        const [px, py] = pipeAnchors[i];
        const lit = i < fuel;
        const midX = px * 0.45;
        const midY = siloY + (py - siloY) * 0.45;
        g.lineStyle(7, 1976635, 0.88);
        g.lineBetween(px, py, midX, midY);
        g.lineStyle(3.5, lit ? 2278750 : 4674921, lit ? 0.9 : 0.6);
        g.lineBetween(px, py, midX, midY);
        if (lit) {
          const flowT = (timeSec * 1.1 + i * 0.25) % 1;
          const fx = import_phaser.default.Math.Linear(px, midX, flowT);
          const fy = import_phaser.default.Math.Linear(py, midY, flowT);
          g.fillStyle(4906624, 0.9);
          g.fillCircle(fx, fy, 4.5);
          g.fillStyle(12318672, 0.95);
          g.fillCircle(fx, fy, 2.2);
        }
        g.fillStyle(988970, 0.95);
        g.fillCircle(px, py, 8);
        g.fillStyle(lit ? 2278750 : 6583435, lit ? 0.85 + 0.15 * pulse : 0.55);
        g.fillCircle(px, py, 4.5);
      }
      const ringR = 54;
      g.lineStyle(5, 1976635, 0.72);
      g.strokeCircle(0, siloY, ringR);
      for (let seg = 0; seg < ROCKET_FUEL_TARGET; seg++) {
        const startA = -Math.PI * 0.5 + seg * (Math.PI * 0.5) + 0.12;
        const endA = startA + Math.PI * 0.5 - 0.24;
        const lit = seg < fuel;
        if (lit) {
          const isFresh = seg === this.siloLastFueledIdx && this.siloFuelFlashTimer > 0;
          const freshRatio = isFresh ? this.siloFuelFlashTimer / 0.85 : 0;
          const segCol = fuel >= ROCKET_FUEL_TARGET ? 16498468 : 2278750;
          g.lineStyle(8 + freshRatio * 10, isFresh ? 16707722 : segCol, 0.28 + 0.18 * pulse + freshRatio * 0.45);
          g.beginPath();
          g.arc(0, siloY, ringR + freshRatio * 4, startA, endA, false);
          g.strokePath();
          g.lineStyle(4 + freshRatio * 3, isFresh ? 16777215 : fuel >= ROCKET_FUEL_TARGET ? 16707722 : 4906624, 0.95);
          g.beginPath();
          g.arc(0, siloY, ringR, startA, endA, false);
          g.strokePath();
        }
      }
      if (fuel > 0) {
        const ready = fuel >= ROCKET_FUEL_TARGET && st.power >= 4;
        const glowCol = ready ? 16096779 : 2278750;
        const glowAlpha = (0.12 + 0.08 * fuel) * (0.75 + 0.25 * pulse);
        g.fillStyle(glowCol, glowAlpha);
        g.fillCircle(0, siloY, 32 + fuel * 6);
        if (ready) {
          g.lineStyle(2.5, 16707722, 0.65 + 0.35 * fastPulse);
          g.strokeCircle(0, siloY, 64 + fastPulse * 6);
        }
      }
      if (powerPaused) {
        g.lineStyle(3, 16347926, 0.5 + 0.45 * fastPulse);
        g.strokeCircle(0, siloY, 68);
      }
    }
    emitParticles(kind, x, y, count, opts) {
      const speedMin = opts.speedMin ?? 30;
      const speedMax = opts.speedMax ?? 110;
      const sizeMin = opts.sizeMin ?? 3;
      const sizeMax = opts.sizeMax ?? 7;
      const lifeMin = opts.lifeMin ?? 0.3;
      const lifeMax = opts.lifeMax ?? 0.65;
      const angleMin = opts.angleMin ?? 0;
      const angleMax = opts.angleMax ?? Math.PI * 2;
      const grow = opts.grow ?? 0;
      const drag = opts.drag ?? 0.92;
      const alpha = opts.alpha ?? 0.9;
      for (let i = 0; i < count; i++) {
        if (this.particles.length > 260) this.particles.shift();
        const angle = angleMin + Math.random() * (angleMax - angleMin);
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const maxLife = lifeMin + Math.random() * (lifeMax - lifeMin);
        this.particles.push({
          kind,
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: sizeMin + Math.random() * (sizeMax - sizeMin),
          grow,
          color: opts.color,
          alpha,
          life: maxLife,
          maxLife,
          drag
        });
      }
    }
    spawnElectricArc(x1, y1, x2, y2, color, width = 2.4) {
      const segs = 6;
      const pts = [{ x: x1, y: y1 }];
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        const jitter = 14;
        pts.push({
          x: import_phaser.default.Math.Linear(x1, x2, t) + (Math.random() - 0.5) * jitter,
          y: import_phaser.default.Math.Linear(y1, y2, t) + (Math.random() - 0.5) * jitter
        });
      }
      pts.push({ x: x2, y: y2 });
      this.arcs.push({ points: pts, color, width, life: 0.24, maxLife: 0.24 });
    }
    spawnDecal(kind, x, y, radius) {
      if (this.decals.length > 18) this.decals.shift();
      this.decals.push({ kind, x, y, radius, life: 5.5, maxLife: 5.5 });
    }
    flashBaseDamage() {
      this.baseHitFlashTimer = 0.22;
      this.baseCrawlerSprite.setTint(16739179).setTintMode(import_phaser.default.TintModes.FILL);
      this.tweens.add({
        targets: this.baseContainer,
        x: 7,
        duration: 45,
        yoyo: true,
        repeat: 2,
        onComplete: () => {
          if (this.baseContainer) this.baseContainer.x = 0;
        }
      });
    }
    spawnAcidProjectile(x1, y1, x2, y2) {
      this.emitParticles("spore", x1, y1, 8, {
        color: 12513892,
        speedMin: 22,
        speedMax: 75,
        sizeMin: 2.5,
        sizeMax: 5.5,
        lifeMin: 0.16,
        lifeMax: 0.3
      });
      const glob = this.add.container(x1, y1).setDepth(17);
      const halo = this.add.circle(0, 0, 16, 6660877, 0.35);
      const outer = this.add.circle(0, 0, 10, 8702998, 0.78);
      const inner = this.add.circle(0, 0, 5.5, 15531211, 0.98);
      glob.add([halo, outer, inner]);
      this.tweens.add({
        targets: glob,
        x: x2,
        y: y2,
        duration: 240,
        ease: "Quad.easeIn",
        onUpdate: () => {
          if (Math.random() < 0.75) {
            this.emitParticles("spore", glob.x, glob.y, 1, {
              color: 10741301,
              speedMin: 10,
              speedMax: 32,
              sizeMin: 3,
              sizeMax: 6,
              lifeMin: 0.18,
              lifeMax: 0.32
            });
          }
        },
        onComplete: () => {
          glob.destroy();
          this.spawnShockwave(x2, y2, 8702998, 52);
          this.emitParticles("spore", x2, y2, 16, {
            color: 10741301,
            speedMin: 40,
            speedMax: 135,
            sizeMin: 3.5,
            sizeMax: 7.5,
            lifeMin: 0.25,
            lifeMax: 0.55
          });
          this.spawnDecal("acid", x2, y2, 24);
        }
      });
    }
    spawnFlyingPartTokens(fromX, fromY, count, mode, targetX, targetY) {
      const n = Math.max(1, Math.min(4, count));
      for (let i = 0; i < n; i++) {
        const delay = i * 90;
        const spread = (i - (n - 1) * 0.5) * 34;
        const sx = fromX + (mode === "dismantle" ? i % 2 === 0 ? -78 : 78 : spread * 0.4);
        const sy = fromY + (mode === "dismantle" ? -6 : -14);
        const tok = this.add.image(sx, sy, "part_token").setScale(0.08).setDepth(20.5).setAlpha(0);
        const destX = targetX !== void 0 ? targetX + spread * 0.5 : mode === "dismantle" ? sx + (i % 2 === 0 ? -55 : 55) : fromX - 185 + spread * 0.35;
        const destY = targetY !== void 0 ? targetY : mode === "dismantle" ? sy - 82 : sy - 115;
        const ctrlX = (sx + destX) * 0.5 + (mode === "dismantle" ? i % 2 === 0 ? -42 : 42 : -35);
        const ctrlY = Math.min(sy, destY) - (mode === "dismantle" ? 54 : 46);
        const prog = { t: 0 };
        this.tweens.add({
          targets: prog,
          t: 1,
          duration: mode === "chasm" ? 320 : 520,
          delay,
          ease: "Cubic.easeInOut",
          onStart: () => {
            if (!tok.active) return;
            tok.setAlpha(1).setScale(0.32);
            this.emitParticles("spark", sx, sy, 5, {
              color: 16707722,
              speedMin: 35,
              speedMax: 95,
              sizeMin: 2.5,
              sizeMax: 4.5,
              lifeMin: 0.16,
              lifeMax: 0.32
            });
          },
          onUpdate: () => {
            if (!tok.active) return;
            const t = prog.t;
            const inv = 1 - t;
            tok.x = inv * inv * sx + 2 * inv * t * ctrlX + t * t * destX;
            tok.y = inv * inv * sy + 2 * inv * t * ctrlY + t * t * destY;
            tok.rotation = t * Math.PI * (mode === "dismantle" ? 3.5 : 2.2);
            const sc = 0.28 + Math.sin(t * Math.PI) * 0.14;
            tok.setScale(sc);
            if (Math.random() < 0.45) {
              this.emitParticles("spark", tok.x, tok.y, 1, {
                color: 16498468,
                speedMin: 8,
                speedMax: 28,
                sizeMin: 2,
                sizeMax: 3.5,
                lifeMin: 0.14,
                lifeMax: 0.26
              });
            }
          },
          onComplete: () => {
            if (!tok.active) return;
            this.spawnShockwave(tok.x, tok.y, 16498468, 24);
            tok.destroy();
          }
        });
      }
    }
    spawnBiomassOrbs(fromY, amount) {
      const orbCount = Math.max(2, Math.min(6, amount));
      for (let i = 0; i < orbCount; i++) {
        const startX = (i % 2 === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X) + (Math.random() - 0.5) * 26;
        const startY = fromY + (Math.random() - 0.5) * 18;
        const destX = 225;
        const destY = fromY - 120 - i * 12;
        const ctrlX = startX + 120;
        const ctrlY = startY - 95;
        const orb = this.add.container(startX, startY).setDepth(19.5).setAlpha(0);
        const glow = this.add.circle(0, 0, 11, 11032055, 0.38);
        const core = this.add.circle(0, 0, 5.5, 15772668, 0.96);
        orb.add([glow, core]);
        const prog = { t: 0 };
        this.tweens.add({
          targets: prog,
          t: 1,
          duration: 540,
          delay: i * 65,
          ease: "Cubic.easeInOut",
          onStart: () => {
            if (orb.active) orb.setAlpha(1);
          },
          onUpdate: () => {
            if (!orb.active) return;
            const t = prog.t;
            const inv = 1 - t;
            orb.x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * destX;
            orb.y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * destY;
            orb.setScale(0.85 + Math.sin(t * Math.PI) * 0.45);
            if (Math.random() < 0.55) {
              this.emitParticles("spore", orb.x, orb.y, 1, {
                color: 12616956,
                speedMin: 8,
                speedMax: 26,
                sizeMin: 2.5,
                sizeMax: 5,
                lifeMin: 0.16,
                lifeMax: 0.32
              });
            }
          },
          onComplete: () => {
            if (!orb.active) return;
            this.spawnShockwave(orb.x, orb.y, 12616956, 22);
            orb.destroy();
          }
        });
      }
    }
    spawnFuelCellSurge(fuelIndex) {
      const siloY = this.getCellY(20);
      const pipeAnchors = [
        [-128, siloY - 46],
        [128, siloY - 46],
        [-128, siloY + 48],
        [128, siloY + 48]
      ];
      const [px, py] = pipeAnchors[Math.max(0, Math.min(3, fuelIndex))] ?? [-128, siloY + 48];
      const startY = this.baseContainer ? this.baseContainer.y - 16 : siloY + 34;
      const cell = this.add.container(0, startY).setDepth(18.5);
      const halo = this.add.circle(0, 0, 16, 2278750, 0.38);
      const body = this.add.rectangle(0, 0, 12, 20, 4906624, 0.96).setStrokeStyle(2, 16707722, 0.95);
      cell.add([halo, body]);
      this.tweens.add({
        targets: cell,
        x: px,
        y: py,
        duration: 210,
        ease: "Quad.easeOut",
        onUpdate: () => {
          if (Math.random() < 0.7) {
            this.emitParticles("spark", cell.x, cell.y, 1, {
              color: 4906624,
              speedMin: 15,
              speedMax: 45,
              sizeMin: 2.5,
              sizeMax: 4.5,
              lifeMin: 0.14,
              lifeMax: 0.28
            });
          }
        },
        onComplete: () => {
          if (!cell.active) return;
          this.spawnShockwave(px, py, 4906624, 32);
          this.tweens.add({
            targets: cell,
            x: 0,
            y: siloY,
            scale: 0.55,
            duration: 240,
            ease: "Cubic.easeIn",
            onUpdate: () => {
              if (Math.random() < 0.75) {
                this.emitParticles("spark", cell.x, cell.y, 1, {
                  color: 16707722,
                  speedMin: 20,
                  speedMax: 60,
                  sizeMin: 2.5,
                  sizeMax: 5,
                  lifeMin: 0.15,
                  lifeMax: 0.3
                });
              }
            },
            onComplete: () => {
              if (!cell.active) return;
              cell.destroy();
              this.siloLastFueledIdx = fuelIndex;
              this.siloFuelFlashTimer = 0.85;
              this.spawnShockwave(0, siloY, 2278750, 98);
              this.spawnShockwave(0, siloY, 16707722, 58);
              this.emitParticles("spark", 0, siloY, 22, { color: 4906624, speedMin: 50, speedMax: 165 });
            }
          });
        }
      });
    }
    spawnMineDropOrRelocate(mineId, toLane, toPos, relocated, fromLane, fromPos) {
      const tx = toLane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
      const ty = this.getCellY(toPos);
      const sx = relocated && fromLane !== void 0 ? fromLane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X : 76;
      const sy = relocated && fromPos !== void 0 ? this.getCellY(fromPos) : this.baseContainer ? this.baseContainer.y + 8 : this.getCellY(this.engine.state.basePos) + 8;
      if (mineId !== void 0) {
        this.animatingMines.add(mineId);
      }
      if (relocated) {
        this.spawnShockwave(sx, sy, 3718648, 36);
        this.emitParticles("spark", sx, sy, 8, { color: 3718648, speedMin: 25, speedMax: 75 });
        this.drawTrailBeam(sx, sy, tx, ty, 16096779, 4);
      } else if (this.defenderSprite) {
        this.tweens.add({
          targets: this.defenderSprite,
          scaleX: 0.5,
          scaleY: 0.4,
          duration: 100,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      }
      const flyShadow = this.add.circle(sx, sy + 6, 12, 132631, 0.42).setDepth(14.5);
      const flyMine = this.add.image(sx, sy, "mine").setScale(0.24).setDepth(17.5);
      const ctrlX = (sx + tx) * 0.5 + (tx >= sx ? 24 : -24);
      const ctrlY = Math.min(sy, ty) - 48;
      const prog = { t: 0 };
      this.tweens.add({
        targets: prog,
        t: 1,
        duration: relocated ? 340 : 300,
        ease: "Quad.easeInOut",
        onUpdate: () => {
          if (!flyMine.active) return;
          const t = prog.t;
          const inv = 1 - t;
          const arcX = inv * inv * sx + 2 * inv * t * ctrlX + t * t * tx;
          const arcY = inv * inv * sy + 2 * inv * t * ctrlY + t * t * ty;
          flyMine.setPosition(arcX, arcY);
          flyMine.rotation = t * Math.PI * 2;
          flyMine.setScale(0.2 + Math.sin(t * Math.PI) * 0.11);
          flyShadow.setPosition(import_phaser.default.Math.Linear(sx, tx, t), import_phaser.default.Math.Linear(sy, ty, t) + 5);
          flyShadow.setScale(0.75 + 0.45 * t);
        },
        onComplete: () => {
          flyMine.destroy();
          flyShadow.destroy();
          if (mineId !== void 0) {
            this.animatingMines.delete(mineId);
            const mv = this.minePool.get(mineId);
            if (mv && mv.container.active) {
              mv.container.setPosition(tx, ty).setAlpha(1).setScale(1.25);
              this.tweens.add({
                targets: mv.container,
                scale: 1,
                duration: 180,
                ease: "Back.easeOut"
              });
            }
          }
          this.spawnShockwave(tx, ty, 16096779, 48);
          this.time.delayedCall(90, () => {
            this.spawnShockwave(tx, ty, 15680580, 34);
          });
          this.emitParticles("spark", tx, ty, 12, { color: 16498468, speedMin: 35, speedMax: 105 });
          this.emitParticles("smoke", tx, ty, 5, {
            color: 9741240,
            speedMin: 14,
            speedMax: 42,
            sizeMin: 5,
            sizeMax: 10,
            grow: 12,
            alpha: 0.4
          });
        }
      });
    }
    spawnDefenderBullet(bx, by, tx, ty, swarmId, kind, killed) {
      if (this.defenderSprite) {
        this.tweens.add({
          targets: this.defenderSprite,
          scaleX: 0.49,
          scaleY: 0.39,
          duration: 85,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      }
      const angle = Math.atan2(ty - by, tx - bx);
      const muzzle = this.add.graphics().setDepth(17.5);
      muzzle.fillStyle(16707722, 0.95);
      muzzle.fillCircle(bx, by, 10);
      muzzle.fillStyle(3718648, 0.72);
      muzzle.fillTriangle(
        bx + Math.cos(angle + 0.5) * 7,
        by + Math.sin(angle + 0.5) * 7,
        bx + Math.cos(angle - 0.5) * 7,
        by + Math.sin(angle - 0.5) * 7,
        bx + Math.cos(angle) * 32,
        by + Math.sin(angle) * 32
      );
      this.tweens.add({
        targets: muzzle,
        alpha: 0,
        duration: 150,
        onComplete: () => muzzle.destroy()
      });
      const bolt = this.add.container(bx, by).setDepth(18);
      const boltHalo = this.add.circle(0, 0, 10, 3718648, 0.48);
      const boltCore = this.add.rectangle(0, 0, 18, 5, 16777215, 0.98).setRotation(angle);
      bolt.add([boltHalo, boltCore]);
      this.drawLaserTracer(bx, by, tx, ty, 3718648);
      this.tweens.add({
        targets: bolt,
        x: tx,
        y: ty,
        duration: 130,
        ease: "Linear",
        onComplete: () => {
          bolt.destroy();
          this.cameras.main.shake(killed ? 120 : 75, killed ? 5e-3 : 3e-3);
          this.spawnShockwave(tx, ty, 3718648, killed ? 58 : 42);
          this.emitParticles("spark", tx, ty, killed ? 22 : 12, {
            color: killed ? 16498468 : 8246268,
            speedMin: 55,
            speedMax: 185
          });
          if (killed) {
            this.emitParticles("spore", tx, ty, 14, {
              color: kind === "plevaka" ? 8702998 : kind === "begemot" ? 16347926 : 11032055,
              speedMin: 40,
              speedMax: 140,
              sizeMin: 4,
              sizeMax: 9
            });
            this.spawnDecal(kind === "plevaka" ? "acid" : "scorch", tx, ty, 20);
          } else {
            const sv = this.swarmPool.get(swarmId);
            if (sv && sv.sprite.active) {
              sv.sprite.setTint(16739179).setTintMode(import_phaser.default.TintModes.FILL);
              this.time.delayedCall(180, () => {
                if (sv.sprite && sv.sprite.active) {
                  sv.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
                }
              });
              this.tweens.add({
                targets: sv.container,
                y: sv.container.y + 10,
                duration: 75,
                yoyo: true,
                ease: "Quad.easeOut"
              });
            }
          }
        }
      });
    }
    animateSwarmStepByStep(swarmId, lane, from, to, kind, isRush) {
      const sv = this.swarmPool.get(swarmId);
      if (!sv || !sv.container.active || to <= from) return;
      this.animatingSwarms.add(swarmId);
      this.tweens.killTweensOf(sv.container);
      const steps = to - from;
      const stepMs = isRush ? 135 : 175;
      const laneX = lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
      const sporeCol = isRush ? 16096779 : kind === "plevaka" ? 8702998 : kind === "begemot" ? 16347926 : 12616956;
      const doStep = (stepIdx) => {
        if (!sv.container.active || !this.swarmPool.has(swarmId)) {
          this.animatingSwarms.delete(swarmId);
          return;
        }
        if (stepIdx >= steps) {
          this.animatingSwarms.delete(swarmId);
          this.syncFromState();
          return;
        }
        const cell = from + stepIdx + 1;
        const sameAsBase = this.engine.state.basePos === cell;
        const targetY = this.getCellY(cell) + (sameAsBase ? 42 : 4);
        const wiggleDir = stepIdx % 2 === 0 ? 1 : -1;
        this.tweens.add({
          targets: sv.container,
          x: laneX,
          y: targetY,
          duration: stepMs,
          ease: "Quad.easeInOut",
          onStart: () => {
            if (!sv.sprite.active) return;
            this.tweens.add({
              targets: sv.sprite,
              scaleX: sv.sprite.scaleX * 0.86,
              scaleY: sv.sprite.scaleY * 1.18,
              angle: wiggleDir * 8,
              duration: stepMs * 0.5,
              yoyo: true,
              ease: "Sine.easeOut",
              onComplete: () => {
                if (sv.sprite.active) sv.sprite.setAngle(0);
              }
            });
          },
          onComplete: () => {
            if (!sv.container.active) return;
            this.emitParticles("spore", sv.container.x, sv.container.y + 12, isRush ? 5 : 3, {
              color: sporeCol,
              speedMin: 14,
              speedMax: 48,
              sizeMin: 3,
              sizeMax: 6,
              lifeMin: 0.16,
              lifeMax: 0.34
            });
            doStep(stepIdx + 1);
          }
        });
      };
      doStep(0);
    }
    spawnMeleeLunge(lane, pos, kind) {
      const lx = lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
      const baseY = this.getCellY(Math.max(0, pos));
      const startY = baseY + 54;
      const impactY = baseY + 12;
      const isBrute = kind === "begemot";
      const texKey = isBrute ? "swarm_brute" : "swarm";
      const baseScale = isBrute ? 0.34 : 0.19;
      const phantom = this.add.image(lx, startY, texKey).setScale(baseScale).setDepth(17.2);
      if (lane === 0) phantom.setFlipX(true);
      this.tweens.add({
        targets: phantom,
        y: startY + 14,
        scaleX: baseScale * 1.2,
        scaleY: baseScale * 0.8,
        duration: 85,
        ease: "Quad.easeOut",
        onComplete: () => {
          if (!phantom.active) return;
          this.tweens.add({
            targets: phantom,
            y: impactY,
            scaleX: baseScale * 0.85,
            scaleY: baseScale * 1.32,
            duration: 115,
            ease: "Cubic.easeIn",
            onComplete: () => {
              if (!phantom.active) return;
              phantom.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
              this.tweens.add({
                targets: phantom,
                scaleX: baseScale * 1.5,
                scaleY: baseScale * 1.5,
                alpha: 0,
                duration: 140,
                onComplete: () => phantom.destroy()
              });
            }
          });
        }
      });
    }
    handleVisualEvent = (ev) => {
      switch (ev.type) {
        case "dice": {
          this.audio.play("sfx_dice", 0.65);
          this.showLandedBoardDie(ev.roll, ev.bonusPart, ev.totalParts);
          break;
        }
        case "baseMove": {
          const delayMs = this.pendingBaseMoveDelay;
          this.pendingBaseMoveDelay = 0;
          const fromY = this.getCellY(Math.max(0, ev.from));
          const toY = this.getCellY(Math.max(0, ev.to));
          const col = ev.rollback ? 15680580 : ev.boost ? 16347926 : ev.to < ev.from ? 16498468 : 3718648;
          this.animateBaseMove(ev.from, ev.to, {
            boost: ev.boost,
            rollback: ev.rollback,
            delay: delayMs
          });
          const triggerTrailAndLabel = () => {
            this.audio.play("sfx_move", ev.boost ? 0.72 : 0.6);
            this.drawTrailBeam(-LANE_OFFSET_X, fromY, -LANE_OFFSET_X, toY, col, ev.boost ? 12 : 7);
            this.drawTrailBeam(LANE_OFFSET_X, fromY, LANE_OFFSET_X, toY, col, ev.boost ? 12 : 7);
            if (this.logistSprite && !ev.rollback) {
              this.tweens.add({
                targets: this.logistSprite,
                scaleY: 0.5,
                duration: 110,
                yoyo: true,
                ease: "Quad.easeOut"
              });
            }
            if (ev.boost) {
              this.cameras.main.shake(170, 6e-3);
              this.spawnShockwave(0, fromY + 42, 16347926, 92);
              this.spawnElectricArc(-122, fromY - 20, -122, toY + 20, 16707722, 3);
              this.spawnElectricArc(122, fromY - 20, 122, toY + 20, 16707722, 3);
            }
            const diff = ev.to - ev.from;
            if (diff === 2) {
              this.spawnFloatingText(0, toY - 78, "\u{1F525} \u0424\u041E\u0420\u0421\u0410\u0416 +2 \u041A\u041B\u0415\u0422\u041A\u0418!", "#fed7aa", "#9a3412ee");
            } else if (diff === 1) {
              this.spawnFloatingText(0, toY - 78, "\u25B6 \u0411\u0410\u0417\u0410 +1 \u041A\u041B\u0415\u0422\u041A\u0410", "#bae6fd", "#0c4a6eee");
            } else if (diff < 0 && !ev.rollback) {
              this.spawnFloatingText(0, toY - 78, "\u{1F527} \u0421\u041F\u0423\u0421\u041A -1 (+2 \u0414\u0415\u0422.)", "#fde68a", "#78350fee");
            }
          };
          if (delayMs > 0) {
            this.time.delayedCall(delayMs, triggerTrailAndLabel);
          } else {
            triggerTrailAndLabel();
          }
          break;
        }
        case "partGain": {
          this.audio.play("sfx_part", 0.58);
          const py = this.getCellY(this.engine.state.basePos);
          if (ev.source === "dismantle") {
            this.cameras.main.shake(110, 4e-3);
            if (this.baseCrawlerSprite) {
              this.tweens.add({
                targets: this.baseCrawlerSprite,
                x: 5,
                duration: 45,
                yoyo: true,
                repeat: 3,
                onComplete: () => {
                  if (this.baseCrawlerSprite) this.baseCrawlerSprite.x = 0;
                }
              });
            }
            this.spawnShockwave(0, py, 16096779, 64);
            this.emitParticles("spark", -92, py, 14, {
              color: 16707722,
              speedMin: 60,
              speedMax: 165,
              angleMin: Math.PI * 0.65,
              angleMax: Math.PI * 1.35
            });
            this.emitParticles("spark", 92, py, 14, {
              color: 16707722,
              speedMin: 60,
              speedMax: 165,
              angleMin: -Math.PI * 0.35,
              angleMax: Math.PI * 0.35
            });
            this.spawnFlyingPartTokens(0, py, ev.amount, "dismantle");
            this.spawnFloatingText(0, py - 94, `\u{1F527} \u0420\u0410\u0417\u0411\u041E\u0420\u041A\u0410: +${ev.amount} \u0414\u0415\u0422.`, "#fef08a", "#78350fee");
          } else {
            this.spawnFlyingPartTokens(-110, py - 18, ev.amount, "dice");
            this.spawnFloatingText(0, py - 94, `\u2699 +${ev.amount} \u0414\u0415\u0422.`, "#fef08a", "#713f12ee");
            this.emitParticles("spark", -110, py - 18, 12, {
              color: 16498468,
              speedMin: 45,
              speedMax: 120,
              sizeMin: 3,
              sizeMax: 6,
              lifeMin: 0.28,
              lifeMax: 0.55
            });
          }
          break;
        }
        case "powerUp": {
          this.audio.play("sfx_power", 0.65);
          this.basePowerSurgeTimer = 0.65;
          const py = this.getCellY(this.engine.state.basePos);
          if (this.logistSprite) {
            this.tweens.add({
              targets: this.logistSprite,
              scaleX: 0.52,
              scaleY: 0.52,
              duration: 140,
              yoyo: true,
              ease: "Back.easeOut"
            });
          }
          this.spawnShockwave(0, py - 4, 2282478, 88);
          this.spawnShockwave(0, py - 4, 16707722, 54);
          this.spawnElectricArc(-96, py - 8, 0, py - 4, 3718648, 2.8);
          this.spawnElectricArc(96, py - 8, 0, py - 4, 3718648, 2.8);
          this.emitParticles("spark", 0, py - 4, 20, {
            color: 6809849,
            speedMin: 55,
            speedMax: 155,
            sizeMin: 3,
            sizeMax: 6,
            lifeMin: 0.3,
            lifeMax: 0.6
          });
          this.emitParticles("spark", -76, py - 8, 10, {
            color: 16707722,
            speedMin: 40,
            speedMax: 110,
            lifeMin: 0.22,
            lifeMax: 0.42
          });
          this.emitParticles("smoke", -92, py + 48, 6, {
            color: 14742270,
            speedMin: 20,
            speedMax: 60,
            sizeMin: 7,
            sizeMax: 14,
            grow: 20,
            lifeMin: 0.45,
            lifeMax: 0.85,
            alpha: 0.45
          });
          this.emitParticles("smoke", 92, py + 48, 6, {
            color: 14742270,
            speedMin: 20,
            speedMax: 60,
            sizeMin: 7,
            sizeMax: 14,
            grow: 20,
            lifeMin: 0.45,
            lifeMax: 0.85,
            alpha: 0.45
          });
          this.spawnFloatingText(0, py - 84, `\u{1F50B} \u041C\u041E\u0429\u041D\u041E\u0421\u0422\u042C ${ev.power}/6`, "#bae6fd", "#075985ee");
          break;
        }
        case "chasmInvest": {
          const ch = this.engine.state.chasms.find((c) => c.cell === ev.cell);
          const chasmId = ch ? ch.id : ev.cell;
          const cy = this.getCellY(ev.cell);
          const startSeg = Math.max(0, ev.invested - ev.amount);
          const vis = this.getOrCreateChasmVisual(chasmId, startSeg);
          vis.displayInvested = Math.min(vis.displayInvested, startSeg);
          const baseDeckY = this.baseContainer ? this.baseContainer.y - 34 : this.getCellY(ev.cell - 1) - 34;
          const segH = 84 / Math.max(1, ev.cost);
          const staggerSec = 0.11;
          const beamDurSec = 0.3;
          this.spawnFlyingPartTokens(0, baseDeckY + 12, ev.amount, "chasm", 0, cy);
          for (let k = 0; k < ev.amount; k++) {
            const segIdx = startSeg + k;
            const targetY = cy + 42 - (segIdx + 0.5) * segH;
            const isFinal = ev.cleared && k === ev.amount - 1;
            this.chasmBuildBeams.push({
              chasmId,
              cell: ev.cell,
              segmentIndex: segIdx,
              totalSegments: ev.cost,
              startX: (k % 2 === 0 ? -1 : 1) * 32,
              startY: baseDeckY,
              targetX: 0,
              targetY,
              elapsed: 0,
              delay: k * staggerSec,
              duration: beamDurSec,
              landed: false,
              isFinal
            });
          }
          this.audio.play("sfx_part", 0.58);
          this.emitParticles("spark", 0, baseDeckY, 10, {
            color: 16498468,
            speedMin: 35,
            speedMax: 100,
            angleMin: -Math.PI * 0.85,
            angleMax: -Math.PI * 0.15,
            lifeMin: 0.18,
            lifeMax: 0.36
          });
          if (ev.cleared) {
            const totalBuildMs = Math.round(((ev.amount - 1) * staggerSec + beamDurSec + 0.14) * 1e3);
            this.pendingBaseMoveDelay = totalBuildMs;
          } else {
            this.spawnFloatingText(0, cy - 48, `\u{1F9F1} \u041C\u041E\u0421\u0422: ${ev.invested}/${ev.cost} \u0414.`, "#fed7aa", "#7c2d12f2");
          }
          break;
        }
        case "rocketFuel": {
          this.audio.play("sfx_power", 0.78);
          const sy = this.getCellY(20);
          this.spawnFuelCellSurge(Math.max(0, ev.fuel - 1));
          this.emitParticles("smoke", -58, sy + 10, 6, {
            color: 14870768,
            speedMin: 20,
            speedMax: 60,
            sizeMin: 8,
            sizeMax: 16,
            grow: 22,
            alpha: 0.48
          });
          this.emitParticles("smoke", 58, sy + 10, 6, {
            color: 14870768,
            speedMin: 20,
            speedMax: 60,
            sizeMin: 8,
            sizeMax: 16,
            grow: 22,
            alpha: 0.48
          });
          this.spawnFloatingText(0, sy - 46, `\u{1F680} \u0417\u0410\u041F\u0420\u0410\u0412\u041A\u0410: ${ev.fuel}/${ROCKET_FUEL_TARGET}!`, "#bbf7d0", "#065f46f2");
          break;
        }
        case "turretBuilt": {
          this.audio.play("sfx_turret", 0.62);
          this.pendingTurretAnimIdx = Math.max(0, ev.turrets - 1);
          const socketXs = [-42, 0, 42];
          const sx = socketXs[this.pendingTurretAnimIdx] ?? 0;
          const py = this.getCellY(this.engine.state.basePos) + 34;
          if (this.defenderSprite) {
            this.tweens.add({
              targets: this.defenderSprite,
              scaleX: 0.52,
              scaleY: 0.52,
              duration: 130,
              yoyo: true,
              ease: "Back.easeOut"
            });
          }
          this.spawnShockwave(sx, py, 2278750, 58);
          this.spawnShockwave(sx, py, 16707722, 32);
          this.emitParticles("spark", sx, py, 18, { color: 4906624, speedMin: 45, speedMax: 140 });
          this.spawnFloatingText(0, py - 92, `\u{1F6E1} +1 \u0422\u0423\u0420\u0415\u041B\u042C (${ev.turrets}/${MAX_TURRETS})`, "#bbf7d0", "#14532dee");
          break;
        }
        case "minePlaced": {
          this.audio.play("sfx_click", 0.65);
          const mx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const my = this.getCellY(ev.pos);
          this.spawnMineDropOrRelocate(ev.mineId, ev.lane, ev.pos, !!ev.relocated, ev.fromLane, ev.fromPos);
          this.spawnFloatingText(
            mx,
            my - 36,
            ev.relocated ? "\u{1F527} \u041C\u0418\u041D\u0410 \u041F\u0415\u0420\u0415\u0421\u0422\u0410\u0412\u041B\u0415\u041D\u0410" : "\u{1F4A3} \u041C\u0418\u041D\u0410 \u0423\u0421\u0422\u0410\u041D\u041E\u0412\u041B\u0415\u041D\u0410",
            "#fde68a",
            "#78350fee"
          );
          break;
        }
        case "mineExplode": {
          this.audio.play("sfx_explosion", 0.78);
          const mx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const my = this.getCellY(ev.pos);
          this.cameras.main.shake(190, 9e-3);
          this.spawnDecal("scorch", mx, my, 32);
          this.spawnShockwave(mx, my, 16707722, 46);
          this.spawnShockwave(mx, my, 16347926, 86);
          this.emitParticles("ember", mx, my, 20, {
            color: 16347926,
            speedMin: 45,
            speedMax: 175,
            sizeMin: 5,
            sizeMax: 11,
            lifeMin: 0.25,
            lifeMax: 0.55
          });
          this.emitParticles("spark", mx, my, 18, {
            color: 16707722,
            speedMin: 80,
            speedMax: 220,
            sizeMin: 3,
            sizeMax: 6,
            lifeMin: 0.2,
            lifeMax: 0.48
          });
          this.emitParticles("smoke", mx, my, 10, {
            color: 3359061,
            speedMin: 15,
            speedMax: 65,
            sizeMin: 12,
            sizeMax: 22,
            grow: 26,
            lifeMin: 0.5,
            lifeMax: 0.95,
            alpha: 0.58
          });
          this.spawnFloatingText(mx, my - 40, "\u{1F4A5} \u0412\u0417\u0420\u042B\u0412 \u041C\u0418\u041D\u042B (\u22121 HP)!", "#fef08a", "#9a3412f2");
          break;
        }
        case "defenderShot": {
          this.audio.play("sfx_turret", 0.78);
          const bx = 76;
          const by = this.getCellY(this.engine.state.basePos) + 12;
          const tx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const ty = this.getCellY(ev.pos);
          this.spawnDefenderBullet(bx, by, tx, ty, ev.swarmId, ev.kind, ev.killed);
          this.spawnFloatingText(
            tx,
            ty - 36,
            ev.killed ? `\u{1F3AF} ${SWARM_UNITS[ev.kind].name} \u0423\u041D\u0418\u0427\u0422\u041E\u0416\u0415\u041D!` : "\u{1F3AF} \u0412\u042B\u0421\u0422\u0420\u0415\u041B (\u22121 HP)",
            "#bae6fd",
            "#0c4a6ef2"
          );
          break;
        }
        case "biomassGain": {
          this.audio.play("sfx_swarm", 0.48);
          const sy = this.getCellY(getSpawnPointCell(this.engine.state.basePos));
          if (this.nestLeft && this.nestRight) {
            this.tweens.add({
              targets: [this.nestLeft, this.nestRight],
              scale: 0.44,
              duration: 170,
              yoyo: true,
              ease: "Back.easeOut"
            });
          }
          this.spawnShockwave(-LANE_OFFSET_X, sy, 11032055, 52);
          this.spawnShockwave(LANE_OFFSET_X, sy, 11032055, 52);
          this.spawnBiomassOrbs(sy, ev.amount);
          this.emitParticles("spore", -LANE_OFFSET_X, sy, 10, {
            color: 12616956,
            speedMin: 25,
            speedMax: 80,
            sizeMin: 4,
            sizeMax: 8,
            lifeMin: 0.4,
            lifeMax: 0.8
          });
          this.emitParticles("spore", LANE_OFFSET_X, sy, 10, {
            color: 12616956,
            speedMin: 25,
            speedMax: 80,
            sizeMin: 4,
            sizeMax: 8,
            lifeMin: 0.4,
            lifeMax: 0.8
          });
          this.spawnFloatingText(0, sy - 46, `\u{1F9EC} +${ev.amount} \u0411\u0418\u041E\u041C\u0410\u0421\u0421\u042B (${ev.total}/9)`, "#e9d5ff", "#581c87ee");
          break;
        }
        case "swarmSpawn": {
          this.audio.play("sfx_swarm", 0.6);
          const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const sy = this.getCellY(ev.pos);
          const nest = ev.lane === 0 ? this.nestLeft : this.nestRight;
          if (nest) {
            this.tweens.add({
              targets: nest,
              scale: 0.46,
              duration: 160,
              yoyo: true,
              ease: "Back.easeOut"
            });
          }
          const portalCol = ev.kind === "plevaka" ? 8702998 : ev.kind === "begemot" ? 16347926 : 11032055;
          this.spawnShockwave(lx, sy, portalCol, 64);
          this.time.delayedCall(90, () => {
            this.spawnShockwave(lx, sy, 15772668, 40);
          });
          this.emitParticles("spore", lx, sy, 18, {
            color: portalCol,
            speedMin: 40,
            speedMax: 135,
            sizeMin: 4,
            sizeMax: 8.5
          });
          this.emitParticles("smoke", lx, sy + 8, 7, {
            color: 4144966,
            speedMin: 18,
            speedMax: 58,
            sizeMin: 6,
            sizeMax: 12,
            grow: 14,
            alpha: 0.48
          });
          this.spawnFloatingText(lx, sy - 40, `\u{1F95A} +${SWARM_UNITS[ev.kind].name.toUpperCase()}`, "#f3e8ff", "#581c87ee");
          break;
        }
        case "swarmMove": {
          this.audio.play("sfx_swarm", 0.4);
          const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const fromY = this.getCellY(ev.from);
          const toY = this.getCellY(ev.to);
          const col = ev.isRush ? 16096779 : ev.kind === "plevaka" ? 8702998 : 15680580;
          this.drawTrailBeam(lx, fromY, lx, toY, col, ev.isRush ? 8 : 5);
          this.animateSwarmStepByStep(ev.swarmId, ev.lane, ev.from, ev.to, ev.kind, !!ev.isRush);
          break;
        }
        case "swarmRush": {
          this.audio.play("sfx_alarm", 0.68);
          this.swarmRushLinesTimer = 0.72;
          const py = this.getCellY(Math.max(0, this.engine.state.basePos - 2));
          this.cameras.main.shake(180, 75e-4);
          this.spawnShockwave(0, py, 15680580, 150);
          this.spawnShockwave(0, py, 11032055, 105);
          for (const sv of this.swarmPool.values()) {
            if (!sv.container.active) continue;
            this.spawnShockwave(sv.container.x, sv.container.y, 14239471, 42);
            this.emitParticles("ember", sv.container.x, sv.container.y, 8, {
              color: 16007006,
              speedMin: 45,
              speedMax: 130
            });
          }
          this.emitParticles("ember", 0, py, 24, { color: 16096779, speedMin: 60, speedMax: 185 });
          this.spawnFloatingText(0, py - 48, "\u26A1 \u0420\u042B\u0412\u041E\u041A \u0420\u041E\u042F (+1 \u0428\u0410\u0413 \u0412\u0421\u0415\u041C)!", "#fef08a", "#991b1bf2");
          break;
        }
        case "acidShot": {
          this.audio.play("sfx_swarm", 0.65);
          const sx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const sy = this.getCellY(ev.fromPos);
          const ty = this.getCellY(Math.max(0, ev.toPos)) + 16;
          for (const sw of this.engine.state.swarms) {
            if (sw.kind === "plevaka" && sw.lane === ev.lane && sw.pos === ev.fromPos) {
              const sv = this.swarmPool.get(sw.id);
              if (sv) {
                this.tweens.add({
                  targets: sv.sprite,
                  scaleX: 0.37,
                  scaleY: 0.37,
                  y: -16,
                  duration: 115,
                  yoyo: true,
                  ease: "Quad.easeOut"
                });
              }
            }
          }
          this.spawnAcidProjectile(sx, sy - 10, sx * 0.45, ty);
          break;
        }
        case "meleeAttack": {
          this.audio.play("sfx_swarm", 0.74);
          const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const py = this.getCellY(Math.max(0, ev.pos)) + 20;
          const isBrute = ev.kind === "begemot";
          this.spawnMeleeLunge(ev.lane, ev.pos, ev.kind);
          if (isBrute) {
            this.cameras.main.shake(190, 95e-4);
            this.spawnShockwave(lx, py, 16347926, 80);
          } else {
            this.spawnShockwave(lx, py, 15680580, 52);
          }
          const slash = this.add.graphics().setDepth(17.5);
          slash.lineStyle(isBrute ? 5.5 : 3.8, isBrute ? 16347926 : 16557477, 0.95);
          slash.lineBetween(lx - 24, py + 18, lx + 24, py - 18);
          slash.lineBetween(lx - 14, py + 22, lx + 28, py - 8);
          this.tweens.add({
            targets: slash,
            alpha: 0,
            duration: 300,
            onComplete: () => slash.destroy()
          });
          this.emitParticles("spore", lx, py, isBrute ? 20 : 14, {
            color: isBrute ? 16347926 : 15680580,
            speedMin: 45,
            speedMax: 155,
            sizeMin: 4,
            sizeMax: 8.5
          });
          break;
        }
        case "turretBlock": {
          this.audio.play("sfx_turret", 0.8);
          this.baseShieldFlashTimer = 0.55;
          const py = this.getCellY(Math.max(0, ev.pos)) + 34;
          this.drawLaserTracer(0, py, 0, py + 48, 4906624);
          this.spawnShockwave(0, py, 2278750, 78);
          this.emitParticles("spark", 0, py, 20, { color: 4906624, speedMin: 50, speedMax: 165 });
          this.emitParticles("smoke", 0, py, 7, {
            color: 9741240,
            speedMin: 20,
            speedMax: 65,
            sizeMin: 8,
            sizeMax: 15,
            grow: 18,
            alpha: 0.48
          });
          this.spawnFloatingText(0, py - 102, `\u{1F6E1} \u0422\u0423\u0420\u0415\u041B\u042C \u041F\u041E\u0413\u041B\u041E\u0422\u0418\u041B\u0410 \u0423\u0420\u041E\u041D (${ev.turretsLeft}/${MAX_TURRETS})`, "#bbf7d0", "#14532df2");
          break;
        }
        case "powerHit": {
          this.audio.play("sfx_alarm", 0.72);
          this.basePowerHitTimer = 0.65;
          const py = this.getCellY(Math.max(0, ev.pos));
          this.flashBaseDamage();
          this.cameras.main.shake(175, 8e-3);
          this.spawnShockwave(0, py, 16347926, 76);
          this.spawnElectricArc(-72, py - 18, 68, py + 12, 3718648, 2.6);
          this.spawnElectricArc(58, py - 24, -44, py + 24, 16347926, 2.6);
          this.emitParticles("spark", 0, py, 22, { color: 16347926, speedMin: 60, speedMax: 190 });
          this.emitParticles("smoke", 0, py, 8, {
            color: 1976635,
            speedMin: 20,
            speedMax: 65,
            sizeMin: 10,
            sizeMax: 18,
            grow: 20,
            alpha: 0.52
          });
          this.spawnFloatingText(0, py - 86, `\u{1F4A5} \u041C\u041E\u0429\u041D\u041E\u0421\u0422\u042C \u22121 (${ev.powerLeft}/6)`, "#fed7aa", "#9a3412f2");
          break;
        }
        case "baseRollback": {
          this.audio.play("sfx_alarm", 0.9);
          const py = this.getCellY(Math.max(0, ev.to));
          this.flashBaseDamage();
          this.animateBaseMove(ev.from, ev.to, { rollback: true });
          this.cameras.main.shake(270, 0.013);
          this.spawnShockwave(0, py, 15680580, 96);
          this.spawnElectricArc(-90, py - 14, 90, py + 16, 15680580, 3);
          this.emitParticles("ember", 0, py, 24, { color: 15680580, speedMin: 60, speedMax: 200 });
          this.emitParticles("smoke", 0, py + 10, 12, {
            color: 1976635,
            speedMin: 25,
            speedMax: 80,
            sizeMin: 12,
            sizeMax: 22,
            grow: 24,
            alpha: 0.55
          });
          this.spawnFloatingText(0, py - 90, `\u{1F480} \u041E\u0422\u041A\u0410\u0422 \u0411\u0410\u0417\u042B: \u041A\u041B. ${ev.from} \u2192 ${ev.to}!`, "#fecaca", "#7f1d1df2");
          break;
        }
        case "launch":
          this.audio.play("sfx_launch", 0.85);
          this.manualFocusCell = 20;
          this.updateCameraFraming(false);
          this.cameras.main.shake(500, 0.01);
          this.launchActive = true;
          this.launchProgress = 0;
          break;
        case "swarmVictory": {
          this.audio.play("sfx_explosion", 0.9);
          const by = this.getCellY(Math.max(0, this.engine.state.basePos));
          this.manualFocusCell = Math.max(0, this.engine.state.basePos);
          this.updateCameraFraming(false);
          this.flashBaseDamage();
          this.cameras.main.shake(500, 0.02);
          this.spawnShockwave(0, by, 15680580, 145);
          this.spawnShockwave(0, by, 16347926, 95);
          this.emitParticles("ember", 0, by, 40, { color: 15680580, speedMin: 70, speedMax: 240, sizeMin: 5, sizeMax: 12 });
          this.emitParticles("smoke", 0, by, 18, {
            color: 1976635,
            speedMin: 30,
            speedMax: 95,
            sizeMin: 14,
            sizeMax: 26,
            grow: 28,
            alpha: 0.62
          });
          break;
        }
      }
    };
    spawnFloatingText(x, y, text, color = "#ffffff", bgColor = "#0f172aee") {
      const txt = this.add.text(x, y, text, {
        fontFamily: "SteelDisplay, DejaVu Sans, sans-serif",
        fontSize: "12.5px",
        color,
        backgroundColor: bgColor,
        padding: { x: 7, y: 3 }
      }).setOrigin(0.5).setDepth(21).setScale(0.75);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        scale: 1.04,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: txt,
            y: y - 58,
            alpha: 0,
            duration: 740,
            delay: 260,
            ease: "Cubic.easeIn",
            onComplete: () => txt.destroy()
          });
        }
      });
    }
    spawnShockwave(x, y, color, maxRadius) {
      const ring = this.add.circle(x, y, 10, color, 0).setStrokeStyle(3, color, 0.95).setDepth(16);
      this.tweens.add({
        targets: ring,
        radius: maxRadius,
        alpha: 0,
        duration: 340,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    drawTrailBeam(x1, y1, x2, y2, color, width) {
      const beam = this.add.graphics().setDepth(14);
      beam.lineStyle(width + 4, color, 0.26);
      beam.lineBetween(x1, y1, x2, y2);
      beam.lineStyle(width, color, 0.88);
      beam.lineBetween(x1, y1, x2, y2);
      this.tweens.add({
        targets: beam,
        alpha: 0,
        duration: 420,
        ease: "Cubic.easeOut",
        onComplete: () => beam.destroy()
      });
    }
    drawLaserTracer(x1, y1, x2, y2, color = 2278750) {
      const tracer = this.add.graphics().setDepth(16);
      tracer.lineStyle(9, color, 0.32);
      tracer.lineBetween(x1, y1, x2, y2);
      tracer.lineStyle(3.5, color, 1);
      tracer.lineBetween(x1, y1, x2, y2);
      tracer.lineStyle(1.5, 16777215, 1);
      tracer.lineBetween(x1, y1, x2, y2);
      this.tweens.add({
        targets: tracer,
        alpha: 0,
        duration: 300,
        onComplete: () => tracer.destroy()
      });
    }
    updateParticlesAndVfx(dt) {
      this.decalGfx.clear();
      for (let i = this.treadMarks.length - 1; i >= 0; i--) {
        const tm = this.treadMarks[i];
        tm.life -= dt;
        if (tm.life <= 0) {
          this.treadMarks.splice(i, 1);
          continue;
        }
        const ratio = Math.min(1, tm.life / (tm.maxLife * 0.55));
        for (const side of [-120, 120]) {
          this.decalGfx.fillStyle(593172, 0.52 * ratio);
          this.decalGfx.fillRect(side - 15, tm.y - 3, 30, 6);
          this.decalGfx.fillStyle(tm.color, 0.28 * ratio);
          this.decalGfx.fillRect(side - 13, tm.y - 1.5, 26, 3);
        }
        const chevDir = tm.dir;
        this.decalGfx.lineStyle(2.2, tm.color, 0.34 * ratio);
        this.decalGfx.beginPath();
        this.decalGfx.moveTo(-18, tm.y - chevDir * 5);
        this.decalGfx.lineTo(0, tm.y + chevDir * 5);
        this.decalGfx.lineTo(18, tm.y - chevDir * 5);
        this.decalGfx.strokePath();
      }
      for (let i = this.cellStepFlashes.length - 1; i >= 0; i--) {
        const fl = this.cellStepFlashes[i];
        fl.life -= dt;
        if (fl.life <= 0) {
          this.cellStepFlashes.splice(i, 1);
          continue;
        }
        const ratio = fl.life / fl.maxLife;
        const cy = this.getCellY(Math.max(0, fl.cell));
        this.decalGfx.fillStyle(fl.color, 0.14 * ratio);
        this.decalGfx.fillRoundedRect(-144, cy - 45, 288, 90, 6);
        this.decalGfx.lineStyle(2.6, fl.color, 0.72 * ratio);
        this.decalGfx.strokeRoundedRect(-144, cy - 45, 288, 90, 6);
        const br = 16;
        this.decalGfx.lineStyle(3.5, 16777215, 0.55 * ratio);
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            const cx = sx * 144;
            const by = cy + sy * 45;
            this.decalGfx.lineBetween(cx, by, cx - sx * br, by);
            this.decalGfx.lineBetween(cx, by, cx, by - sy * br);
          }
        }
      }
      for (let i = this.decals.length - 1; i >= 0; i--) {
        const d = this.decals[i];
        d.life -= dt;
        if (d.life <= 0) {
          this.decals.splice(i, 1);
          continue;
        }
        const ratio = Math.min(1, d.life / 1.5);
        if (d.kind === "scorch") {
          this.decalGfx.fillStyle(592656, 0.52 * ratio);
          this.decalGfx.fillCircle(d.x, d.y, d.radius);
          this.decalGfx.fillStyle(8138002, 0.22 * ratio);
          this.decalGfx.fillCircle(d.x, d.y, d.radius * 0.65);
        } else {
          this.decalGfx.fillStyle(5078031, 0.45 * ratio);
          this.decalGfx.fillEllipse(d.x, d.y, d.radius * 1.9, d.radius * 1.3);
          this.decalGfx.fillStyle(10741301, 0.35 * ratio);
          this.decalGfx.fillCircle(d.x + 5, d.y - 3, d.radius * 0.4);
        }
      }
      if (this.chasmBeamGfx) {
        this.chasmBeamGfx.clear();
        for (let i = this.chasmBuildBeams.length - 1; i >= 0; i--) {
          const b = this.chasmBuildBeams[i];
          if (b.delay > 0) {
            b.delay -= dt;
            continue;
          }
          b.elapsed += dt;
          const t = Math.min(1, b.elapsed / b.duration);
          const ease = 1 - Math.pow(1 - t, 3);
          const arcLift = Math.sin(t * Math.PI) * 28;
          const bx = import_phaser.default.Math.Linear(b.startX, b.targetX, ease);
          const by = import_phaser.default.Math.Linear(b.startY, b.targetY, ease) - arcLift;
          const scale = 0.72 + 0.34 * Math.sin(t * Math.PI) + 0.28 * ease;
          const beamW = 266 * Math.min(1.06, scale);
          const beamH = 82 / Math.max(1, b.totalSegments) * 0.92;
          this.chasmBeamGfx.fillStyle(132631, 0.45 * (1 - 0.3 * Math.sin(t * Math.PI)));
          this.chasmBeamGfx.fillRoundedRect(bx - beamW * 0.5 + 4, by + arcLift * 0.55 - beamH * 0.5 + 8, beamW, beamH, 3);
          this.chasmBeamGfx.fillStyle(3359061, 0.96);
          this.chasmBeamGfx.fillRoundedRect(bx - beamW * 0.5, by - beamH * 0.5, beamW, beamH, 3);
          this.chasmBeamGfx.fillStyle(16096779, 0.9);
          this.chasmBeamGfx.fillRect(bx - beamW * 0.5 + 4, by - beamH * 0.5 + 2, beamW - 8, 4);
          this.chasmBeamGfx.fillRect(bx - beamW * 0.5 + 4, by + beamH * 0.5 - 6, beamW - 8, 4);
          this.chasmBeamGfx.lineStyle(2.2, 16707722, 0.95);
          this.chasmBeamGfx.strokeRoundedRect(bx - beamW * 0.5, by - beamH * 0.5, beamW, beamH, 3);
          for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
            this.chasmBeamGfx.fillStyle(9741240, 0.95);
            this.chasmBeamGfx.fillRect(bx + lx - 24, by - beamH * 0.5, 6, beamH);
            this.chasmBeamGfx.fillRect(bx + lx + 18, by - beamH * 0.5, 6, beamH);
          }
          if (t >= 1 && !b.landed) {
            b.landed = true;
            this.onChasmBeamLanded(b);
            this.chasmBuildBeams.splice(i, 1);
          }
        }
      }
      this.vfxGfx.clear();
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        const t = p.life / p.maxLife;
        const dragPow = Math.pow(p.drag, dt * 60);
        p.vx *= dragPow;
        p.vy *= dragPow;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.size = Math.max(0.5, p.size + p.grow * dt);
        const a = p.alpha * t;
        if (p.kind === "spark") {
          const tailX = p.x - p.vx * 0.045;
          const tailY = p.y - p.vy * 0.045;
          this.vfxGfx.lineStyle(p.size * 0.65, p.color, a);
          this.vfxGfx.lineBetween(p.x, p.y, tailX, tailY);
          this.vfxGfx.fillStyle(16777215, a * 0.85);
          this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.35);
        } else if (p.kind === "ember") {
          this.vfxGfx.fillStyle(p.color, a * 0.45);
          this.vfxGfx.fillCircle(p.x, p.y, p.size * 1.45);
          this.vfxGfx.fillStyle(16707722, a);
          this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.65);
        } else if (p.kind === "spore") {
          this.vfxGfx.fillStyle(p.color, a * 0.38);
          this.vfxGfx.fillCircle(p.x, p.y, p.size * 1.35);
          this.vfxGfx.fillStyle(p.color, a);
          this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.6);
        } else {
          this.vfxGfx.fillStyle(p.color, a);
          this.vfxGfx.fillCircle(p.x, p.y, p.size);
        }
      }
      for (let i = this.arcs.length - 1; i >= 0; i--) {
        const arc = this.arcs[i];
        arc.life -= dt;
        if (arc.life <= 0) {
          this.arcs.splice(i, 1);
          continue;
        }
        const a = arc.life / arc.maxLife;
        this.vfxGfx.lineStyle(arc.width + 3, arc.color, a * 0.35);
        this.vfxGfx.beginPath();
        this.vfxGfx.moveTo(arc.points[0].x, arc.points[0].y);
        for (let k = 1; k < arc.points.length; k++) {
          this.vfxGfx.lineTo(arc.points[k].x, arc.points[k].y);
        }
        this.vfxGfx.strokePath();
        this.vfxGfx.lineStyle(arc.width * 0.7, 16777215, a * 0.95);
        this.vfxGfx.beginPath();
        this.vfxGfx.moveTo(arc.points[0].x, arc.points[0].y);
        for (let k = 1; k < arc.points.length; k++) {
          this.vfxGfx.lineTo(arc.points[k].x, arc.points[k].y);
        }
        this.vfxGfx.strokePath();
      }
      if (this.swarmRushLinesTimer > 0) {
        const ratio = this.swarmRushLinesTimer / 0.72;
        const centerY = this.baseContainer ? this.baseContainer.y + 120 : this.getCellY(2);
        const waveY = centerY + (ratio - 0.5) * 420;
        this.vfxGfx.fillStyle(11032055, 0.14 * ratio);
        this.vfxGfx.fillRect(-156, waveY - 38, 312, 76);
        this.vfxGfx.lineStyle(3, 16007006, 0.75 * ratio);
        this.vfxGfx.lineBetween(-156, waveY - 38, 156, waveY - 38);
        for (let s = 0; s < 14; s++) {
          const sx = -140 + s * 53 % 280;
          const sy = centerY - 260 + (s * 97 + this.elapsedTime * 780) % 520;
          const len = 36 + s % 4 * 16;
          const lineCol = s % 2 === 0 ? 16007006 : 12616956;
          this.vfxGfx.lineStyle(2.4, lineCol, 0.68 * ratio);
          this.vfxGfx.lineBetween(sx, sy, sx, sy + len);
        }
        for (const sv of this.swarmPool.values()) {
          if (!sv.container.active) continue;
          this.vfxGfx.lineStyle(2.5, 16007006, 0.8 * ratio);
          this.vfxGfx.lineBetween(sv.container.x - 16, sv.container.y - 10, sv.container.x - 16, sv.container.y + 34);
          this.vfxGfx.lineStyle(2.5, 12616956, 0.8 * ratio);
          this.vfxGfx.lineBetween(sv.container.x + 16, sv.container.y - 10, sv.container.x + 16, sv.container.y + 34);
        }
      }
      if (this.baseMoveIsBoost && this.baseMoveMotionTimer > 0 && this.baseContainer) {
        const by = this.baseContainer.y;
        const bAlpha = Math.min(1, this.baseMoveMotionTimer * 2);
        for (let s = 0; s < 6; s++) {
          const side = s % 2 === 0 ? -1 : 1;
          const sx = side * (126 + s % 3 * 14);
          const sy = by - 50 + (s * 41 + this.elapsedTime * 640) % 140;
          this.vfxGfx.lineStyle(2.2, 16628340, 0.72 * bAlpha);
          this.vfxGfx.lineBetween(sx, sy, sx, sy + 32);
        }
      }
    }
    simUpdate(dt) {
      this.elapsedTime += dt;
      const timeSec = this.elapsedTime;
      const w = this.scale.width;
      const h = this.scale.height;
      const st = this.engine.state;
      const pulse = 0.65 + 0.35 * Math.sin(timeSec * 4.5);
      if (this.baseMoveMotionTimer > 0) this.baseMoveMotionTimer = Math.max(0, this.baseMoveMotionTimer - dt);
      if (this.baseEngineGlow > 0) this.baseEngineGlow = Math.max(0, this.baseEngineGlow - dt * 1.15);
      if (this.basePowerSurgeTimer > 0) this.basePowerSurgeTimer = Math.max(0, this.basePowerSurgeTimer - dt);
      if (this.basePowerHitTimer > 0) this.basePowerHitTimer = Math.max(0, this.basePowerHitTimer - dt);
      if (this.baseShieldFlashTimer > 0) this.baseShieldFlashTimer = Math.max(0, this.baseShieldFlashTimer - dt);
      if (this.siloFuelFlashTimer > 0) this.siloFuelFlashTimer = Math.max(0, this.siloFuelFlashTimer - dt);
      if (this.swarmRushLinesTimer > 0) this.swarmRushLinesTimer = Math.max(0, this.swarmRushLinesTimer - dt);
      if (this.baseHitFlashTimer > 0) {
        this.baseHitFlashTimer -= dt;
        if (this.baseHitFlashTimer <= 0 && this.baseCrawlerSprite) {
          this.baseCrawlerSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
      }
      for (const vis of this.chasmVisuals.values()) {
        if (vis.weldFlash > 0) vis.weldFlash = Math.max(0, vis.weldFlash - dt * 3.2);
        if (vis.completeFlash > 0) vis.completeFlash = Math.max(0, vis.completeFlash - dt * 1.35);
        if (vis.lockAnim < 1 && vis.completeFlash > 0) {
          vis.lockAnim = Math.min(1, vis.lockAnim + dt * 3.4);
        }
      }
      if (this.baseContainer) {
        const curY = this.baseContainer.y;
        const dy = curY - this.basePrevY;
        this.basePrevY = curY;
        const absDy = Math.abs(dy);
        if (absDy > 0.08 && absDy < 180) {
          this.baseTreadPhase -= dy * 1.25;
          const moveDir = dy < 0 ? -1 : 1;
          this.baseTreadMarkAcc += absDy;
          if (this.baseTreadMarkAcc >= 14) {
            this.baseTreadMarkAcc = 0;
            const trailCol = this.baseMoveIsRollback ? 15680580 : this.baseMoveIsBoost ? 16347926 : moveDir > 0 ? 16498468 : 3718648;
            if (this.treadMarks.length > 56) this.treadMarks.shift();
            this.treadMarks.push({
              x: 0,
              y: curY - moveDir * 42,
              dir: moveDir,
              color: trailCol,
              life: 2.6,
              maxLife: 2.6
            });
          }
          this.baseDustAcc += dt;
          if (this.baseDustAcc >= 0.032) {
            this.baseDustAcc = 0;
            const rearY = curY - moveDir * 52;
            const sprayAngleCenter = moveDir < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            for (const side of [-120, 120]) {
              this.emitParticles("smoke", side, rearY, 1, {
                color: this.baseMoveIsBoost ? 14251782 : 7893356,
                speedMin: 22,
                speedMax: 65,
                sizeMin: 5,
                sizeMax: 11,
                grow: 16,
                angleMin: sprayAngleCenter - 0.55,
                angleMax: sprayAngleCenter + 0.55,
                lifeMin: 0.32,
                lifeMax: 0.62,
                alpha: 0.44
              });
              if (Math.random() < (this.baseMoveIsBoost || this.baseMoveIsRollback ? 0.85 : 0.45)) {
                this.emitParticles("spark", side, rearY, 1, {
                  color: this.baseMoveIsRollback ? 15680580 : this.baseMoveIsBoost ? 16498468 : 8246268,
                  speedMin: 40,
                  speedMax: 115,
                  sizeMin: 2.5,
                  sizeMax: 4.5,
                  angleMin: sprayAngleCenter - 0.6,
                  angleMax: sprayAngleCenter + 0.6,
                  lifeMin: 0.16,
                  lifeMax: 0.34
                });
              }
            }
            for (const ex of [-94, 94]) {
              this.emitParticles("smoke", ex, curY + 56, 1, {
                color: this.baseMoveIsBoost ? 16628340 : this.baseMoveIsRollback ? 6583435 : 13358561,
                speedMin: 28,
                speedMax: 72,
                sizeMin: 6,
                sizeMax: 12,
                grow: 18,
                angleMin: Math.PI * 0.32,
                angleMax: Math.PI * 0.68,
                lifeMin: 0.38,
                lifeMax: 0.72,
                alpha: this.baseMoveIsBoost ? 0.55 : 0.38
              });
              if (this.baseMoveIsBoost) {
                this.emitParticles("ember", ex, curY + 54, 1, {
                  color: 16347926,
                  speedMin: 45,
                  speedMax: 110,
                  sizeMin: 3,
                  sizeMax: 5.5,
                  angleMin: Math.PI * 0.38,
                  angleMax: Math.PI * 0.62,
                  lifeMin: 0.16,
                  lifeMax: 0.32
                });
              }
            }
          }
        }
      }
      this.smogGfx.clear();
      const smogMinY = -280;
      const smogMaxY = BOARD_TOTAL_H + 340;
      for (const m of this.smogMotes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.y < smogMinY) {
          m.y = smogMaxY;
          m.x = (Math.random() - 0.5) * 2200;
        }
        if (m.x < -1180) m.x = 1180;
        if (m.x > 1180) m.x = -1180;
        this.smogGfx.fillStyle(m.color, m.alpha);
        this.smogGfx.fillCircle(m.x, m.y, m.r);
      }
      this.drawWorldLamps(timeSec);
      this.worldVentAcc += dt;
      if (this.worldVentAcc >= 0.42) {
        this.worldVentAcc = 0;
        const ventCells = [0, 4, 7, 12, 16, 20];
        const vc = ventCells[Math.floor(Math.random() * ventCells.length)];
        const side = Math.random() < 0.5 ? -212 : 208;
        const vy = this.getCellY(vc) + (Math.random() - 0.5) * 24;
        const ventCol = vc >= 13 ? 13630206 : vc >= 5 ? 10741301 : 14078929;
        this.emitParticles("smoke", side, vy, 1, {
          color: ventCol,
          speedMin: 10,
          speedMax: 24,
          sizeMin: 5,
          sizeMax: 10,
          grow: 15,
          angleMin: side < 0 ? Math.PI * 0.72 : -Math.PI * 0.28,
          angleMax: side < 0 ? Math.PI * 1.28 : Math.PI * 0.28,
          lifeMin: 0.75,
          lifeMax: 1.35,
          alpha: 0.19
        });
      }
      this.steamEmitAcc += dt;
      const steamInterval = this.baseMoveMotionTimer > 0 ? 0.08 : st.power >= 4 ? 0.22 : 0.36;
      if (this.steamEmitAcc >= steamInterval && this.baseContainer) {
        this.steamEmitAcc = 0;
        const by = this.baseContainer.y;
        const smokeCol = st.power === 0 ? 3359061 : st.power >= 4 ? 13630206 : 13358561;
        for (const side of [-94, 94]) {
          this.emitParticles("smoke", side, by + 56, 1, {
            color: smokeCol,
            speedMin: 14,
            speedMax: 34,
            sizeMin: 5,
            sizeMax: 9,
            grow: 14,
            angleMin: Math.PI * 0.32,
            angleMax: Math.PI * 0.68,
            lifeMin: 0.5,
            lifeMax: 0.9,
            alpha: this.baseMoveMotionTimer > 0 ? 0.42 : 0.24
          });
        }
      }
      this.chasmMistAcc += dt;
      if (this.chasmMistAcc >= 0.24) {
        this.chasmMistAcc = 0;
        for (const ch of st.chasms) {
          if (ch.cleared) continue;
          const cy = this.getCellY(ch.cell);
          const rx = (Math.random() - 0.5) * 230;
          const ry = cy + (Math.random() - 0.5) * 44;
          this.emitParticles("smoke", rx, ry, 1, {
            color: Math.random() < 0.55 ? 6660877 : 14251782,
            speedMin: 8,
            speedMax: 22,
            sizeMin: 7,
            sizeMax: 15,
            grow: 14,
            angleMin: -Math.PI * 0.8,
            angleMax: -Math.PI * 0.2,
            lifeMin: 0.7,
            lifeMax: 1.25,
            alpha: 0.2
          });
          if (Math.random() < 0.35) {
            this.emitParticles("ember", rx * 0.7, cy + 8, 1, {
              color: 16347926,
              speedMin: 14,
              speedMax: 38,
              sizeMin: 2,
              sizeMax: 4,
              angleMin: -Math.PI * 0.75,
              angleMax: -Math.PI * 0.25,
              lifeMin: 0.45,
              lifeMax: 0.85,
              alpha: 0.7
            });
          }
        }
      }
      this.ambientEmitAcc += dt;
      if (this.ambientEmitAcc >= 0.28) {
        this.ambientEmitAcc = 0;
        if (this.nestLeft && this.nestRight) {
          const nestX = Math.random() < 0.5 ? this.nestLeft.x : this.nestRight.x;
          const nestY = this.nestLeft.y;
          this.emitParticles("spore", nestX, nestY, 1, {
            color: 12616956,
            speedMin: 12,
            speedMax: 30,
            sizeMin: 2.5,
            sizeMax: 5,
            angleMin: -Math.PI * 0.85,
            angleMax: -Math.PI * 0.15,
            lifeMin: 0.65,
            lifeMax: 1.1,
            alpha: 0.65
          });
        }
        if (st.rocketFuel > 0) {
          const sy = this.getCellY(20);
          const side = Math.random() < 0.5 ? -52 : 52;
          this.emitParticles("smoke", side, sy + 18, 1, {
            color: st.rocketFuel >= ROCKET_FUEL_TARGET ? 16708551 : 13761253,
            speedMin: 12,
            speedMax: 28,
            sizeMin: 6,
            sizeMax: 11,
            grow: 14,
            angleMin: -Math.PI * 0.8,
            angleMax: -Math.PI * 0.2,
            lifeMin: 0.55,
            lifeMax: 0.95,
            alpha: 0.28
          });
        }
      }
      if (this.baseContainer) {
        this.drawBaseDynamicOverlays(timeSec);
        const bob = Math.sin(timeSec * 3.4) * 1.6;
        this.logistSprite.y = -8 + bob;
        this.defenderSprite.y = -8 - bob;
        let nearestX = 0;
        let nearestY = this.baseContainer.y + 180;
        let bestDist = Infinity;
        for (const sw of st.swarms) {
          const sx = sw.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const sy = this.getCellY(sw.pos);
          const d = Math.hypot(sx, sy - this.baseContainer.y);
          if (d < bestDist) {
            bestDist = d;
            nearestX = sx;
            nearestY = sy;
          }
        }
        for (const ts of this.turretSprites) {
          if (bestDist < 500) {
            const dx = nearestX - ts.x;
            const dy = nearestY - (this.baseContainer.y + 34);
            const targetRot = import_phaser.default.Math.Clamp(Math.atan2(dy, dx) - Math.PI * 0.5, -0.75, 0.75);
            ts.rotation = import_phaser.default.Math.Linear(ts.rotation, targetRot, Math.min(1, dt * 6));
          } else {
            ts.rotation = Math.sin(timeSec * 1.4 + ts.x * 0.05) * 0.16;
          }
        }
      }
      if (this.nestLeft && this.nestRight) {
        const nestScale = 0.33 + 0.02 * Math.sin(timeSec * 3.6);
        this.nestLeft.setScale(nestScale);
        this.nestRight.setScale(nestScale);
      }
      for (const mv of this.minePool.values()) {
        const threatNear = st.swarms.some(
          (s) => s.lane === mv.lane && Math.abs(s.pos - mv.pos) <= 1
        );
        const blinkSpeed = threatNear ? 13 : 5;
        const blink = 0.5 + 0.5 * Math.sin(timeSec * blinkSpeed + mv.pos);
        mv.led.setAlpha(0.45 + 0.55 * blink);
        mv.ledGlow.setAlpha(0.18 + 0.55 * blink);
        mv.ledGlow.setScale(0.85 + 0.35 * blink);
        mv.radar.setScale(0.88 + 0.18 * blink);
        mv.radar.setStrokeStyle(1.8, threatNear ? 15680580 : 16096779, 0.45 + 0.5 * blink);
      }
      if (this.boardDieVisibleTimer > 0) {
        this.boardDieVisibleTimer -= dt;
        if (this.baseContainer) {
          this.boardDieContainer.setPosition(-158, this.baseContainer.y - 20);
        }
        if (this.boardDieRolling) {
          this.boardDieTimer += dt;
          if (this.boardDieTimer >= 0.065) {
            this.boardDieTimer = 0;
            this.boardDieFace = 1 + (this.boardDieFace + Math.floor(Math.random() * 4)) % 6;
            this.redrawBoardDie();
          }
          this.boardDieContainer.setRotation(Math.sin(timeSec * 30) * 0.22);
        } else if (this.boardDieVisibleTimer <= 0.35) {
          this.boardDieContainer.setAlpha(Math.max(0, this.boardDieVisibleTimer / 0.35));
        }
        if (this.boardDieVisibleTimer <= 0) {
          this.boardDieContainer.setVisible(false);
        }
      }
      const cam = this.cameras.main;
      if (cam) {
        const lerp = 1 - Math.exp(-7 * dt);
        cam.zoom = import_phaser.default.Math.Linear(cam.zoom, this.targetZoom, lerp);
        cam.scrollY = import_phaser.default.Math.Linear(cam.scrollY, this.targetScrollY, lerp);
        const box = this.getOpenCenterRect();
        cam.scrollX = -w / 2 + (w / 2 - box.cx) / Math.max(0.15, cam.zoom);
      }
      this.conveyorGfx.clear();
      const beltPhase = timeSec * 24 % 55;
      this.conveyorGfx.lineStyle(2, 3718648, 0.16);
      for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
        for (let c = 0; c <= 19; c++) {
          const cy = this.getCellY(c) + 28 - beltPhase * 0.85;
          this.conveyorGfx.beginPath();
          this.conveyorGfx.moveTo(lx - 12, cy + 5);
          this.conveyorGfx.lineTo(lx, cy - 4);
          this.conveyorGfx.lineTo(lx + 12, cy + 5);
          this.conveyorGfx.strokePath();
        }
      }
      this.zoneGfx.clear();
      const bzCells = getBaseZoneCells(st.basePos);
      for (const c of bzCells) {
        const cy = this.getCellY(c);
        this.zoneGfx.fillStyle(959977, 0.1 + 0.04 * pulse);
        this.zoneGfx.fillRoundedRect(-144, cy - 48, 288, 96, 5);
        this.zoneGfx.lineStyle(1.6, 3718648, 0.48);
        this.zoneGfx.strokeRoundedRect(-144, cy - 48, 288, 96, 5);
      }
      const spCell = getSpawnPointCell(st.basePos);
      const spY = this.getCellY(spCell);
      this.zoneGfx.fillStyle(9647082, 0.11 + 0.05 * pulse);
      this.zoneGfx.fillRoundedRect(-146, spY - 48, 292, 96, 5);
      this.zoneGfx.lineStyle(2, 12616956, 0.65 * pulse);
      this.zoneGfx.strokeRoundedRect(-146, spY - 48, 292, 96, 5);
      this.drawChasmOverlays(timeSec);
      this.drawRocketSiloVfx(timeSec);
      this.cellHighlightGfx.clear();
      if (this.pickMode.type === "mine_cell") {
        for (const c of getEmptyBaseZoneCoords(st)) {
          const cx = c.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
          const cy = this.getCellY(c.pos);
          this.cellHighlightGfx.fillStyle(2278750, 0.24 * pulse);
          this.cellHighlightGfx.fillRoundedRect(cx - 46, cy - 42, 92, 84, 6);
          this.cellHighlightGfx.lineStyle(2.8, 4906624, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(cx - 46, cy - 42, 92, 84, 6);
        }
      }
      for (const sv of this.swarmPool.values()) {
        if (sv.acidGlow) {
          sv.acidGlow.setAlpha(0.18 + 0.14 * pulse);
          sv.acidGlow.setScale(0.95 + 0.1 * pulse);
        }
      }
      if (this.pickMode.type === "shoot_bug") {
        for (const sw of getShootableBugs(st)) {
          const sv = this.swarmPool.get(sw.id);
          if (!sv) continue;
          this.cellHighlightGfx.lineStyle(3, 3718648, 0.95 * pulse);
          this.cellHighlightGfx.strokeCircle(sv.container.x, sv.container.y, 26 + Math.sin(timeSec * 8) * 3);
        }
      }
      if (st.screen === "playing" && this.previewAction !== "none") {
        if (this.previewAction === "move1" && st.basePos < 20) {
          const ok = canLogistMove1(st).allowed;
          const ty = this.getCellY(st.basePos + 1);
          const col = ok ? 3003583 : 15680580;
          this.cellHighlightGfx.fillStyle(col, 0.2 * pulse);
          this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
          this.cellHighlightGfx.lineStyle(3, col, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
        } else if (this.previewAction === "move2" && st.basePos < 19) {
          const ok = canLogistMove2(st).allowed;
          const ty = this.getCellY(st.basePos + 2);
          const col = ok ? 16347926 : 15680580;
          this.cellHighlightGfx.fillStyle(col, 0.22 * pulse);
          this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
          this.cellHighlightGfx.lineStyle(3, col, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
        } else if (this.previewAction === "chasm") {
          const ch = getChasmAhead(st);
          if (ch) {
            const ty = this.getCellY(ch.cell);
            this.cellHighlightGfx.fillStyle(16498468, 0.22 * pulse);
            this.cellHighlightGfx.fillRoundedRect(-156, ty - 46, 312, 92, 6);
            this.cellHighlightGfx.lineStyle(3.5, 16498468, 0.95);
            this.cellHighlightGfx.strokeRoundedRect(-156, ty - 46, 312, 92, 6);
          }
        } else if (this.previewAction === "back" && st.basePos > 0 && st.basePos < 20) {
          const ty = this.getCellY(st.basePos - 1);
          this.cellHighlightGfx.fillStyle(16498468, 0.2 * pulse);
          this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
          this.cellHighlightGfx.lineStyle(3, 16498468, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
        } else if (this.previewAction === "spawn_l" || this.previewAction === "spawn_r") {
          const sx = this.previewAction === "spawn_l" ? -LANE_OFFSET_X : LANE_OFFSET_X;
          this.cellHighlightGfx.fillStyle(12616956, 0.28 * pulse);
          this.cellHighlightGfx.fillRoundedRect(sx - 46, spY - 42, 92, 84, 6);
          this.cellHighlightGfx.lineStyle(3, 15235577, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(sx - 46, spY - 42, 92, 84, 6);
        }
      }
      if (this.launchActive) {
        this.launchProgress += dt;
        if (!this.launchRocketGfx) {
          this.launchRocketGfx = this.add.graphics().setDepth(20);
        }
        const g = this.launchRocketGfx;
        g.clear();
        const siloY = this.getCellY(20);
        const liftY = siloY - Math.pow(this.launchProgress, 1.45) * 190;
        if (this.launchProgress < 2.2) {
          this.emitParticles("smoke", 0, Math.min(siloY + 12, liftY + 42), 2, {
            color: 14870768,
            speedMin: 35,
            speedMax: 110,
            sizeMin: 12,
            sizeMax: 24,
            grow: 28,
            alpha: 0.55
          });
          this.emitParticles("ember", 0, liftY + 38, 2, {
            color: 16347926,
            speedMin: 40,
            speedMax: 120,
            angleMin: Math.PI * 0.3,
            angleMax: Math.PI * 0.7,
            sizeMin: 4,
            sizeMax: 9
          });
        }
        g.fillStyle(16347926, 0.88);
        g.fillTriangle(-22, liftY + 32, 22, liftY + 32, 0, liftY + 115 + Math.random() * 32);
        g.fillStyle(16707722, 0.96);
        g.fillTriangle(-11, liftY + 32, 11, liftY + 32, 0, liftY + 76 + Math.random() * 18);
        g.fillStyle(9741240, 1);
        g.fillRoundedRect(-24, liftY - 8, 10, 40, 3);
        g.fillRoundedRect(14, liftY - 8, 10, 40, 3);
        g.fillStyle(14870768, 1);
        g.fillRoundedRect(-15, liftY - 42, 30, 74, 6);
        g.fillStyle(16096779, 1);
        g.fillRect(-15, liftY + 8, 30, 7);
        g.fillStyle(15680580, 1);
        g.fillTriangle(-15, liftY - 42, 15, liftY - 42, 0, liftY - 76);
        g.fillStyle(3718648, 1);
        g.fillCircle(0, liftY - 16, 6.5);
        g.lineStyle(2, 988970, 0.9);
        g.strokeCircle(0, liftY - 16, 6.5);
      }
      this.updateParticlesAndVfx(dt);
    }
    update(_time, delta) {
      const dt = Math.min(0.1, delta / 1e3);
      this.engine.stepTime(dt);
      this.simUpdate(dt);
    }
  };

  // src/ui.ts
  var DICE_PIPS = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72]
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72]
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72]
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72]
    ],
    6: [
      [28, 24],
      [72, 24],
      [28, 50],
      [72, 50],
      [28, 76],
      [72, 76]
    ]
  };
  function renderDiceFaceSvg(face, pipColor = "#0f172a") {
    if (face === null || face < 1 || face > 6) {
      return `<span style="font-family:SteelMono,monospace;font-size:20px;color:#334155">D6</span>`;
    }
    const pips = DICE_PIPS[face].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="10.5" fill="${pipColor}" />`).join("");
    return `<svg viewBox="0 0 100 100" class="dice-svg" aria-label="D6 ${face}">${pips}</svg>`;
  }
  var HudController = class {
    root;
    engine;
    audio;
    scene;
    onMuteChanged;
    showRulesModal = false;
    showRoleCardsModal = false;
    hintCollapsed = false;
    selectedHintRole = "logist";
    lastActiveRole = "logist";
    pendingHudPulses = [];
    chasmBuildOpen = false;
    defenderMode = { type: "none" };
    diceRolling = false;
    diceTickFace = 1;
    diceTimer = null;
    diceCycleInterval = null;
    constructor(root, engine, audio, scene, onMuteChanged) {
      this.root = root;
      this.engine = engine;
      this.audio = audio;
      this.scene = scene;
      this.onMuteChanged = onMuteChanged;
      this.selectedHintRole = engine.state.activeRole;
      this.lastActiveRole = engine.state.activeRole;
      this.engine.on("visualEvent", (ev) => {
        this.queueHudPulseForEvent(ev);
      });
      this.engine.on("stateChanged", () => {
        this.clearDiceTimers();
        this.chasmBuildOpen = false;
        this.defenderMode = { type: "none" };
        if (this.engine.state.activeRole !== this.lastActiveRole) {
          this.lastActiveRole = this.engine.state.activeRole;
          this.selectedHintRole = this.engine.state.activeRole;
        }
        this.syncScenePickMode();
        this.render();
        this.flushHudPulses();
      });
      this.render();
    }
    queueHudPulseForEvent(ev) {
      switch (ev.type) {
        case "partGain":
          this.pendingHudPulses.push({ id: "hud-parts-box", cls: "hud-pulse-gold" });
          break;
        case "powerUp":
          this.pendingHudPulses.push({ id: "hud-power-track", cls: "hud-pulse-cyan" });
          break;
        case "powerHit":
          this.pendingHudPulses.push({ id: "hud-power-track", cls: "hud-pulse-danger" });
          break;
        case "rocketFuel":
          this.pendingHudPulses.push({ id: "hud-fuel-badge", cls: "hud-pulse-green" });
          break;
        case "turretBuilt":
          this.pendingHudPulses.push({ id: "hud-turrets-box", cls: "hud-pulse-green" });
          break;
        case "turretBlock":
          this.pendingHudPulses.push({ id: "hud-turrets-box", cls: "hud-pulse-cyan" });
          break;
        case "biomassGain":
        case "swarmRush":
          this.pendingHudPulses.push({ id: "hud-bio-track", cls: "hud-pulse-swarm" });
          break;
        case "baseRollback":
          this.pendingHudPulses.push({ id: "hud-base-card", cls: "hud-pulse-danger" });
          break;
      }
    }
    flushHudPulses() {
      if (this.pendingHudPulses.length === 0) return;
      const pulses = this.pendingHudPulses.splice(0, this.pendingHudPulses.length);
      for (const p of pulses) {
        const el = document.getElementById(p.id);
        if (!el) continue;
        el.classList.remove(p.cls);
        void el.offsetWidth;
        el.classList.add(p.cls);
      }
    }
    clearDiceTimers() {
      if (this.diceTimer !== null) {
        window.clearTimeout(this.diceTimer);
        this.diceTimer = null;
      }
      if (this.diceCycleInterval !== null) {
        window.clearInterval(this.diceCycleInterval);
        this.diceCycleInterval = null;
      }
      this.diceRolling = false;
    }
    syncScenePickMode() {
      const m = this.defenderMode;
      if (m.type === "buy_mine_place") {
        this.scene.setPickMode({
          type: "mine_cell",
          onPick: (lane, pos) => {
            this.engine.doDefenderBuyMine(lane, pos, m.relocateMineId);
          }
        });
      } else if (m.type === "sapper_place") {
        this.scene.setPickMode({
          type: "mine_cell",
          onPick: (lane, pos) => {
            this.engine.doDefenderSapper(lane, pos, m.relocateMineId);
          }
        });
      } else if (m.type === "shoot_pick") {
        this.scene.setPickMode({
          type: "shoot_bug",
          onPick: (swarmId) => {
            this.engine.doDefenderShoot(swarmId);
          }
        });
      } else {
        this.scene.setPickMode({ type: "none" });
      }
    }
    toggleRules() {
      this.showRulesModal = !this.showRulesModal;
      if (this.showRulesModal) this.showRoleCardsModal = false;
      this.render();
    }
    toggleRoleCards(role) {
      if (role) {
        this.selectedHintRole = role;
        this.showRoleCardsModal = true;
      } else {
        this.showRoleCardsModal = !this.showRoleCardsModal;
        if (this.showRoleCardsModal) {
          this.selectedHintRole = this.engine.state.activeRole;
        }
      }
      if (this.showRoleCardsModal) this.showRulesModal = false;
      this.render();
    }
    triggerDiceRoll(forcedRoll) {
      const st = this.engine.state;
      if (st.screen !== "playing" || st.activeRole !== "logist" || st.subPhase !== "logist_dice" || this.diceRolling) {
        return;
      }
      this.audio.unlockAndStartBgm();
      if (forcedRoll !== void 0) {
        this.engine.rollLogistDice(forcedRoll);
        return;
      }
      this.diceRolling = true;
      this.diceTickFace = 1 + Math.floor(Math.random() * 6);
      this.scene.startDiceRollVisual();
      this.render();
      this.diceCycleInterval = window.setInterval(() => {
        this.diceTickFace = 1 + (this.diceTickFace + Math.floor(Math.random() * 4)) % 6;
        const box = document.getElementById("dice-box-el");
        if (box) {
          box.innerHTML = renderDiceFaceSvg(this.diceTickFace, "#b45309");
        }
      }, 68);
      this.diceTimer = window.setTimeout(() => {
        this.clearDiceTimers();
        this.engine.rollLogistDice();
      }, 480);
    }
    render() {
      const st = this.engine.state;
      if (st.screen === "title") {
        this.root.innerHTML = `
        ${this.renderTitleOverlay()}
        ${this.showRulesModal ? this.renderRulesModal() : ""}
        ${this.showRoleCardsModal ? this.renderRoleCardsModal(st) : ""}
      `;
        this.bindEvents();
        return;
      }
      const bzCells = getBaseZoneCells(st.basePos);
      const bzTxt = bzCells.length > 0 ? `\u043A\u043B. ${bzCells[0]}\u2013${bzCells[bzCells.length - 1]}` : "\u043D\u0435\u0442";
      const spCell = getSpawnPointCell(st.basePos);
      this.root.innerHTML = `
      ${this.renderTopBar(st)}
      <div class="hud-body">
        <div class="sidebar-left">
          ${this.renderBaseCard(st)}
          ${this.renderRadarCard(st)}
        </div>

        <div class="center-spacer">
          <div class="grid-banner ${st.activeRole === "overseer" ? "swarm-turn" : ""}">
            <span>\u{1F6E1} \u0417\u043E\u043D\u0430 \u0411\u0430\u0437\u044B: <b>${bzTxt}</b> \u2022 \u{1F95A} \u0422\u043E\u0447\u043A\u0430 \u0432\u044B\u043F\u0443\u0441\u043A\u0430: <b>\u043A\u043B. ${spCell}</b> \u2022 \u0423\u0440\u043E\u043D: \u0422\u0443\u0440\u0435\u043B\u044C \u2192 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u2192 \u041E\u0442\u043A\u0430\u0442 \u22121</span>
          </div>
        </div>

        <div class="sidebar-right">
          ${this.renderSwarmCard(st)}
          ${this.renderRoleHintCard(st)}
          ${this.renderLogCard(st)}
        </div>

        ${this.renderCommandDock(st)}
      </div>

      ${st.screen === "gameover" && st.result ? this.renderGameOverModal(st) : ""}
      ${this.showRulesModal ? this.renderRulesModal() : ""}
      ${this.showRoleCardsModal ? this.renderRoleCardsModal(st) : ""}
    `;
      this.bindEvents();
    }
    renderTopBar(st) {
      const roles = [
        { id: "logist", label: "1. \u041B\u043E\u0433\u0438\u0441\u0442" },
        { id: "defender", label: "2. \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A" },
        { id: "overseer", label: "3. \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F" }
      ];
      const roleIdx = roles.findIndex((r) => r.id === st.activeRole);
      const stepperHtml = roles.map((r, idx) => {
        const cls = idx === roleIdx ? r.id === "overseer" ? "active swarm-active" : "active" : idx < roleIdx ? "done" : "";
        return `<div class="phase-pill ${cls}">${r.label}</div>`;
      }).join("");
      const roundCls = st.round >= 27 ? "critical" : st.round >= 23 ? "warn" : "";
      const roundIcon = st.round >= 27 ? "\u{1F525} " : st.round >= 23 ? "\u26A0\uFE0F " : "";
      const fuelPips = [1, 2, 3, 4].map((n) => `<span class="fuel-pip ${st.rocketFuel >= n ? "filled" : ""}"></span>`).join("");
      return `
      <header class="top-bar steel-plate hud-interactive">
        <div class="brand-group">
          <span class="brand-title">\u2699 \u0421\u0415\u041A\u0422\u041E\u0420 20</span>
          <span class="round-badge ${roundCls}" title="\u0422\u0430\u0439\u043C\u0435\u0440 \u0440\u0430\u0443\u043D\u0434\u043E\u0432: \u043F\u043E\u0441\u043B\u0435 ${MAX_ROUNDS}-\u0433\u043E \u0440\u0430\u0443\u043D\u0434\u0430 \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F">${roundIcon}\u0420\u0430\u0443\u043D\u0434 ${st.round}/${MAX_ROUNDS}</span>
          <span id="hud-fuel-badge" class="fuel-badge ${st.rocketFuel > 0 ? "charging" : ""}" title="\u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430 \u0420\u0430\u043A\u0435\u0442\u044B: \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20) \u043F\u0440\u0438 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 4+ \u043D\u0443\u0436\u043D\u043E 4/4">
            <span>\u{1F680} \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430</span>
            <span class="fuel-pips">${fuelPips}</span>
            <span>${st.rocketFuel}/${ROCKET_FUEL_TARGET}</span>
          </span>
        </div>
        <div class="phase-stepper">${stepperHtml}</div>
        <div class="top-actions">
          <button id="btn-overview" class="btn-steel btn-sm ${this.scene.overviewMode ? "btn-brass" : ""}">
            ${this.scene.overviewMode ? "\u{1F50D} \u0424\u043E\u043A\u0443\u0441" : "\u{1F5FA} \u041E\u0431\u0437\u043E\u0440"}
          </button>
          <button id="btn-role-cards" class="btn-steel btn-sm ${this.showRoleCardsModal ? "btn-brass" : ""}" title="\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430 [P]">\u{1F4CB} \u041F\u0430\u043C\u044F\u0442\u043A\u0430</button>
          <button id="btn-rules" class="btn-steel btn-sm">\u2753 \u041F\u0440\u0430\u0432\u0438\u043B\u0430</button>
          <button id="btn-mute" class="btn-steel btn-sm">${this.audio.muted ? "\u{1F507}" : "\u{1F50A}"}</button>
          <button id="btn-restart-top" class="btn-steel btn-sm">\u21BB \u0417\u0430\u043D\u043E\u0432\u043E</button>
        </div>
      </header>
    `;
    }
    renderBaseCard(st) {
      const isEngTurn = st.screen === "playing" && (st.activeRole === "logist" || st.activeRole === "defender");
      const activeCls = st.activeRole === "logist" ? "active-p1" : st.activeRole === "defender" ? "active-p2" : "";
      const turnBadge = st.activeRole === "logist" ? `<span class="turn-tag">\u041B\u041E\u0413\u0418\u0421\u0422</span>` : st.activeRole === "defender" ? `<span class="turn-tag p2">\u0417\u0410\u0429\u0418\u0422\u041D\u0418\u041A</span>` : "";
      let powerPips = "";
      for (let lvl = 0; lvl <= 6; lvl++) {
        const filled = lvl <= st.power;
        const current = lvl === st.power;
        const siloOk = lvl >= 4;
        const tileImg = lvl > 0 ? `<img src="assets/sprites/power_tile_${lvl}.png" alt="" />` : "";
        powerPips += `
        <div class="power-pip ${filled ? "filled" : ""} ${current ? "current" : ""} ${siloOk ? "silo-ok" : ""}" title="\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C ${lvl}${siloOk ? " (\u043D\u0443\u0436\u043D\u0430 4+ \u0434\u043B\u044F \u0420\u0430\u043A\u0435\u0442\u044B; \u0430\u043F\u0433\u0440\u0435\u0439\u0434 1 \u0414\u0435\u0442.)" : " (\u0443\u0440\u043E\u0432\u043D\u0438 1\u20133 \u0441\u0442\u043E\u044F\u0442 0 \u0414\u0435\u0442.)"}">
          ${tileImg}
          <span>${lvl}</span>
        </div>
      `;
      }
      const turretHtml = [0, 1, 2].map((idx) => {
        const armed = idx < st.turrets;
        return `
          <div class="turret-slot-card ${armed ? "armed" : "empty"}">
            <img src="assets/sprites/${armed ? "turret.png" : "turret_slot.png"}" alt="" />
            <div class="turret-slot-caption">${armed ? "\u0413\u043E\u0442\u043E\u0432\u0430" : "\u041F\u0443\u0441\u0442\u043E"}</div>
          </div>
        `;
      }).join("");
      const zoneMines = getMinesInBaseZone(st).length;
      return `
      <section id="hud-base-card" class="player-card steel-plate hud-interactive is-powered ${isEngTurn ? activeCls : ""}">
        <div class="player-header">
          <img class="player-avatar" src="assets/sprites/${st.activeRole === "defender" ? "engineer_2.png" : "engineer_1.png"}" alt="\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B" />
          <div class="player-meta">
            <div class="player-name-row">
              <span class="player-name">\u0411\u0430\u0437\u0430 \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432</span>
              ${turnBadge}
            </div>
            <div class="player-pos-line">
              \u041F\u043E\u0437\u0438\u0446\u0438\u044F: <b style="color:#fbbf24">\u041A\u043B. ${st.basePos}/20</b> \u2022 ${st.basePos === 20 ? "\u0428\u0430\u0445\u0442\u0430 (+3\u0414)" : "\u0414\u043E\u0440\u043E\u0436\u043A\u0430 (+1\u0414)"}
            </div>
          </div>
        </div>

        <div class="section-label">
          <span>\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0417\u0430\u0432\u043E\u0434\u0430</span>
          <span style="color:#e2e8f0">${st.power}/6 ${st.power >= 4 ? "\u2713 \u0420\u0430\u043A\u0435\u0442\u0430 4+" : "(\u043D\u0443\u0436\u043D\u043E 4+)"}</span>
        </div>
        <div id="hud-power-track" class="power-track">${powerPips}</div>

        <div class="resources-row-base">
          <div id="hud-parts-box" class="parts-box">
            <img class="parts-box-bg" src="assets/sprites/warehouse.png" alt="" />
            <div class="section-label" style="font-size:9.5px">\u0414\u0435\u0442\u0430\u043B\u0438</div>
            <div class="parts-val-row">
              <img class="parts-icon" src="assets/sprites/part_token.png" alt="" />
              <span class="parts-num">${st.parts}</span>
            </div>
          </div>
          <div id="hud-turrets-box" class="turret-slots-3">${turretHtml}</div>
        </div>

        <div class="mine-status-bar">
          <span>\u{1F4A3} \u041C\u0438\u043D\u044B \u043D\u0430 \u043F\u043E\u043B\u0435: <b>${st.mines.length}/${MAX_MINES}</b></span>
          <span>\u0412 \u0417\u043E\u043D\u0435: <b>${zoneMines}</b></span>
        </div>
      </section>
    `;
    }
    renderSwarmCard(st) {
      const isSwarmTurn = st.screen === "playing" && st.activeRole === "overseer";
      const bioIncome = getBiomassIncome(st.basePos);
      let bioPips = "";
      for (let i = 1; i <= MAX_BIOMASS; i++) {
        bioPips += `<div class="bio-pip ${i <= st.biomass ? "filled" : ""}">${i}</div>`;
      }
      const counts = {
        roevik: st.swarms.filter((s) => s.kind === "roevik").length,
        plevaka: st.swarms.filter((s) => s.kind === "plevaka").length,
        begemot: st.swarms.filter((s) => s.kind === "begemot").length
      };
      return `
      <section class="player-card steel-plate hud-interactive swarm-card ${isSwarmTurn ? "active-swarm" : ""}">
        <div class="player-header">
          <img class="player-avatar" src="assets/sprites/swarm_brute.png" alt="\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F" />
          <div class="player-meta">
            <div class="player-name-row">
              <span class="player-name" style="color:#f5d0fe">\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F</span>
              ${isSwarmTurn ? `<span class="turn-tag swarm-tag">\u0425\u041E\u0414 \u0420\u041E\u042F</span>` : ""}
            </div>
            <div class="player-pos-line">
              \u0414\u043E\u0445\u043E\u0434 \u043D\u0430 \u043A\u043B. ${st.basePos}: <b style="color:#d8b4fe">+${bioIncome} \u0411\u0438\u043E</b> \u2022 \u0416\u0443\u043A\u043E\u0432: <b>${st.swarms.length}</b>
            </div>
          </div>
        </div>

        <div class="section-label">
          <span>\u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430 (\u043C\u0430\u043A\u0441. ${MAX_BIOMASS})</span>
          <span style="color:#f5d0fe">${st.biomass}/${MAX_BIOMASS}</span>
        </div>
        <div id="hud-bio-track" class="bio-track">${bioPips}</div>

        <div class="swarm-roster">
          <div class="roster-chip" title="${SWARM_UNITS.roevik.desc}">
            <img src="assets/sprites/swarm.png" alt="" />
            <div><b>\u0420\u043E\u0435\u0432\u0438\u043A</b> <span>2\u0411 \u2022 +3</span></div>
            <span class="roster-cnt">${counts.roevik}</span>
          </div>
          <div class="roster-chip" title="${SWARM_UNITS.plevaka.desc}">
            <img src="assets/sprites/swarm_acid.png" alt="" />
            <div><b>\u041F\u043B\u0435\u0432\u0430\u043A\u0430</b> <span>3\u0411 \u2022 +2</span></div>
            <span class="roster-cnt">${counts.plevaka}</span>
          </div>
          <div class="roster-chip" title="${SWARM_UNITS.begemot.desc}">
            <img src="assets/sprites/swarm_brute.png" alt="" />
            <div><b>\u0411\u0435\u0433\u0435\u043C\u043E\u0442</b> <span>5\u0411 \u2022 2HP</span></div>
            <span class="roster-cnt">${counts.begemot}</span>
          </div>
        </div>
      </section>
    `;
    }
    renderRoleHintCard(st) {
      const roles = ["logist", "defender", "overseer"];
      const card = ROLE_HINT_CARDS[this.selectedHintRole];
      const tabsHtml = roles.map((r) => {
        const c = ROLE_HINT_CARDS[r];
        const isSel = r === this.selectedHintRole;
        const isLive = st.screen === "playing" && st.activeRole === r;
        return `
          <button class="role-tab-btn tab-${r} ${isSel ? "active" : ""}" data-hint-role="${r}" title="\u041F\u0430\u043C\u044F\u0442\u043A\u0430: ${c.title}">
            ${isLive ? '<span class="role-live-dot"></span>' : ""}
            <span>${c.icon} ${c.shortLabel}</span>
          </button>
        `;
      }).join("");
      const sectionsHtml = card.sections.map(
        (sec) => `
        <div>
          <div class="role-hint-sec-title">${sec.heading}</div>
          <ul class="role-hint-list">
            ${sec.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      `
      ).join("");
      return `
      <section class="role-hint-card steel-plate hud-interactive accent-${card.accent}">
        <div class="role-hint-top">
          <div class="role-hint-tabs">${tabsHtml}</div>
          <div class="role-hint-ctrls">
            <button id="btn-hint-expand" class="role-ctrl-btn" title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u0443\u044E \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0440\u043E\u043B\u0438">\u2922</button>
            <button id="btn-hint-collapse" class="role-ctrl-btn" title="${this.hintCollapsed ? "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443" : "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443"}">${this.hintCollapsed ? "+" : "\u2212"}</button>
          </div>
        </div>
        ${this.hintCollapsed ? "" : `
          <div class="role-hint-body">
            <div class="role-hint-goal"><b>\u0426\u0435\u043B\u044C:</b> ${card.goal}</div>
            ${sectionsHtml}
            <div class="role-hint-tip">\u{1F4A1} ${card.tip}</div>
          </div>
        `}
      </section>
    `;
    }
    renderRadarCard(st) {
      const spCell = getSpawnPointCell(st.basePos);
      let rows = "";
      for (let c = 20; c >= 0; c--) {
        const z = getZoneBandForCell(c);
        const isBase = st.basePos === c;
        const inBz = isInBaseZone(st.basePos, c);
        const isSp = spCell === c;
        const ch = getActiveChasmAt(st, c);
        const minesHere = st.mines.filter((m) => m.pos === c);
        const bugsL = st.swarms.filter((s) => s.lane === 0 && s.pos === c);
        const bugsR = st.swarms.filter((s) => s.lane === 1 && s.pos === c);
        let tokens = "";
        if (isBase) tokens += `<span class="tok-dot tok-p1">\u0411\u0410\u0417\u0410</span>`;
        if (ch) tokens += `<span class="tok-dot tok-chasm">\u041E\u0411\u0420 ${ch.invested}/${ch.cost}</span>`;
        if (minesHere.length > 0) {
          const mLbl = minesHere.map((m) => m.lane === 0 ? "\u041B" : "\u041F").join("");
          tokens += `<span class="tok-dot tok-mine">\u{1F4A3}${mLbl}</span>`;
        }
        if (bugsL.length > 0) tokens += `<span class="tok-dot tok-swarm">\u041B\xD7${bugsL.length}</span>`;
        if (bugsR.length > 0) tokens += `<span class="tok-dot tok-swarm">\u041F\xD7${bugsR.length}</span>`;
        const rowCls = [
          "radar-row",
          ch ? "has-chasm" : "",
          inBz ? "in-bz" : "",
          isSp ? "is-sp" : ""
        ].filter(Boolean).join(" ");
        const secLbl = c === 20 ? "\u0428\u0430\u0445\u0442\u0430 (+6\u0411)" : isSp ? "\u0422\u043E\u0447\u043A\u0430 \u0432\u044B\u043F." : inBz ? "\u0417\u043E\u043D\u0430 \u0411\u0430\u0437\u044B" : `+${z.bioIncome} \u0411\u0438\u043E`;
        rows += `
        <div class="${rowCls}" data-radar-cell="${c}" style="border-left-color:${z.color}">
          <span class="radar-num">${c}</span>
          <span class="radar-sec">${secLbl}</span>
          <span class="radar-tokens">${tokens}</span>
        </div>
      `;
      }
      return `
      <section class="radar-card steel-plate hud-interactive">
        <div class="section-label">
          <span>\u041A\u0430\u0440\u0442\u0430 \u0442\u0440\u0435\u043A\u0430 (0\u201320)</span>
          <span style="font-size:9.5px">\u041A\u043B\u0438\u043A \u2014 \u043A\u0430\u043C\u0435\u0440\u0430</span>
        </div>
        <div class="radar-list">${rows}</div>
      </section>
    `;
    }
    renderLogCard(st) {
      const items = st.logs.map(
        (l) => `
        <div class="log-item ${l.tone}">
          <span style="opacity:0.65;font-family:SteelMono,monospace;font-size:10px">[\u0420${l.round}]</span> ${l.text}
        </div>
      `
      ).join("");
      return `
      <section class="log-card steel-plate hud-interactive">
        <div class="section-label">
          <span>\u0416\u0443\u0440\u043D\u0430\u043B \u0440\u0430\u0443\u043D\u0434\u0430</span>
          <span>\u041C\u0438\u043D\u044B: ${st.mines.length} \u2022 \u0420\u043E\u0439: ${st.swarms.length}</span>
        </div>
        <div class="log-list">${items}</div>
      </section>
    `;
    }
    renderLogistOddsStrip(st) {
      const base = st.basePos === 20 ? 3 : 1;
      const pills = [];
      for (let n = 1; n <= 6; n++) {
        const bonus = n <= st.power;
        const total = base + (bonus ? 1 : 0);
        pills.push(
          `<div class="odds-pip ${bonus ? "is-part" : ""}" title="\u0413\u0440\u0430\u043D\u044C ${n}: +${total} \u0414\u0435\u0442."><b>${n}</b><span>+${total}\u0414</span></div>`
        );
      }
      return `<div class="dice-odds-strip">${pills.join("")}</div>`;
    }
    renderCommandDock(st) {
      if (st.activeRole === "logist" && st.subPhase === "logist_dice") {
        const faceToShow = this.diceRolling ? this.diceTickFace : null;
        const diceHtml = renderDiceFaceSvg(faceToShow, this.diceRolling ? "#b45309" : "#0f172a");
        const baseInc = st.basePos === 20 ? 3 : 1;
        const hint = `\u0414\u043E\u0445\u043E\u0434: <b>+${baseInc} \u0414\u0435\u0442.</b>${st.power > 0 ? ` (+1 \u0414\u0435\u0442., \u0435\u0441\u043B\u0438 \u043D\u0430 D6 \u0432\u044B\u043F\u0430\u0434\u0435\u0442 <b>1\u2013${st.power}</b>)` : " (\u043F\u0440\u0438 \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 0 \u0431\u043E\u043D\u0443\u0441\u0430 D6 \u043D\u0435\u0442)"}`;
        return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title">\u2699 \u0425\u043E\u0434 1: \u041B\u043E\u0433\u0438\u0441\u0442 \u2014 \u0428\u0430\u0433 1. \u0414\u043E\u0445\u043E\u0434 (D6)</span>
            <span class="cmd-sub">${hint}</span>
          </div>
          <div class="phase1-row">
            <div id="dice-box-el" class="dice-box ${this.diceRolling ? "rolling" : ""}">${diceHtml}</div>
            <div style="display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <button id="btn-roll-dice" class="btn-steel btn-brass" style="padding:8px 18px;font-size:13.5px" ${this.diceRolling ? "disabled" : ""}>
                  ${this.diceRolling ? "\u{1F3B2} \u041A\u0440\u0443\u0442\u0438\u043C \u043A\u0443\u0431\u0438\u043A..." : "\u{1F3B2} \u0411\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u0443\u0431\u0438\u043A D6"}
                </button>
                <span style="font-size:11px;color:#94a3b8">[\u041F\u0440\u043E\u0431\u0435\u043B] \u0438\u043B\u0438 [Enter]</span>
              </div>
              ${this.renderLogistOddsStrip(st)}
            </div>
          </div>
        </section>
      `;
      }
      if (st.activeRole === "logist" && st.subPhase === "logist_action") {
        const m1 = canLogistMove1(st);
        const m2 = canLogistMove2(st);
        const pwr = canLogistUpgradePower(st);
        const canStay = canLogistDismantleStay(st);
        const canBack = canLogistDismantleBack(st);
        const chasmAhead = getChasmAhead(st);
        const chasmCheck = canLogistInvestChasm(st);
        const rocketCheck = canLogistFuelRocket(st);
        let diceChip = "";
        if (st.lastDice) {
          const ld = st.lastDice;
          diceChip = `
          <div class="dice-result-chip ${ld.bonusPart ? "outcome-part" : ""}">
            <div class="dice-mini">${renderDiceFaceSvg(ld.roll, ld.bonusPart ? "#166534" : "#0f172a")}</div>
            <span>[${ld.roll}] ${ld.summary}</span>
          </div>
        `;
        }
        const chasmBtn = chasmAhead ? `<button id="btn-log-chasm" data-preview="chasm" class="btn-steel btn-sm btn-brass" ${chasmCheck.allowed ? "" : "disabled"} title="${chasmCheck.reason ?? `\u0412\u043B\u043E\u0436\u0438\u0442\u044C \u0414\u0435\u0442\u0430\u043B\u0438 \u0432 \u041E\u0431\u0440\u044B\u0432 (\u043A\u043B. ${chasmAhead.cell})`}">
            \u{1F9F1} \u041E\u0431\u0440\u044B\u0432 (${chasmAhead.invested}/${chasmAhead.cost})
          </button>` : "";
        const rocketBtn = st.basePos === 20 ? `<button id="btn-log-rocket" data-preview="rocket" class="btn-steel btn-sm btn-brass" ${rocketCheck.allowed ? "" : "disabled"} title="${rocketCheck.reason ?? "\u0417\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0420\u0430\u043A\u0435\u0442\u0443 (+1 \u0437\u0430 1 \u0414\u0435\u0442\u0430\u043B\u044C)"}">
              \u{1F680} \u0420\u0430\u043A\u0435\u0442\u0430 +1 (1\u0414) [${st.rocketFuel}/${ROCKET_FUEL_TARGET}]
            </button>` : "";
        let subPicker = "";
        if (this.chasmBuildOpen && chasmCheck.allowed && chasmCheck.chasm) {
          const ch = chasmCheck.chasm;
          const remaining = ch.cost - ch.invested;
          let btns = "";
          for (let amt = 1; amt <= chasmCheck.maxInvest; amt++) {
            const closes = amt >= remaining;
            btns += `<button class="btn-steel btn-sm ${closes ? "btn-brass" : "btn-teal"}" data-chasm-parts="${amt}">${closes ? `\u0423\u0431\u0440\u0430\u0442\u044C \u041E\u0431\u0440\u044B\u0432 + \u0428\u0430\u0433 (${amt}\u0414)` : `${amt} \u0414\u0435\u0442.`}</button>`;
          }
          subPicker = `
          <div class="sub-picker" style="border-color:#f97316">
            <span style="font-size:11px">\u041E\u0431\u0440\u044B\u0432 \u043A\u043B. ${ch.cell} (${ch.invested}/${ch.cost}, \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${remaining}\u0414):</span>
            ${btns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">\u041E\u0442\u043C\u0435\u043D\u0430</button>
          </div>
        `;
        }
        return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title">\u2699 \u0425\u043E\u0434 1: \u041B\u043E\u0433\u0438\u0441\u0442 \u2014 \u0428\u0430\u0433 2. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u041E\u0414\u041D\u041E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435</span>
            ${diceChip}
          </div>
          <div class="phase2-groups">
            <div class="action-row">
              ${chasmBtn}
              ${rocketBtn}
              <button id="btn-log-move1" data-preview="move1" class="btn-steel btn-sm btn-teal" ${m1.allowed ? "" : "disabled"} title="${m1.reason ?? `\u041F\u0440\u043E\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u0411\u0430\u0437\u0443 \u043D\u0430 \u043A\u043B. ${m1.targetPos} (\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E)`}">
                \u25B6 \u0415\u0445\u0430\u0442\u044C +1 (0\u0414)
              </button>
              <button id="btn-log-move2" data-preview="move2" class="btn-steel btn-sm btn-brass" ${m2.allowed ? "" : "disabled"} title="${m2.reason ?? `\u041F\u0440\u043E\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u0411\u0430\u0437\u0443 \u043D\u0430 \u043A\u043B. ${m2.targetPos} (1 \u0414\u0435\u0442\u0430\u043B\u044C)`}">
                \u{1F525} \u0415\u0445\u0430\u0442\u044C +2 (1\u0414)
              </button>
              <button id="btn-log-power" data-preview="power" class="btn-steel btn-sm btn-teal" ${pwr.allowed ? "" : "disabled"} title="${pwr.reason ?? `\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0434\u043E ${st.power + 1} (${pwr.cost} \u0414\u0435\u0442.)`}">
                \u{1F50B} \u0417\u0430\u0432\u043E\u0434 +1 (${pwr.cost}\u0414)
              </button>
              <button id="btn-log-stay" data-preview="stay" class="btn-steel btn-sm" ${canStay ? "" : "disabled"} title="${canStay ? "\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435: +1 \u0414\u0435\u0442\u0430\u043B\u044C" : "\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u0428\u0430\u0445\u0442\u0435 (\u043A\u043B. 20)"}">
                \u{1F527} \u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 (+1\u0414)
              </button>
              <button id="btn-log-back" data-preview="back" class="btn-steel btn-sm" ${canBack ? "" : "disabled"} title="${canBack ? "\u041E\u0442\u044A\u0435\u0445\u0430\u0442\u044C \u043D\u0430 -1 \u043A\u043B\u0435\u0442\u043A\u0443 \u0438 \u0432\u0437\u044F\u0442\u044C +2 \u0414\u0435\u0442\u0430\u043B\u0438" : "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043D\u0430 \u043A\u043B. 0 \u0438\u043B\u0438 \u0432 \u0428\u0430\u0445\u0442\u0435"}">
                \u{1F527} \u0421\u043F\u0443\u0441\u043A \u22121 (+2\u0414)
              </button>
            </div>
            ${subPicker}
          </div>
        </section>
      `;
      }
      if (st.activeRole === "defender" && st.subPhase === "defender_turn") {
        const canTurret = canDefenderBuyTurret(st);
        const canMine = canDefenderBuyMine(st);
        const canShoot = canDefenderShoot(st);
        const sapper = canDefenderSapper(st);
        const noBasicPossible = !canShoot && !sapper.allowed;
        const canEndTurn = st.defenderActionDone || noBasicPossible;
        const sapperLabel = sapper.mode === "free_new" ? "\u{1F527} \u0421\u0430\u043F\u0451\u0440: \u041D\u043E\u0432\u0430\u044F \u041C\u0438\u043D\u0430 (0\u0414)" : sapper.mode === "relocate_zone" || sapper.mode === "relocate_old_for_free" ? "\u{1F527} \u0421\u0430\u043F\u0451\u0440: \u041F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u041C\u0438\u043D\u0443 (0\u0414)" : "\u{1F527} \u0421\u0430\u043F\u0451\u0440 (0\u0414)";
        let subPicker = "";
        if (this.defenderMode.type === "buy_mine_pick_old") {
          const mineBtns = st.mines.map(
            (m) => `<button class="btn-steel btn-sm btn-brass" data-pick-old-mine="buy:${m.id}">\u041C\u0438\u043D\u0430 ${formatCoord(m.lane, m.pos)}</button>`
          ).join("");
          subPicker = `
          <div class="sub-picker">
            <span style="font-size:11px">\u041D\u0430 \u043F\u043E\u043B\u0435 \u0443\u0436\u0435 ${MAX_MINES} \u043C\u0438\u043D\u044B \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0440\u0443\u044E \u043C\u0438\u043D\u0443 \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 (1\u0414):</span>
            ${mineBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">\u041E\u0442\u043C\u0435\u043D\u0430</button>
          </div>
        `;
        } else if (this.defenderMode.type === "buy_mine_place" || this.defenderMode.type === "sapper_place") {
          const isBuy = this.defenderMode.type === "buy_mine_place";
          const coords = getEmptyBaseZoneCoords(st);
          const cellBtns = coords.map(
            (c) => `<button class="btn-steel btn-sm btn-teal" data-place-mine="${c.lane}:${c.pos}">${formatCoord(c.lane, c.pos)}</button>`
          ).join("");
          subPicker = `
          <div class="sub-picker" style="border-color:#22c55e">
            <span style="font-size:11px">${isBuy ? "\u041A\u0443\u0434\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u041C\u0438\u043D\u0443 (1\u0414)" : "\u0421\u0430\u043F\u0451\u0440 (0\u0414) \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0435\u0442\u043A\u0443"} (\u0438\u043B\u0438 \u043A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u043B\u0435):</span>
            ${cellBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">\u041E\u0442\u043C\u0435\u043D\u0430</button>
          </div>
        `;
        } else if (this.defenderMode.type === "sapper_pick_old") {
          const pool = getMinesInBaseZone(st).length > 0 ? getMinesInBaseZone(st) : st.mines;
          const mineBtns = pool.map(
            (m) => `<button class="btn-steel btn-sm btn-brass" data-pick-old-mine="sapper:${m.id}">\u041C\u0438\u043D\u0430 ${formatCoord(m.lane, m.pos)}</button>`
          ).join("");
          subPicker = `
          <div class="sub-picker">
            <span style="font-size:11px">\u0421\u0430\u043F\u0451\u0440 (0\u0414): \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u041C\u0438\u043D\u0443 \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438:</span>
            ${mineBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">\u041E\u0442\u043C\u0435\u043D\u0430</button>
          </div>
        `;
        } else if (this.defenderMode.type === "shoot_pick") {
          const bugs = getShootableBugs(st);
          const bugBtns = bugs.map((sw) => {
            const u = SWARM_UNITS[sw.kind];
            const hpTxt = sw.maxHp > 1 ? ` ${sw.hp}/${sw.maxHp}HP` : "";
            return `<button class="btn-steel btn-sm btn-danger" data-shoot-id="${sw.id}">${u.name}${hpTxt} (${formatCoord(sw.lane, sw.pos)})</button>`;
          }).join("");
          subPicker = `
          <div class="sub-picker" style="border-color:#38bdf8">
            <span style="font-size:11px">\u0412\u044B\u0441\u0442\u0440\u0435\u043B (\u22121 HP) \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0446\u0435\u043B\u044C (\u0438\u043B\u0438 \u043A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u0436\u0443\u043A\u0430 \u043D\u0430 \u043F\u043E\u043B\u0435):</span>
            ${bugBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">\u041E\u0442\u043C\u0435\u043D\u0430</button>
          </div>
        `;
        }
        return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#7dd3fc">\u{1F6E1} \u0425\u043E\u0434 2: \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A \u2014 \u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u0438 1 \u0431\u0430\u0437\u043E\u0432\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435</span>
            <button id="btn-end-defender" class="btn-steel btn-sm ${canEndTurn ? "btn-brass" : ""}" title="\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0445\u043E\u0434 \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044E \u0420\u043E\u044F">
              ${st.defenderActionDone ? "\u25B6 \u0414\u0430\u043B\u0435\u0435: \u0425\u043E\u0434 \u0420\u043E\u044F \u2192" : noBasicPossible ? "\u25B6 \u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0445\u043E\u0434 \u0420\u043E\u044E \u2192" : "\u25B6 \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0420\u043E\u044E \u2192"}
            </button>
          </div>
          <div class="phase2-groups">
            <div class="action-row">
              <span class="row-tag">\u041F\u043E\u043A\u0443\u043F\u043A\u0438:</span>
              <button id="btn-def-turret" class="btn-steel btn-sm btn-teal" ${canTurret ? "" : "disabled"} title="\u041A\u0443\u043F\u0438\u0442\u044C \u0422\u0443\u0440\u0435\u043B\u044C \u043D\u0430 \u0411\u0430\u0437\u0443 \u0437\u0430 1 \u0414\u0435\u0442\u0430\u043B\u044C (\u043C\u0430\u043A\u0441. ${MAX_TURRETS})">
                \u{1F6E1} \u0422\u0443\u0440\u0435\u043B\u044C (1\u0414) [${st.turrets}/${MAX_TURRETS}]
              </button>
              <button id="btn-def-mine" class="btn-steel btn-sm btn-brass" ${canMine ? "" : "disabled"} title="\u041A\u0443\u043F\u0438\u0442\u044C \u041C\u0438\u043D\u0443 \u0437\u0430 1 \u0414\u0435\u0442\u0430\u043B\u044C \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B (\u043C\u0430\u043A\u0441. ${MAX_MINES})">
                \u{1F4A3} \u041C\u0438\u043D\u0430 (1\u0414) [${st.mines.length}/${MAX_MINES}]
              </button>
              <span style="font-size:11px;color:#94a3b8;margin-left:4px">\u041E\u0431\u0449\u0438\u0435 \u0414\u0435\u0442\u0430\u043B\u0438: <b style="color:#fbbf24">${st.parts}</b></span>
            </div>
            <div class="action-row">
              <span class="row-tag">${st.defenderActionDone ? "\u2713 \u0421\u0434\u0435\u043B\u0430\u043D\u043E:" : "\u0411\u0430\u0437\u043E\u0432\u043E\u0435:"}</span>
              <button id="btn-def-shoot" class="btn-steel btn-sm btn-danger" ${canShoot ? "" : "disabled"} title="1 \u0443\u0440\u043E\u043D \u043B\u044E\u0431\u043E\u043C\u0443 \u0436\u0443\u043A\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0438\u043B\u0438 \u043D\u0430 \u0441\u0430\u043C\u043E\u0439 \u0411\u0430\u0437\u0435 (0 \u0414\u0435\u0442.)">
                \u{1F3AF} \u0412\u044B\u0441\u0442\u0440\u0435\u043B (0\u0414)
              </button>
              <button id="btn-def-sapper" class="btn-steel btn-sm btn-teal" ${sapper.allowed ? "" : "disabled"} title="${sapper.reason ?? "\u041F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u0442\u044C 1 \u041C\u0438\u043D\u0443 \u0432 \u0417\u043E\u043D\u0435 \u0411\u0430\u0437\u044B \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0437\u0430 0 \u0414\u0435\u0442. \u043F\u0440\u0438 0 \u043C\u0438\u043D \u0432 \u0437\u043E\u043D\u0435"}">
                ${sapperLabel}
              </button>
            </div>
            ${subPicker}
          </div>
        </section>
      `;
      }
      if (st.activeRole === "overseer" && st.subPhase === "overseer_spawn") {
        const spCell = getSpawnPointCell(st.basePos);
        const unitRows = SWARM_KINDS_ORDER.map((kind) => {
          const u = SWARM_UNITS[kind];
          const ok = canOverseerSpawn(st, kind);
          return `
          <div class="spawn-unit-pill">
            <span class="spawn-unit-name" title="${u.desc}"><b>${u.name}</b> (${u.cost}\u0411)</span>
            <button class="btn-steel btn-sm btn-swarm" data-spawn="${kind}:0" data-preview="spawn_l" ${ok ? "" : "disabled"}>\u041B${spCell}</button>
            <button class="btn-steel btn-sm btn-swarm" data-spawn="${kind}:1" data-preview="spawn_r" ${ok ? "" : "disabled"}>\u041F${spCell}</button>
          </div>
        `;
        }).join("");
        return `
        <section class="command-dock steel-plate hud-interactive swarm-dock">
          <div class="hazard-bar swarm-hazard"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#e9d5ff">\u{1F982} \u0425\u043E\u0434 3: \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F \u2014 \u0412\u044B\u043F\u0443\u0441\u043A \u0436\u0443\u043A\u043E\u0432 (${st.spawnsThisTurn}/${MAX_SPAWNS_PER_TURN})</span>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="round-badge" style="border-color:#a855f7;color:#f5d0fe">\u{1F9EC} \u0411\u0438\u043E: ${st.biomass}/${MAX_BIOMASS}</span>
              <button id="btn-over-to-move" class="btn-steel btn-sm btn-brass">\u25B6 \u0414\u0430\u043B\u0435\u0435: \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u2192</button>
            </div>
          </div>
          <div class="spawn-row">
            ${unitRows}
          </div>
        </section>
      `;
      }
      if (st.activeRole === "overseer" && st.subPhase === "overseer_move") {
        const unmoved = st.swarms.filter((s) => !s.movedThisTurn);
        const canRush = canOverseerRush(st);
        const bugBtns = unmoved.map((sw) => {
          const u = SWARM_UNITS[sw.kind];
          const hpTxt = sw.maxHp > 1 ? ` ${sw.hp}/${sw.maxHp}HP` : "";
          return `<button class="btn-steel btn-sm btn-swarm" data-move-bug="${sw.id}" title="\u0414\u0432\u0438\u043D\u0443\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u043C (+${u.speed} \u043A\u043B.)">${u.shortName}${hpTxt} ${formatCoord(sw.lane, sw.pos)}</button>`;
        }).join("");
        return `
        <section class="command-dock steel-plate hud-interactive swarm-dock">
          <div class="hazard-bar swarm-hazard"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#e9d5ff">\u{1F982} \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F \u2014 \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0436\u0443\u043A\u043E\u0432 (${st.swarms.length - unmoved.length}/${st.swarms.length})</span>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <button id="btn-over-move-all" class="btn-steel btn-sm btn-teal" ${unmoved.length === 0 ? "disabled" : ""}>
                \u{1F982} \u0414\u0432\u0438\u0433\u0430\u0442\u044C \u0432\u0441\u0435\u0445 (${unmoved.length})
              </button>
              <button id="btn-over-rush" class="btn-steel btn-sm btn-danger" ${canRush ? "" : "disabled"} title="\u0417\u0430 ${SWARM_RUSH_COST} \u0411\u0438\u043E (1 \u0440\u0430\u0437 \u0437\u0430 \u0445\u043E\u0434): \u0412\u0421\u0415 \u0436\u0443\u043A\u0438 \u0434\u0435\u043B\u0430\u044E\u0442 +1 \u0448\u0430\u0433 \u0432\u0432\u0435\u0440\u0445">
                \u26A1 \u0420\u044B\u0432\u043E\u043A \u0420\u043E\u044F (${SWARM_RUSH_COST}\u0411)
              </button>
              <button id="btn-over-attack" class="btn-steel btn-sm btn-brass">
                \u25B6 \u0414\u0430\u043B\u0435\u0435: \u0410\u0442\u0430\u043A\u0430 \u2192
              </button>
            </div>
          </div>
          <div class="action-row">
            ${unmoved.length > 0 ? `<span class="row-tag">\u041F\u043E\u0440\u044F\u0434\u043E\u043A:</span>${bugBtns}` : `<span class="cmd-sub">${st.swarms.length === 0 ? "\u041D\u0430 \u043F\u043E\u043B\u0435 \u043D\u0435\u0442 \u0436\u0443\u043A\u043E\u0432. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0414\u0430\u043B\u0435\u0435: \u0410\u0442\u0430\u043A\u0430\xBB \u0434\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0440\u0430\u0443\u043D\u0434\u0430." : "\u0412\u0441\u0435 \u0436\u0443\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0432\u0438\u043D\u0443\u0442\u044B. \u041C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \xAB\u0420\u044B\u0432\u043E\u043A \u0420\u043E\u044F\xBB (3 \u0411\u0438\u043E) \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0410\u0442\u0430\u043A\u0435."}</span>`}
          </div>
        </section>
      `;
      }
      return `
      <section class="command-dock steel-plate hud-interactive swarm-dock">
        <div class="hazard-bar swarm-hazard"></div>
        <div class="cmd-header">
          <span class="cmd-title" style="color:#fca5a5">\u{1F4A5} \u0410\u0442\u0430\u043A\u0430 \u0420\u043E\u044F \u043F\u043E \u0411\u0430\u0437\u0435 (\u043A\u043B. ${st.basePos})</span>
          <button id="btn-speedup" class="btn-steel btn-sm btn-brass">\u23E9 \u0423\u0441\u043A\u043E\u0440\u0438\u0442\u044C</button>
        </div>
        <div class="cmd-sub">\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0442\u0440\u0435\u043B\u044F\u044E\u0442 \u041F\u043B\u0435\u0432\u0430\u043A\u0438 \u0438\u0437 \u0417\u043E\u043D\u044B \u0411\u0430\u0437\u044B, \u0437\u0430\u0442\u0435\u043C \u0431\u044C\u044E\u0442 \u0420\u043E\u0435\u0432\u0438\u043A\u0438 \u0438 \u0411\u0435\u0433\u0435\u043C\u043E\u0442\u044B \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435 \u0411\u0430\u0437\u044B...</div>
      </section>
    `;
    }
    renderTitleOverlay() {
      return `
      <div class="modal-backdrop">
        <div class="title-card steel-plate">
          <div class="hazard-bar"></div>
          <div class="title-hero">
            <img src="assets/sprites/engineer_1.png" alt="\u041B\u043E\u0433\u0438\u0441\u0442" />
            <div>
              <h1 class="title-h1">\u0421\u0415\u041A\u0422\u041E\u0420 20</h1>
              <p class="title-sub">\u0412\u044B\u0436\u0438\u0432\u0430\u043D\u0438\u0435 2 \u043F\u0440\u043E\u0442\u0438\u0432 1 \u2022 \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B \u043F\u0440\u043E\u0442\u0438\u0432 \u0420\u043E\u044F \u2022 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u00AB\u041F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u044F\u00BB</p>
            </div>
            <img src="assets/sprites/swarm_brute.png" alt="\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F" />
          </div>
          <div class="title-summary">
            <p style="margin:0 0 6px 0"><b>\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B (\u041B\u043E\u0433\u0438\u0441\u0442 + \u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A):</b> \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043E\u0431\u0449\u0443\u044E \u0411\u0430\u0437\u0443 \u043E\u0442 \u043A\u043B. 2 \u0434\u043E <b>\u0428\u0430\u0445\u0442\u044B (\u043A\u043B. 20)</b> \u0441\u043A\u0432\u043E\u0437\u044C <b>3 \u041E\u0431\u0440\u044B\u0432\u0430</b> (\u043A\u043B. 7, 12, 17), \u0434\u0435\u0440\u0436\u0438\u0442\u0435 <b>\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C 4+</b> \u0438 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 <b>\u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0443 \u0420\u0430\u043A\u0435\u0442\u044B 4/4</b> \u043D\u0435 \u043F\u043E\u0437\u0436\u0435 <b>${MAX_ROUNDS}-\u0433\u043E \u0440\u0430\u0443\u043D\u0434\u0430</b>!</p>
            <p style="margin:0"><b>\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F:</b> \u043A\u043E\u043F\u0438\u0442\u0435 \u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0443, \u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435 <b>\u0420\u043E\u0435\u0432\u0438\u043A\u043E\u0432</b>, <b>\u041F\u043B\u0435\u0432\u0430\u043A</b> \u0438 <b>\u0411\u0435\u0433\u0435\u043C\u043E\u0442\u043E\u0432</b>, \u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0439\u0442\u0435 \u041C\u0438\u043D\u044B \u0438 \u0422\u0443\u0440\u0435\u043B\u0438 \u2014 \u043E\u0442\u043A\u0430\u0442\u0438\u0442\u0435 \u0411\u0430\u0437\u0443 <b>\u043D\u0438\u0436\u0435 \u043A\u043B. 0</b> \u0418\u041B\u0418 \u043F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0432\u0441\u0435 <b>${MAX_ROUNDS} \u0440\u0430\u0443\u043D\u0434\u043E\u0432</b>!</p>
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button id="btn-start-game" class="btn-steel btn-brass" style="padding:11px 28px;font-size:15px">
              \u{1F680} \u041D\u0410\u0427\u0410\u0422\u042C \u041F\u0410\u0420\u0422\u0418\u042E
            </button>
            <button id="btn-title-roles" class="btn-steel btn-teal" style="padding:11px 18px;font-size:14px">
              \u{1F4CB} \u041F\u0410\u041C\u042F\u0422\u041A\u0418 \u0420\u041E\u041B\u0415\u0419
            </button>
            <button id="btn-title-rules" class="btn-steel" style="padding:11px 18px;font-size:14px">
              \u2753 \u041F\u0420\u0410\u0412\u0418\u041B\u0410 \u0418\u0413\u0420\u042B
            </button>
          </div>
          <div class="hazard-bar"></div>
        </div>
      </div>
    `;
    }
    renderGameOverModal(st) {
      const res = st.result;
      const engWin = res.winner === "engineers";
      return `
      <div class="modal-backdrop">
        <div class="title-card steel-plate">
          <div class="hazard-bar ${engWin ? "" : "swarm-hazard"}"></div>
          <h2 class="title-h1" style="font-size:26px;color:${engWin ? "#4ade80" : "#f87171"}">${res.title}</h2>
          <p class="title-sub" style="font-size:13.5px;color:#f1f5f9">${res.reason}</p>
          <div class="round-badge" style="align-self:center">\u0424\u0438\u043D\u0430\u043B \u043D\u0430 \u0440\u0430\u0443\u043D\u0434\u0435: ${st.round} / ${MAX_ROUNDS} \u2022 \u0417\u0430\u043F\u0440\u0430\u0432\u043A\u0430: ${st.rocketFuel}/${ROCKET_FUEL_TARGET}</div>
          <div class="title-summary" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div>
              <b style="color:#fbbf24">\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u044B (\u0411\u0430\u0437\u0430)</b><br/>
              \u041F\u043E\u0437\u0438\u0446\u0438\u044F: \u043A\u043B. ${st.basePos}/20<br/>
              \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C: ${st.power}/6<br/>
              \u0414\u0435\u0442\u0430\u043B\u0438: <b>${st.parts}</b> \u2022 \u0422\u0443\u0440\u0435\u043B\u0438: ${st.turrets}/${MAX_TURRETS}
            </div>
            <div>
              <b style="color:#d8b4fe">\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0420\u043E\u044F</b><br/>
              \u0411\u0438\u043E\u043C\u0430\u0441\u0441\u0430: ${st.biomass}/${MAX_BIOMASS}<br/>
              \u0416\u0443\u043A\u043E\u0432 \u043D\u0430 \u043F\u043E\u043B\u0435: ${st.swarms.length}<br/>
              \u041C\u0438\u043D \u043D\u0430 \u043F\u043E\u043B\u0435: ${st.mines.length}/${MAX_MINES}
            </div>
          </div>
          <div style="display:flex;gap:12px;justify-content:center">
            <button id="btn-play-again" class="btn-steel btn-brass" style="padding:11px 24px;font-size:14px">
              \u21BB \u0421\u042B\u0413\u0420\u0410\u0422\u042C \u0415\u0429\u0401 \u0420\u0410\u0417
            </button>
          </div>
        </div>
      </div>
    `;
    }
    renderRulesModal() {
      return `
      <div class="modal-backdrop" id="rules-backdrop">
        <div class="modal-card steel-plate">
          <div class="cmd-header">
            <span class="cmd-title" style="font-size:15.5px">\u{1F4D6} \u041F\u0420\u0410\u0412\u0418\u041B\u0410: \xAB\u0421\u0415\u041A\u0422\u041E\u0420 20\xBB \u2022 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \xAB\u041F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u044F\xBB</span>
            <button id="btn-close-rules" class="btn-steel btn-sm btn-brass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u2715</button>
          </div>
          <div class="modal-scroll">${RULES_HTML}</div>
        </div>
      </div>
    `;
    }
    renderRoleCardsModal(st) {
      const roles = ["logist", "defender", "overseer"];
      const card = ROLE_HINT_CARDS[this.selectedHintRole];
      const tabsHtml = roles.map((r) => {
        const c = ROLE_HINT_CARDS[r];
        const isSel = r === this.selectedHintRole;
        const isLive = st.screen === "playing" && st.activeRole === r;
        return `
          <button class="role-tab-btn tab-${r} ${isSel ? "active" : ""}" data-hint-role="${r}">
            ${isLive ? '<span class="role-live-dot"></span>' : ""}
            <span>${c.icon} ${c.shortLabel}</span>
          </button>
        `;
      }).join("");
      const sectionsHtml = card.sections.map(
        (sec) => `
        <div>
          <div class="role-hint-sec-title">${sec.heading}</div>
          <ul class="role-hint-list">
            ${sec.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      `
      ).join("");
      const activeBadge = st.screen === "playing" && st.activeRole === card.id ? `<span class="turn-tag ${card.id === "defender" ? "p2" : card.id === "overseer" ? "swarm-tag" : ""}">\u0421\u0415\u0419\u0427\u0410\u0421 \u0425\u041E\u0414\u0418\u0422</span>` : "";
      return `
      <div class="modal-backdrop" id="role-cards-backdrop">
        <div class="modal-card steel-plate">
          <div class="cmd-header">
            <span class="cmd-title" style="font-size:15.5px">\u{1F4CB} \u041F\u0410\u041C\u042F\u0422\u041A\u0410 \u0423\u0427\u0410\u0421\u0422\u041D\u0418\u041A\u0410 \u2014 \xAB\u0421\u0415\u041A\u0422\u041E\u0420 20\xBB \u2022 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \xAB\u041F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u044F\xBB</span>
            <button id="btn-close-role-cards" class="btn-steel btn-sm btn-brass">\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u2715</button>
          </div>
          <div class="role-modal-tabs">${tabsHtml}</div>
          <div class="modal-scroll">
            <div class="role-modal-sheet accent-${card.accent}">
              <div class="role-modal-header">
                <div>
                  <div class="role-modal-title">${card.icon} ${card.title}</div>
                  <div class="role-modal-sub">${card.subtitle}</div>
                </div>
                ${activeBadge}
              </div>
              <div class="role-hint-goal"><b>\u0426\u0435\u043B\u044C:</b> ${card.goal}</div>
              ${sectionsHtml}
              <div class="role-hint-tip">\u{1F4A1} <b>\u0421\u043E\u0432\u0435\u0442:</b> ${card.tip}</div>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    bindEvents() {
      const on = (id, fn) => {
        document.getElementById(id)?.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.play("sfx_click", 0.45);
          fn();
        });
      };
      on("btn-start-game", () => this.engine.startNewGame());
      on("btn-play-again", () => this.engine.startNewGame());
      on("btn-restart-top", () => this.engine.startNewGame());
      on("btn-title-rules", () => this.toggleRules());
      on("btn-title-roles", () => this.toggleRoleCards("logist"));
      on("btn-rules", () => this.toggleRules());
      on("btn-close-rules", () => this.toggleRules());
      on("btn-role-cards", () => this.toggleRoleCards());
      on("btn-close-role-cards", () => this.toggleRoleCards());
      on("btn-hint-expand", () => this.toggleRoleCards(this.selectedHintRole));
      on("btn-hint-collapse", () => {
        this.hintCollapsed = !this.hintCollapsed;
        this.render();
      });
      document.querySelectorAll("[data-hint-role]").forEach((el) => {
        el.addEventListener("click", () => {
          const r = el.dataset.hintRole;
          if (!r) return;
          this.audio.unlockAndStartBgm();
          this.audio.play("sfx_click", 0.35);
          this.selectedHintRole = r;
          this.hintCollapsed = false;
          this.render();
        });
      });
      document.getElementById("rules-backdrop")?.addEventListener("click", (e) => {
        if (e.target.id === "rules-backdrop") {
          this.toggleRules();
        }
      });
      document.getElementById("role-cards-backdrop")?.addEventListener("click", (e) => {
        if (e.target.id === "role-cards-backdrop") {
          this.toggleRoleCards();
        }
      });
      on("btn-mute", () => {
        const m = this.audio.toggleMute();
        this.onMuteChanged(m);
        this.render();
      });
      on("btn-overview", () => {
        this.scene.toggleOverview();
        this.render();
      });
      on("btn-roll-dice", () => this.triggerDiceRoll());
      on("btn-log-move1", () => this.engine.doLogistMove1());
      on("btn-log-move2", () => this.engine.doLogistMove2());
      on("btn-log-power", () => this.engine.doLogistUpgradePower());
      on("btn-log-stay", () => this.engine.doLogistDismantleStay());
      on("btn-log-back", () => this.engine.doLogistDismantleBack());
      on("btn-log-rocket", () => this.engine.doLogistFuelRocket());
      on("btn-log-chasm", () => {
        const check = canLogistInvestChasm(this.engine.state);
        if (!check.allowed) return;
        if (check.maxInvest === 1) {
          this.engine.doLogistInvestChasm(1);
        } else {
          this.chasmBuildOpen = !this.chasmBuildOpen;
          this.render();
        }
      });
      document.querySelectorAll("[data-chasm-parts]").forEach((el) => {
        el.addEventListener("click", () => {
          const amt = Number(el.dataset.chasmParts || "1");
          this.audio.play("sfx_click", 0.45);
          this.engine.doLogistInvestChasm(amt);
        });
      });
      on("btn-def-turret", () => this.engine.doDefenderBuyTurret());
      on("btn-def-mine", () => {
        const st = this.engine.state;
        if (!canDefenderBuyMine(st)) return;
        if (st.mines.length >= MAX_MINES) {
          this.defenderMode = this.defenderMode.type === "buy_mine_pick_old" ? { type: "none" } : { type: "buy_mine_pick_old" };
        } else {
          this.defenderMode = this.defenderMode.type === "buy_mine_place" ? { type: "none" } : { type: "buy_mine_place" };
        }
        this.syncScenePickMode();
        this.render();
      });
      on("btn-def-shoot", () => {
        if (!canDefenderShoot(this.engine.state)) return;
        const bugs = getShootableBugs(this.engine.state);
        if (bugs.length === 1) {
          this.engine.doDefenderShoot(bugs[0].id);
          return;
        }
        this.defenderMode = this.defenderMode.type === "shoot_pick" ? { type: "none" } : { type: "shoot_pick" };
        this.syncScenePickMode();
        this.render();
      });
      on("btn-def-sapper", () => {
        const check = canDefenderSapper(this.engine.state);
        if (!check.allowed) return;
        if (check.mode === "free_new") {
          this.defenderMode = this.defenderMode.type === "sapper_place" ? { type: "none" } : { type: "sapper_place" };
        } else {
          const pool = check.mode === "relocate_zone" ? getMinesInBaseZone(this.engine.state) : this.engine.state.mines;
          if (pool.length === 1) {
            this.defenderMode = { type: "sapper_place", relocateMineId: pool[0].id };
          } else {
            this.defenderMode = this.defenderMode.type === "sapper_pick_old" ? { type: "none" } : { type: "sapper_pick_old" };
          }
        }
        this.syncScenePickMode();
        this.render();
      });
      on("btn-end-defender", () => this.engine.finishDefenderTurn());
      on("btn-cancel-sub", () => {
        this.chasmBuildOpen = false;
        this.defenderMode = { type: "none" };
        this.syncScenePickMode();
        this.render();
      });
      document.querySelectorAll("[data-pick-old-mine]").forEach((el) => {
        el.addEventListener("click", () => {
          const [kind, idStr] = (el.dataset.pickOldMine || "").split(":");
          const id = Number(idStr);
          this.audio.play("sfx_click", 0.45);
          this.defenderMode = kind === "buy" ? { type: "buy_mine_place", relocateMineId: id } : { type: "sapper_place", relocateMineId: id };
          this.syncScenePickMode();
          this.render();
        });
      });
      document.querySelectorAll("[data-place-mine]").forEach((el) => {
        el.addEventListener("click", () => {
          const [laneStr, posStr] = (el.dataset.placeMine || "").split(":");
          const lane = Number(laneStr);
          const pos = Number(posStr);
          this.audio.play("sfx_click", 0.45);
          if (this.defenderMode.type === "buy_mine_place") {
            this.engine.doDefenderBuyMine(lane, pos, this.defenderMode.relocateMineId);
          } else if (this.defenderMode.type === "sapper_place") {
            this.engine.doDefenderSapper(lane, pos, this.defenderMode.relocateMineId);
          }
        });
      });
      document.querySelectorAll("[data-shoot-id]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = Number(el.dataset.shootId || "0");
          this.audio.play("sfx_click", 0.45);
          this.engine.doDefenderShoot(id);
        });
      });
      document.querySelectorAll("[data-spawn]").forEach((el) => {
        el.addEventListener("click", () => {
          const [kind, laneStr] = (el.dataset.spawn || "").split(":");
          this.audio.play("sfx_click", 0.45);
          this.engine.doOverseerSpawn(kind, Number(laneStr));
        });
      });
      on("btn-over-to-move", () => this.engine.finishOverseerSpawn());
      on("btn-over-move-all", () => this.engine.doOverseerMoveAll());
      on("btn-over-rush", () => this.engine.doOverseerRush());
      on("btn-over-attack", () => this.engine.startOverseerAttack());
      on("btn-speedup", () => this.engine.speedUpPending());
      document.querySelectorAll("[data-move-bug]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = Number(el.dataset.moveBug || "0");
          this.audio.play("sfx_click", 0.4);
          this.engine.doOverseerMoveBug(id);
        });
      });
      document.querySelectorAll("[data-preview]").forEach((el) => {
        const act = el.dataset.preview || "none";
        el.addEventListener("mouseenter", () => this.scene.setPreviewAction(act));
        el.addEventListener("focus", () => this.scene.setPreviewAction(act));
        el.addEventListener("mouseleave", () => this.scene.setPreviewAction("none"));
        el.addEventListener("blur", () => this.scene.setPreviewAction("none"));
      });
      document.querySelectorAll("[data-radar-cell]").forEach((el) => {
        el.addEventListener("click", () => {
          const cell = Number(el.dataset.radarCell || "0");
          this.audio.play("sfx_click", 0.35);
          this.scene.focusCell(cell);
          this.render();
        });
      });
    }
  };

  // src/platform.ts
  var memoryFallback = /* @__PURE__ */ new Map();
  var DEFAULT_PREFS = {
    muted: false,
    launches: 0,
    explosions: 0
  };
  async function loadPrefs() {
    try {
      if (window.pillowfort?.storage) {
        const val = await Promise.race([
          window.pillowfort.storage.get("sektor20_prefs", DEFAULT_PREFS),
          new Promise((resolve) => setTimeout(() => resolve(null), 500))
        ]);
        if (val && typeof val === "object") {
          return { ...DEFAULT_PREFS, ...val };
        }
      } else {
        try {
          const raw = window.localStorage.getItem("sektor20_prefs");
          if (raw) {
            return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
          }
        } catch {
          const mem = memoryFallback.get("sektor20_prefs");
          if (mem) return { ...DEFAULT_PREFS, ...mem };
        }
      }
    } catch {
    }
    return { ...DEFAULT_PREFS };
  }
  async function savePrefs(prefs) {
    memoryFallback.set("sektor20_prefs", prefs);
    try {
      if (window.pillowfort?.storage) {
        await window.pillowfort.storage.set("sektor20_prefs", prefs);
      } else {
        try {
          window.localStorage.setItem("sektor20_prefs", JSON.stringify(prefs));
        } catch {
        }
      }
    } catch {
    }
  }

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function bootstrap() {
    const prefs = await loadPrefs();
    const engine = new GameEngine();
    const audio = new AudioManager();
    const boardScene = new BoardScene();
    const hudHost = document.getElementById("hud-overlay");
    if (!hudHost) throw new Error("Missing #hud-overlay");
    let hud = null;
    let paused = false;
    boardScene.initDeps(engine, audio, () => {
      audio.bind(boardScene.sound, prefs.muted);
      hud?.render();
    });
    const phaserConfig = {
      type: import_phaser2.default.AUTO,
      parent: "phaser-host",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0d1013",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.CENTER_BOTH
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [boardScene]
    };
    const phaserGame = new import_phaser2.default.Game(phaserConfig);
    hud = new HudController(hudHost, engine, audio, boardScene, (muted) => {
      prefs.muted = muted;
      void savePrefs(prefs);
    });
    engine.on("stateChanged", () => {
      const st = engine.state;
      if (st.screen === "gameover" && st.result) {
        if (st.result.winner === "engineers") prefs.launches += 1;
        else prefs.explosions += 1;
        void savePrefs(prefs);
      }
      syncWindowGameHandle();
    });
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyM") {
        const m = audio.toggleMute();
        prefs.muted = m;
        void savePrefs(prefs);
        hud?.render();
        return;
      }
      if (e.code === "KeyH" || e.key === "?") {
        hud?.toggleRules();
        return;
      }
      if (e.code === "KeyP") {
        hud?.toggleRoleCards();
        return;
      }
      if (e.code === "KeyO") {
        boardScene.toggleOverview();
        hud?.render();
        return;
      }
      if (e.code === "Space" || e.code === "Enter") {
        const st = engine.state;
        if (st.screen === "title") {
          audio.unlockAndStartBgm();
          engine.startNewGame();
          return;
        }
        if (st.screen === "playing") {
          if (st.activeRole === "logist" && st.subPhase === "logist_dice") {
            e.preventDefault();
            hud?.triggerDiceRoll();
          } else if (st.activeRole === "overseer" && st.subPhase === "overseer_attack") {
            e.preventDefault();
            engine.speedUpPending();
          }
        }
        return;
      }
      if (engine.state.screen === "playing" && engine.state.activeRole === "logist" && engine.state.subPhase === "logist_action") {
        if (e.key === "1") engine.doLogistMove1();
        else if (e.key === "2") engine.doLogistMove2();
        else if (e.key === "3") engine.doLogistUpgradePower();
        else if (e.key === "4") engine.doLogistDismantleStay();
        else if (e.key === "5") engine.doLogistDismantleBack();
      }
    });
    window.addEventListener(
      "pointerdown",
      () => {
        audio.unlockAndStartBgm();
      },
      { once: true }
    );
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        hud?.render();
      });
    }
    function syncWindowGameHandle() {
      const st = engine.state;
      window.game = {
        state: {
          screen: st.screen,
          score: st.basePos + st.rocketFuel * 5,
          lives: st.power + st.turrets,
          player: {
            role: st.activeRole,
            pos: st.basePos,
            power: st.power,
            parts: st.parts,
            turrets: st.turrets
          },
          round: st.round,
          activeRole: st.activeRole,
          subPhase: st.subPhase,
          basePos: st.basePos,
          power: st.power,
          parts: st.parts,
          turrets: st.turrets,
          rocketFuel: st.rocketFuel,
          biomass: st.biomass,
          chasms: st.chasms.map((c) => ({ ...c })),
          mines: st.mines.map((m) => ({ ...m })),
          swarms: st.swarms.map((s) => ({ ...s })),
          result: st.result ? { ...st.result } : null
        },
        sim(seconds) {
          const steps = Math.max(1, Math.ceil(seconds / 0.05));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            engine.stepTime(dt);
            if (boardScene.scene.isActive()) {
              boardScene.simUpdate(dt);
            }
          }
        },
        pause() {
          paused = true;
          phaserGame.loop.sleep();
        },
        resume() {
          if (!paused) return;
          paused = false;
          phaserGame.loop.wake();
        },
        rollDice(forcedRoll) {
          hud?.triggerDiceRoll(forcedRoll);
        },
        startGame() {
          engine.startNewGame();
        }
      };
    }
    syncWindowGameHandle();
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVpueGtBZS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9ydWxlcy50cyIsICIuLi9zcmMvZW5naW5lLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvYm9hcmRTY2VuZS50cyIsICIuLi9zcmMvdWkudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lRW5naW5lIH0gZnJvbSAnLi9lbmdpbmUnO1xuaW1wb3J0IHsgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBCb2FyZFNjZW5lIH0gZnJvbSAnLi9ib2FyZFNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IGxvYWRQcmVmcywgc2F2ZVByZWZzIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIGFueSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3QgcHJlZnMgPSBhd2FpdCBsb2FkUHJlZnMoKTtcbiAgY29uc3QgZW5naW5lID0gbmV3IEdhbWVFbmdpbmUoKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9NYW5hZ2VyKCk7XG4gIGNvbnN0IGJvYXJkU2NlbmUgPSBuZXcgQm9hcmRTY2VuZSgpO1xuXG4gIGNvbnN0IGh1ZEhvc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW92ZXJsYXknKTtcbiAgaWYgKCFodWRIb3N0KSB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI2h1ZC1vdmVybGF5Jyk7XG5cbiAgbGV0IGh1ZDogSHVkQ29udHJvbGxlciB8IG51bGwgPSBudWxsO1xuICBsZXQgcGF1c2VkID0gZmFsc2U7XG5cbiAgYm9hcmRTY2VuZS5pbml0RGVwcyhlbmdpbmUsIGF1ZGlvLCAoKSA9PiB7XG4gICAgYXVkaW8uYmluZChib2FyZFNjZW5lLnNvdW5kLCBwcmVmcy5tdXRlZCk7XG4gICAgaHVkPy5yZW5kZXIoKTtcbiAgfSk7XG5cbiAgY29uc3QgcGhhc2VyQ29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ3BoYXNlci1ob3N0JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzBkMTAxMycsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuQ0VOVEVSX0JPVEgsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgICB9LFxuICAgIHNjZW5lOiBbYm9hcmRTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShwaGFzZXJDb25maWcpO1xuXG4gIGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKGh1ZEhvc3QsIGVuZ2luZSwgYXVkaW8sIGJvYXJkU2NlbmUsIChtdXRlZCkgPT4ge1xuICAgIHByZWZzLm11dGVkID0gbXV0ZWQ7XG4gICAgdm9pZCBzYXZlUHJlZnMocHJlZnMpO1xuICB9KTtcblxuICBlbmdpbmUub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHtcbiAgICBjb25zdCBzdCA9IGVuZ2luZS5zdGF0ZTtcbiAgICBpZiAoc3Quc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHN0LnJlc3VsdCkge1xuICAgICAgaWYgKHN0LnJlc3VsdC53aW5uZXIgPT09ICdlbmdpbmVlcnMnKSBwcmVmcy5sYXVuY2hlcyArPSAxO1xuICAgICAgZWxzZSBwcmVmcy5leHBsb3Npb25zICs9IDE7XG4gICAgICB2b2lkIHNhdmVQcmVmcyhwcmVmcyk7XG4gICAgfVxuICAgIHN5bmNXaW5kb3dHYW1lSGFuZGxlKCk7XG4gIH0pO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleU0nKSB7XG4gICAgICBjb25zdCBtID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgcHJlZnMubXV0ZWQgPSBtO1xuICAgICAgdm9pZCBzYXZlUHJlZnMocHJlZnMpO1xuICAgICAgaHVkPy5yZW5kZXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleUgnIHx8IGUua2V5ID09PSAnPycpIHtcbiAgICAgIGh1ZD8udG9nZ2xlUnVsZXMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKGUuY29kZSA9PT0gJ0tleVAnKSB7XG4gICAgICBodWQ/LnRvZ2dsZVJvbGVDYXJkcygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoZS5jb2RlID09PSAnS2V5TycpIHtcbiAgICAgIGJvYXJkU2NlbmUudG9nZ2xlT3ZlcnZpZXcoKTtcbiAgICAgIGh1ZD8ucmVuZGVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSB7XG4gICAgICBjb25zdCBzdCA9IGVuZ2luZS5zdGF0ZTtcbiAgICAgIGlmIChzdC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgZW5naW5lLnN0YXJ0TmV3R2FtZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoc3Quc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKHN0LmFjdGl2ZVJvbGUgPT09ICdsb2dpc3QnICYmIHN0LnN1YlBoYXNlID09PSAnbG9naXN0X2RpY2UnKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIGh1ZD8udHJpZ2dlckRpY2VSb2xsKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc3QuYWN0aXZlUm9sZSA9PT0gJ292ZXJzZWVyJyAmJiBzdC5zdWJQaGFzZSA9PT0gJ292ZXJzZWVyX2F0dGFjaycpIHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgZW5naW5lLnNwZWVkVXBQZW5kaW5nKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgZW5naW5lLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICBlbmdpbmUuc3RhdGUuYWN0aXZlUm9sZSA9PT0gJ2xvZ2lzdCcgJiZcbiAgICAgIGVuZ2luZS5zdGF0ZS5zdWJQaGFzZSA9PT0gJ2xvZ2lzdF9hY3Rpb24nXG4gICAgKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJykgZW5naW5lLmRvTG9naXN0TW92ZTEoKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMicpIGVuZ2luZS5kb0xvZ2lzdE1vdmUyKCk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzMnKSBlbmdpbmUuZG9Mb2dpc3RVcGdyYWRlUG93ZXIoKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNCcpIGVuZ2luZS5kb0xvZ2lzdERpc21hbnRsZVN0YXkoKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNScpIGVuZ2luZS5kb0xvZ2lzdERpc21hbnRsZUJhY2soKTtcbiAgICB9XG4gIH0pO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICAgICdwb2ludGVyZG93bicsXG4gICAgKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB9LFxuICAgIHsgb25jZTogdHJ1ZSB9XG4gICk7XG5cbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdm9pZCBkb2N1bWVudC5mb250cy5yZWFkeS50aGVuKCgpID0+IHtcbiAgICAgIGh1ZD8ucmVuZGVyKCk7XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jV2luZG93R2FtZUhhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IGVuZ2luZS5zdGF0ZTtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogc3Quc2NyZWVuLFxuICAgICAgICBzY29yZTogc3QuYmFzZVBvcyArIHN0LnJvY2tldEZ1ZWwgKiA1LFxuICAgICAgICBsaXZlczogc3QucG93ZXIgKyBzdC50dXJyZXRzLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICByb2xlOiBzdC5hY3RpdmVSb2xlLFxuICAgICAgICAgIHBvczogc3QuYmFzZVBvcyxcbiAgICAgICAgICBwb3dlcjogc3QucG93ZXIsXG4gICAgICAgICAgcGFydHM6IHN0LnBhcnRzLFxuICAgICAgICAgIHR1cnJldHM6IHN0LnR1cnJldHMsXG4gICAgICAgIH0sXG4gICAgICAgIHJvdW5kOiBzdC5yb3VuZCxcbiAgICAgICAgYWN0aXZlUm9sZTogc3QuYWN0aXZlUm9sZSxcbiAgICAgICAgc3ViUGhhc2U6IHN0LnN1YlBoYXNlLFxuICAgICAgICBiYXNlUG9zOiBzdC5iYXNlUG9zLFxuICAgICAgICBwb3dlcjogc3QucG93ZXIsXG4gICAgICAgIHBhcnRzOiBzdC5wYXJ0cyxcbiAgICAgICAgdHVycmV0czogc3QudHVycmV0cyxcbiAgICAgICAgcm9ja2V0RnVlbDogc3Qucm9ja2V0RnVlbCxcbiAgICAgICAgYmlvbWFzczogc3QuYmlvbWFzcyxcbiAgICAgICAgY2hhc21zOiBzdC5jaGFzbXMubWFwKChjKSA9PiAoeyAuLi5jIH0pKSxcbiAgICAgICAgbWluZXM6IHN0Lm1pbmVzLm1hcCgobSkgPT4gKHsgLi4ubSB9KSksXG4gICAgICAgIHN3YXJtczogc3Quc3dhcm1zLm1hcCgocykgPT4gKHsgLi4ucyB9KSksXG4gICAgICAgIHJlc3VsdDogc3QucmVzdWx0ID8geyAuLi5zdC5yZXN1bHQgfSA6IG51bGwsXG4gICAgICB9LFxuICAgICAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4wNSkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgZW5naW5lLnN0ZXBUaW1lKGR0KTtcbiAgICAgICAgICBpZiAoYm9hcmRTY2VuZS5zY2VuZS5pc0FjdGl2ZSgpKSB7XG4gICAgICAgICAgICBib2FyZFNjZW5lLnNpbVVwZGF0ZShkdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgcGF1c2UoKTogdm9pZCB7XG4gICAgICAgIHBhdXNlZCA9IHRydWU7XG4gICAgICAgIHBoYXNlckdhbWUubG9vcC5zbGVlcCgpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpOiB2b2lkIHtcbiAgICAgICAgaWYgKCFwYXVzZWQpIHJldHVybjtcbiAgICAgICAgcGF1c2VkID0gZmFsc2U7XG4gICAgICAgIHBoYXNlckdhbWUubG9vcC53YWtlKCk7XG4gICAgICB9LFxuICAgICAgcm9sbERpY2UoZm9yY2VkUm9sbD86IG51bWJlcik6IHZvaWQge1xuICAgICAgICBodWQ/LnRyaWdnZXJEaWNlUm9sbChmb3JjZWRSb2xsKTtcbiAgICAgIH0sXG4gICAgICBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgICAgIGVuZ2luZS5zdGFydE5ld0dhbWUoKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHN5bmNXaW5kb3dHYW1lSGFuZGxlKCk7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHtcbiAgQm9hcmRHYW1lU3RhdGUsXG4gIENoYXNtU3RhdGUsXG4gIExhbmVJZCxcbiAgTWluZUVudGl0eSxcbiAgUm9sZUlkLFxuICBTd2FybUVudGl0eSxcbiAgU3dhcm1LaW5kLFxuICBTd2FybVVuaXREZWYsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFYX1JPVU5EUyA9IDI5O1xuZXhwb3J0IGNvbnN0IFJPQ0tFVF9GVUVMX1RBUkdFVCA9IDQ7XG5leHBvcnQgY29uc3QgTUFYX1RVUlJFVFMgPSAzO1xuZXhwb3J0IGNvbnN0IE1BWF9NSU5FUyA9IDQ7XG5leHBvcnQgY29uc3QgTUFYX1BPV0VSID0gNjtcbmV4cG9ydCBjb25zdCBNQVhfQklPTUFTUyA9IDk7XG5leHBvcnQgY29uc3QgTUFYX1NQQVdOU19QRVJfVFVSTiA9IDI7XG5leHBvcnQgY29uc3QgU1dBUk1fUlVTSF9DT1NUID0gMztcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfQ0hBU01TOiByZWFkb25seSB7IGlkOiBudW1iZXI7IGNlbGw6IG51bWJlcjsgY29zdDogbnVtYmVyIH1bXSA9IFtcbiAgeyBpZDogMSwgY2VsbDogNywgY29zdDogMyB9LFxuICB7IGlkOiAyLCBjZWxsOiAxMiwgY29zdDogNCB9LFxuICB7IGlkOiAzLCBjZWxsOiAxNywgY29zdDogNCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNXQVJNX1VOSVRTOiBSZWNvcmQ8U3dhcm1LaW5kLCBTd2FybVVuaXREZWY+ID0ge1xuICByb2V2aWs6IHtcbiAgICBraW5kOiAncm9ldmlrJyxcbiAgICBuYW1lOiAnXHUwNDIwXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDM4XHUwNDNBJyxcbiAgICBzaG9ydE5hbWU6ICdcdTA0MjBcdTA0M0VcdTA0MzVcdTA0MzIuJyxcbiAgICBjb3N0OiAyLFxuICAgIG1heEhwOiAxLFxuICAgIHNwZWVkOiAzLFxuICAgIGRhbWFnZTogMSxcbiAgICByYW5nZWQ6IGZhbHNlLFxuICAgIGRpZXNPbkF0dGFjazogdHJ1ZSxcbiAgICBkZXNjOiAnMSBIUCBcdTIwMjIgXHUwNDQ4XHUwNDMwXHUwNDMzICszIFx1MjAyMiBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDMxXHUwNDNFXHUwNDM5ICgxIFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRCwgXHUwNDNGXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwXHUwNDM1XHUwNDQyKScsXG4gIH0sXG4gIHBsZXZha2E6IHtcbiAgICBraW5kOiAncGxldmFrYScsXG4gICAgbmFtZTogJ1x1MDQxRlx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzMFx1MDQzQVx1MDQzMCcsXG4gICAgc2hvcnROYW1lOiAnXHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyLicsXG4gICAgY29zdDogMyxcbiAgICBtYXhIcDogMSxcbiAgICBzcGVlZDogMixcbiAgICBkYW1hZ2U6IDEsXG4gICAgcmFuZ2VkOiB0cnVlLFxuICAgIGRpZXNPbkF0dGFjazogZmFsc2UsXG4gICAgZGVzYzogJzEgSFAgXHUyMDIyIFx1MDQ0OFx1MDQzMFx1MDQzMyArMiBcdTIwMjIgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCIFx1MDQzOCBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NEZcdTA0MzVcdTA0NDIgKDEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNELCBcdTA0MURcdTA0MTUgXHUwNDNGXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwXHUwNDM1XHUwNDQyKScsXG4gIH0sXG4gIGJlZ2Vtb3Q6IHtcbiAgICBraW5kOiAnYmVnZW1vdCcsXG4gICAgbmFtZTogJ1x1MDQxMVx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzQ1x1MDQzRVx1MDQ0MicsXG4gICAgc2hvcnROYW1lOiAnXHUwNDExXHUwNDM1XHUwNDMzLicsXG4gICAgY29zdDogNSxcbiAgICBtYXhIcDogMixcbiAgICBzcGVlZDogMyxcbiAgICBkYW1hZ2U6IDIsXG4gICAgcmFuZ2VkOiBmYWxzZSxcbiAgICBkaWVzT25BdHRhY2s6IHRydWUsXG4gICAgZGVzYzogJzIgSFAgXHUyMDIyIFx1MDQ0OFx1MDQzMFx1MDQzMyArMyBcdTIwMjIgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM2XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQzMVx1MDQzRVx1MDQzOSAoMiBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzAsIFx1MDQzRlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMFx1MDQzNVx1MDQ0MjsgXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQ0MVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDMxXHUwNDRDXHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMCAyKScsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU1dBUk1fS0lORFNfT1JERVI6IFN3YXJtS2luZFtdID0gWydyb2V2aWsnLCAncGxldmFrYScsICdiZWdlbW90J107XG5cbmV4cG9ydCBpbnRlcmZhY2UgWm9uZUJhbmREZWYge1xuICBpZDogbnVtYmVyO1xuICBtaW5DZWxsOiBudW1iZXI7XG4gIG1heENlbGw6IG51bWJlcjtcbiAgbGFiZWw6IHN0cmluZztcbiAgYmlvSW5jb21lOiBudW1iZXI7XG4gIGNvbG9yOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBCSU9NQVNTX1pPTkVTOiBab25lQmFuZERlZltdID0gW1xuICB7IGlkOiAwLCBtaW5DZWxsOiAwLCBtYXhDZWxsOiA0LCBsYWJlbDogJ1x1MDQxN1x1MDQzRVx1MDQzRFx1MDQzMCBJICgrMiBcdTA0MTFcdTA0MzhcdTA0M0UpJywgYmlvSW5jb21lOiAyLCBjb2xvcjogJyNlYWIzMDgnIH0sXG4gIHsgaWQ6IDEsIG1pbkNlbGw6IDUsIG1heENlbGw6IDEyLCBsYWJlbDogJ1x1MDQxN1x1MDQzRVx1MDQzRFx1MDQzMCBJSSAoKzMgXHUwNDExXHUwNDM4XHUwNDNFKScsIGJpb0luY29tZTogMywgY29sb3I6ICcjZjk3MzE2JyB9LFxuICB7IGlkOiAyLCBtaW5DZWxsOiAxMywgbWF4Q2VsbDogMTksIGxhYmVsOiAnXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDMwIElJSSAoKzQgXHUwNDExXHUwNDM4XHUwNDNFKScsIGJpb0luY29tZTogNCwgY29sb3I6ICcjYTg1NWY3JyB9LFxuICB7IGlkOiAzLCBtaW5DZWxsOiAyMCwgbWF4Q2VsbDogMjAsIGxhYmVsOiAnXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDMwICgrNiBcdTA0MTFcdTA0MzhcdTA0M0UsICszXHUwNDE0KScsIGJpb0luY29tZTogNiwgY29sb3I6ICcjZWY0NDQ0JyB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEJpb21hc3NJbmNvbWUoYmFzZVBvczogbnVtYmVyKTogbnVtYmVyIHtcbiAgaWYgKGJhc2VQb3MgPj0gMjApIHJldHVybiA2O1xuICBpZiAoYmFzZVBvcyA+PSAxMykgcmV0dXJuIDQ7XG4gIGlmIChiYXNlUG9zID49IDUpIHJldHVybiAzO1xuICByZXR1cm4gMjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFpvbmVCYW5kRm9yQ2VsbChjZWxsOiBudW1iZXIpOiBab25lQmFuZERlZiB7XG4gIGlmIChjZWxsID49IDIwKSByZXR1cm4gQklPTUFTU19aT05FU1szXTtcbiAgaWYgKGNlbGwgPj0gMTMpIHJldHVybiBCSU9NQVNTX1pPTkVTWzJdO1xuICBpZiAoY2VsbCA+PSA1KSByZXR1cm4gQklPTUFTU19aT05FU1sxXTtcbiAgcmV0dXJuIEJJT01BU1NfWk9ORVNbMF07XG59XG5cbi8qKiAzIGNlbGxzIGRpcmVjdGx5IGJlbG93IEJhc2UgKEJhc2UgaXRzZWxmIGlzIE5PVCBpbmNsdWRlZCkuIEVtcHR5IGlmIGJhc2VQb3MgPD0gMC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRCYXNlWm9uZUNlbGxzKGJhc2VQb3M6IG51bWJlcik6IG51bWJlcltdIHtcbiAgY29uc3QgY2VsbHM6IG51bWJlcltdID0gW107XG4gIGNvbnN0IG1pbkNlbGwgPSBNYXRoLm1heCgwLCBiYXNlUG9zIC0gMyk7XG4gIGNvbnN0IG1heENlbGwgPSBiYXNlUG9zIC0gMTtcbiAgZm9yIChsZXQgYyA9IG1pbkNlbGw7IGMgPD0gbWF4Q2VsbDsgYysrKSB7XG4gICAgaWYgKGMgPj0gMCAmJiBjIDw9IDIwKSBjZWxscy5wdXNoKGMpO1xuICB9XG4gIHJldHVybiBjZWxscztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzSW5CYXNlWm9uZShiYXNlUG9zOiBudW1iZXIsIGNlbGw6IG51bWJlcik6IGJvb2xlYW4ge1xuICByZXR1cm4gY2VsbCA+PSBNYXRoLm1heCgwLCBiYXNlUG9zIC0gMykgJiYgY2VsbCA8PSBiYXNlUG9zIC0gMSAmJiBjZWxsID49IDA7XG59XG5cbi8qKiBUcnVlIGlmIGNlbGwgaXMgaW4gQmFzZSBab25lIE9SIG9uIEJhc2UgaXRzZWxmICh2YWxpZCBmb3IgRGVmZW5kZXIncyBTaG90KS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc0luU2hvb3RSYW5nZShiYXNlUG9zOiBudW1iZXIsIGNlbGw6IG51bWJlcik6IGJvb2xlYW4ge1xuICByZXR1cm4gY2VsbCA+PSBNYXRoLm1heCgwLCBiYXNlUG9zIC0gMykgJiYgY2VsbCA8PSBiYXNlUG9zICYmIGNlbGwgPj0gMDtcbn1cblxuLyoqIDR0aCBjZWxsIGJlbG93IEJhc2UsIGNsYW1wZWQgdG8gPj0gMC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRTcGF3blBvaW50Q2VsbChiYXNlUG9zOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgoMCwgYmFzZVBvcyAtIDQpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGFuZU5hbWUobGFuZTogTGFuZUlkKTogc3RyaW5nIHtcbiAgcmV0dXJuIGxhbmUgPT09IDAgPyAnXHUwNDFCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDRGJyA6ICdcdTA0MUZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzBcdTA0NEYnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TGFuZVNob3J0KGxhbmU6IExhbmVJZCk6IHN0cmluZyB7XG4gIHJldHVybiBsYW5lID09PSAwID8gJ1x1MDQxQicgOiAnXHUwNDFGJztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdENvb3JkKGxhbmU6IExhbmVJZCwgcG9zOiBudW1iZXIpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7Z2V0TGFuZVNob3J0KGxhbmUpfSR7cG9zfWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRBY3RpdmVDaGFzbUF0KHN0YXRlOiBCb2FyZEdhbWVTdGF0ZSwgY2VsbDogbnVtYmVyKTogQ2hhc21TdGF0ZSB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiBzdGF0ZS5jaGFzbXMuZmluZCgoYykgPT4gIWMuY2xlYXJlZCAmJiBjLmNlbGwgPT09IGNlbGwpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q2hhc21BaGVhZChzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiBDaGFzbVN0YXRlIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIGdldEFjdGl2ZUNoYXNtQXQoc3RhdGUsIHN0YXRlLmJhc2VQb3MgKyAxKTtcbn1cblxuLy8gPT09PT09PT09PT09PT09PT09PT0gTE9HSVNUIEFDVElPTiBDSEVDS1MgPT09PT09PT09PT09PT09PT09PT1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbkxvZ2lzdE1vdmUxKHN0YXRlOiBCb2FyZEdhbWVTdGF0ZSk6IHsgYWxsb3dlZDogYm9vbGVhbjsgdGFyZ2V0UG9zOiBudW1iZXI7IHJlYXNvbj86IHN0cmluZyB9IHtcbiAgaWYgKHN0YXRlLmJhc2VQb3MgPj0gMjApIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgdGFyZ2V0UG9zOiAyMCwgcmVhc29uOiAnXHUwNDExXHUwNDMwXHUwNDM3XHUwNDMwIFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0MzIgXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDM1IChcdTA0M0FcdTA0M0IuIDIwKScgfTtcbiAgfVxuICBjb25zdCB0YXJnZXRQb3MgPSBzdGF0ZS5iYXNlUG9zICsgMTtcbiAgY29uc3QgY2hhc20gPSBnZXRBY3RpdmVDaGFzbUF0KHN0YXRlLCB0YXJnZXRQb3MpO1xuICBpZiAoY2hhc20pIHtcbiAgICByZXR1cm4ge1xuICAgICAgYWxsb3dlZDogZmFsc2UsXG4gICAgICB0YXJnZXRQb3M6IHN0YXRlLmJhc2VQb3MsXG4gICAgICByZWFzb246IGBcdTA0MTJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzggXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0IuICR7dGFyZ2V0UG9zfSAoJHtjaGFzbS5pbnZlc3RlZH0vJHtjaGFzbS5jb3N0fSBcdTA0MTQuKSBcdTIwMTQgXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQzNFx1MDQzNVx1MDQzOVx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzOFx1MDQzNSBcdTAwQUJcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTAwQkJgLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSwgdGFyZ2V0UG9zIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5Mb2dpc3RNb3ZlMihzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiB7IGFsbG93ZWQ6IGJvb2xlYW47IHRhcmdldFBvczogbnVtYmVyOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gIGlmIChzdGF0ZS5iYXNlUG9zID49IDIwKSB7XG4gICAgcmV0dXJuIHsgYWxsb3dlZDogZmFsc2UsIHRhcmdldFBvczogMjAsIHJlYXNvbjogJ1x1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDMyIFx1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzNSAoXHUwNDNBXHUwNDNCLiAyMCknIH07XG4gIH1cbiAgaWYgKHN0YXRlLnBhcnRzIDwgMSkge1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCB0YXJnZXRQb3M6IHN0YXRlLmJhc2VQb3MsIHJlYXNvbjogJ1x1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCAxIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQ1XHUwNDNFXHUwNDM0XHUwNDMwICsyJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5iYXNlUG9zID09PSAxOSkge1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCB0YXJnZXRQb3M6IDIwLCByZWFzb246ICdcdTA0MTRcdTA0M0UgXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDRCIDEgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDMwIFx1MjAxNCBcdTA0MzhcdTA0NDFcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUgXHUwNDMxXHUwNDM1XHUwNDQxXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0NVx1MDQzRVx1MDQzNCArMScgfTtcbiAgfVxuICBjb25zdCBjMSA9IGdldEFjdGl2ZUNoYXNtQXQoc3RhdGUsIHN0YXRlLmJhc2VQb3MgKyAxKTtcbiAgaWYgKGMxKSB7XG4gICAgcmV0dXJuIHsgYWxsb3dlZDogZmFsc2UsIHRhcmdldFBvczogc3RhdGUuYmFzZVBvcywgcmVhc29uOiBgXHUwNDIxXHUwNDIyXHUwNDFFXHUwNDFGIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0M0MgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQi4gJHtjMS5jZWxsfWAgfTtcbiAgfVxuICBjb25zdCB0YXJnZXRQb3MgPSBzdGF0ZS5iYXNlUG9zICsgMjtcbiAgY29uc3QgYzIgPSBnZXRBY3RpdmVDaGFzbUF0KHN0YXRlLCB0YXJnZXRQb3MpO1xuICBpZiAoYzIpIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgdGFyZ2V0UG9zOiBzdGF0ZS5iYXNlUG9zLCByZWFzb246IGBcdTA0MURcdTA0MzAgXHUwNDNBXHUwNDNCLiAke2MyLmNlbGx9IFx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMiBcdTIwMTQgXHUwNDNEXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDM3XHUwNDRGIFx1MDQzN1x1MDQzMFx1MDQzOVx1MDQ0Mlx1MDQzOCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNGXHUwNDQwXHUwNDRCXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRDYCB9O1xuICB9XG4gIHJldHVybiB7IGFsbG93ZWQ6IHRydWUsIHRhcmdldFBvcyB9O1xufVxuXG4vKiogTGV2ZWxzIDEtMyAocG93ZXIgMC0+MSwgMS0+MiwgMi0+MykgY29zdCAwIFBhcnRzOyBsZXZlbHMgNC02ICgzLT40LCA0LT41LCA1LT42KSBjb3N0IDEgUGFydC4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRQb3dlclVwZ3JhZGVDb3N0KHBvd2VyOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gcG93ZXIgPj0gMyA/IDEgOiAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuTG9naXN0VXBncmFkZVBvd2VyKHN0YXRlOiBCb2FyZEdhbWVTdGF0ZSk6IHsgYWxsb3dlZDogYm9vbGVhbjsgY29zdDogbnVtYmVyOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gIGNvbnN0IGNvc3QgPSBnZXRQb3dlclVwZ3JhZGVDb3N0KHN0YXRlLnBvd2VyKTtcbiAgaWYgKHN0YXRlLnBvd2VyID49IE1BWF9QT1dFUikge1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCBjb3N0OiAwLCByZWFzb246ICdcdTA0MTRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0MzAgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyA2JyB9O1xuICB9XG4gIGlmIChzdGF0ZS5wYXJ0cyA8IGNvc3QpIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgY29zdCwgcmVhc29uOiBgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwICR7Y29zdH0gXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0NEFcdTA0NTFcdTA0M0NcdTA0MzAgXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQzNFx1MDQzRSAke3N0YXRlLnBvd2VyICsgMX1gIH07XG4gIH1cbiAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSwgY29zdCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuTG9naXN0RGlzbWFudGxlU3RheShzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiBib29sZWFuIHtcbiAgcmV0dXJuIHN0YXRlLmJhc2VQb3MgPCAyMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbkxvZ2lzdERpc21hbnRsZUJhY2soc3RhdGU6IEJvYXJkR2FtZVN0YXRlKTogYm9vbGVhbiB7XG4gIHJldHVybiBzdGF0ZS5iYXNlUG9zID4gMCAmJiBzdGF0ZS5iYXNlUG9zIDwgMjA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5Mb2dpc3RJbnZlc3RDaGFzbShzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiB7XG4gIGFsbG93ZWQ6IGJvb2xlYW47XG4gIGNoYXNtOiBDaGFzbVN0YXRlIHwgbnVsbDtcbiAgbWF4SW52ZXN0OiBudW1iZXI7XG4gIHJlYXNvbj86IHN0cmluZztcbn0ge1xuICBjb25zdCBjaGFzbSA9IGdldENoYXNtQWhlYWQoc3RhdGUpO1xuICBpZiAoIWNoYXNtKSB7XG4gICAgcmV0dXJuIHsgYWxsb3dlZDogZmFsc2UsIGNoYXNtOiBudWxsLCBtYXhJbnZlc3Q6IDAsIHJlYXNvbjogJ1x1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM4XHUwNDQyIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0M0MnIH07XG4gIH1cbiAgY29uc3QgcmVtYWluaW5nID0gTWF0aC5tYXgoMCwgY2hhc20uY29zdCAtIGNoYXNtLmludmVzdGVkKTtcbiAgaWYgKHN0YXRlLnBhcnRzIDwgMSkge1xuICAgIHJldHVybiB7XG4gICAgICBhbGxvd2VkOiBmYWxzZSxcbiAgICAgIGNoYXNtLFxuICAgICAgbWF4SW52ZXN0OiAwLFxuICAgICAgcmVhc29uOiBgXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQ0M1x1MDQzQyAxIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0IuICR7Y2hhc20uY2VsbH1gLFxuICAgIH07XG4gIH1cbiAgcmV0dXJuIHtcbiAgICBhbGxvd2VkOiByZW1haW5pbmcgPiAwLFxuICAgIGNoYXNtLFxuICAgIG1heEludmVzdDogTWF0aC5taW4oc3RhdGUucGFydHMsIHJlbWFpbmluZyksXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5Mb2dpc3RGdWVsUm9ja2V0KHN0YXRlOiBCb2FyZEdhbWVTdGF0ZSk6IHsgYWxsb3dlZDogYm9vbGVhbjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICBpZiAoc3RhdGUuYmFzZVBvcyAhPT0gMjApIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0M0RcdTA0MzAgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzMiBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzUgKFx1MDQzQVx1MDQzQi4gMjApJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5wb3dlciA8IDQpIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgcmVhc29uOiAnXHUwNDFEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyA0KyAoXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0MzBcdTA0NDNcdTA0MzdcdTA0MzUgXHUwNDM0XHUwNDNFIFx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQzMCBcdTA0MzdcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzApJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5yb2NrZXRGdWVsID49IFJPQ0tFVF9GVUVMX1RBUkdFVCkge1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCByZWFzb246ICdcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzMCAoNC80KScgfTtcbiAgfVxuICBpZiAoc3RhdGUucGFydHMgPCAxKSB7XG4gICAgcmV0dXJuIHsgYWxsb3dlZDogZmFsc2UsIHJlYXNvbjogJ1x1MDQxRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCAxIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDM4IFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QicgfTtcbiAgfVxuICByZXR1cm4geyBhbGxvd2VkOiB0cnVlIH07XG59XG5cbi8vID09PT09PT09PT09PT09PT09PT09IERFRkVOREVSIEFDVElPTiBDSEVDS1MgPT09PT09PT09PT09PT09PT09PT1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldE1pbmVBdChzdGF0ZTogQm9hcmRHYW1lU3RhdGUsIGxhbmU6IExhbmVJZCwgcG9zOiBudW1iZXIpOiBNaW5lRW50aXR5IHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIHN0YXRlLm1pbmVzLmZpbmQoKG0pID0+IG0ubGFuZSA9PT0gbGFuZSAmJiBtLnBvcyA9PT0gcG9zKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEVtcHR5QmFzZVpvbmVDb29yZHMoc3RhdGU6IEJvYXJkR2FtZVN0YXRlKTogeyBsYW5lOiBMYW5lSWQ7IHBvczogbnVtYmVyIH1bXSB7XG4gIGNvbnN0IGNlbGxzID0gZ2V0QmFzZVpvbmVDZWxscyhzdGF0ZS5iYXNlUG9zKTtcbiAgY29uc3QgcmVzOiB7IGxhbmU6IExhbmVJZDsgcG9zOiBudW1iZXIgfVtdID0gW107XG4gIGZvciAoY29uc3QgcG9zIG9mIGNlbGxzKSB7XG4gICAgZm9yIChjb25zdCBsYW5lIG9mIFswLCAxXSBhcyBMYW5lSWRbXSkge1xuICAgICAgY29uc3QgaGFzTWluZSA9IHN0YXRlLm1pbmVzLnNvbWUoKG0pID0+IG0ubGFuZSA9PT0gbGFuZSAmJiBtLnBvcyA9PT0gcG9zKTtcbiAgICAgIGNvbnN0IGhhc0J1ZyA9IHN0YXRlLnN3YXJtcy5zb21lKChzKSA9PiBzLmxhbmUgPT09IGxhbmUgJiYgcy5wb3MgPT09IHBvcyk7XG4gICAgICBpZiAoIWhhc01pbmUgJiYgIWhhc0J1Zykge1xuICAgICAgICByZXMucHVzaCh7IGxhbmUsIHBvcyB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldE1pbmVzSW5CYXNlWm9uZShzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiBNaW5lRW50aXR5W10ge1xuICByZXR1cm4gc3RhdGUubWluZXMuZmlsdGVyKChtKSA9PiBpc0luQmFzZVpvbmUoc3RhdGUuYmFzZVBvcywgbS5wb3MpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNob290YWJsZUJ1Z3Moc3RhdGU6IEJvYXJkR2FtZVN0YXRlKTogU3dhcm1FbnRpdHlbXSB7XG4gIHJldHVybiBzdGF0ZS5zd2FybXMuZmlsdGVyKChzKSA9PiBpc0luU2hvb3RSYW5nZShzdGF0ZS5iYXNlUG9zLCBzLnBvcykpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuRGVmZW5kZXJCdXlUdXJyZXQoc3RhdGU6IEJvYXJkR2FtZVN0YXRlKTogYm9vbGVhbiB7XG4gIHJldHVybiBzdGF0ZS5wYXJ0cyA+PSAxICYmIHN0YXRlLnR1cnJldHMgPCBNQVhfVFVSUkVUUztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbkRlZmVuZGVyQnV5TWluZShzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiBib29sZWFuIHtcbiAgcmV0dXJuIHN0YXRlLnBhcnRzID49IDEgJiYgZ2V0RW1wdHlCYXNlWm9uZUNvb3JkcyhzdGF0ZSkubGVuZ3RoID4gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbkRlZmVuZGVyU2hvb3Qoc3RhdGU6IEJvYXJkR2FtZVN0YXRlKTogYm9vbGVhbiB7XG4gIHJldHVybiAhc3RhdGUuZGVmZW5kZXJBY3Rpb25Eb25lICYmIGdldFNob290YWJsZUJ1Z3Moc3RhdGUpLmxlbmd0aCA+IDA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYW5EZWZlbmRlclNhcHBlcihzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiB7XG4gIGFsbG93ZWQ6IGJvb2xlYW47XG4gIG1vZGU6ICdmcmVlX25ldycgfCAncmVsb2NhdGVfem9uZScgfCAncmVsb2NhdGVfb2xkX2Zvcl9mcmVlJyB8ICdub25lJztcbiAgcmVhc29uPzogc3RyaW5nO1xufSB7XG4gIGlmIChzdGF0ZS5kZWZlbmRlckFjdGlvbkRvbmUpIHtcbiAgICByZXR1cm4geyBhbGxvd2VkOiBmYWxzZSwgbW9kZTogJ25vbmUnLCByZWFzb246ICdcdTA0MTFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDQxXHUwNDQyXHUwNDMyXHUwNDM4XHUwNDM1IFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0MzVcdTA0M0RcdTA0M0UgXHUwNDMyIFx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0NDVcdTA0M0VcdTA0MzRcdTA0NDMnIH07XG4gIH1cbiAgY29uc3QgZW1wdHlDb29yZHMgPSBnZXRFbXB0eUJhc2Vab25lQ29vcmRzKHN0YXRlKTtcbiAgaWYgKGVtcHR5Q29vcmRzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IGZhbHNlLCBtb2RlOiAnbm9uZScsIHJlYXNvbjogJ1x1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0NEJcdTA0NDUgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNFXHUwNDNBIFx1MDQzMiBcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCJyB9O1xuICB9XG4gIGNvbnN0IHpvbmVNaW5lcyA9IGdldE1pbmVzSW5CYXNlWm9uZShzdGF0ZSk7XG4gIGlmICh6b25lTWluZXMubGVuZ3RoID09PSAwKSB7XG4gICAgaWYgKHN0YXRlLm1pbmVzLmxlbmd0aCA8IE1BWF9NSU5FUykge1xuICAgICAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSwgbW9kZTogJ2ZyZWVfbmV3JyB9O1xuICAgIH1cbiAgICAvLyBBbGwgNCBtaW5lcyBhcmUgb3V0c2lkZSBCYXNlIFpvbmUgLT4gYWxsb3cgcmVsb2NhdGluZyBhbiBvbGQgbWluZSBpbnRvIEJhc2UgWm9uZSBmb3IgMCBQYXJ0c1xuICAgIHJldHVybiB7IGFsbG93ZWQ6IHRydWUsIG1vZGU6ICdyZWxvY2F0ZV9vbGRfZm9yX2ZyZWUnIH07XG4gIH1cbiAgcmV0dXJuIHsgYWxsb3dlZDogdHJ1ZSwgbW9kZTogJ3JlbG9jYXRlX3pvbmUnIH07XG59XG5cbi8vID09PT09PT09PT09PT09PT09PT09IE9WRVJTRUVSIEFDVElPTiBDSEVDS1MgPT09PT09PT09PT09PT09PT09PT1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbk92ZXJzZWVyU3Bhd24oc3RhdGU6IEJvYXJkR2FtZVN0YXRlLCBraW5kOiBTd2FybUtpbmQpOiBib29sZWFuIHtcbiAgaWYgKHN0YXRlLnNwYXduc1RoaXNUdXJuID49IE1BWF9TUEFXTlNfUEVSX1RVUk4pIHJldHVybiBmYWxzZTtcbiAgcmV0dXJuIHN0YXRlLmJpb21hc3MgPj0gU1dBUk1fVU5JVFNba2luZF0uY29zdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbk92ZXJzZWVyUnVzaChzdGF0ZTogQm9hcmRHYW1lU3RhdGUpOiBib29sZWFuIHtcbiAgaWYgKHN0YXRlLnJ1c2hVc2VkVGhpc1R1cm4pIHJldHVybiBmYWxzZTtcbiAgaWYgKHN0YXRlLmJpb21hc3MgPCBTV0FSTV9SVVNIX0NPU1QpIHJldHVybiBmYWxzZTtcbiAgcmV0dXJuIHN0YXRlLnN3YXJtcy5sZW5ndGggPiAwO1xufVxuXG4vLyA9PT09PT09PT09PT09PT09PT09PSBQRVItUk9MRSBISU5UIENBUkRTID09PT09PT09PT09PT09PT09PT09XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm9sZUhpbnRTZWN0aW9uIHtcbiAgaGVhZGluZzogc3RyaW5nO1xuICBpdGVtczogc3RyaW5nW107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm9sZUhpbnRDYXJkIHtcbiAgaWQ6IFJvbGVJZDtcbiAgc2hvcnRMYWJlbDogc3RyaW5nO1xuICBpY29uOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIHN1YnRpdGxlOiBzdHJpbmc7XG4gIGdvYWw6IHN0cmluZztcbiAgYWNjZW50OiAnbG9naXN0JyB8ICdkZWZlbmRlcicgfCAnb3ZlcnNlZXInO1xuICBzZWN0aW9uczogUm9sZUhpbnRTZWN0aW9uW107XG4gIHRpcDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgUk9MRV9ISU5UX0NBUkRTOiBSZWNvcmQ8Um9sZUlkLCBSb2xlSGludENhcmQ+ID0ge1xuICBsb2dpc3Q6IHtcbiAgICBpZDogJ2xvZ2lzdCcsXG4gICAgc2hvcnRMYWJlbDogJ1x1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MicsXG4gICAgaWNvbjogJ1x1MjY5OScsXG4gICAgdGl0bGU6ICdcdTA0MThcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0EgMSBcdTIwMTQgXHUwNDFCXHUwNDFFXHUwNDEzXHUwNDE4XHUwNDIxXHUwNDIyJyxcbiAgICBzdWJ0aXRsZTogJ1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzRSwgXHUwNDM0XHUwNDMyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QicsXG4gICAgZ29hbDogJ1x1MDQxQSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDZcdTA0NDMgXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDMwIChcdTA0MzRcdTA0M0UgMjktXHUwNDMzXHUwNDNFKSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDMyIFx1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzNSAoXHUwNDNBXHUwNDNCLiAyMCkgXHUwNDQxIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1x1MDQ0RSA0KyBcdTA0MzggXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QiA0LzQuJyxcbiAgICBhY2NlbnQ6ICdsb2dpc3QnLFxuICAgIHNlY3Rpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGhlYWRpbmc6ICdcdTA0MjhcdTA0MzBcdTA0MzMgMS4gXHUwNDE0XHUwNDNFXHUwNDQ1XHUwNDNFXHUwNDM0IChcdTA0M0FcdTA0NDNcdTA0MzFcdTA0MzhcdTA0M0EgRDYpJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICAnXHUwNDFEXHUwNDMwIFx1MDQzQVx1MDQzQi4gPGI+MFx1MjAxMzE5PC9iPjogPGI+KzEgXHUwNDE0XHUwNDM1XHUwNDQyLjwvYj4gKCsxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4sIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCA8Yj5ENiBcdTIyNjQgXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4PC9iPikuJyxcbiAgICAgICAgICAnXHUwNDEyIDxiPlx1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzNSAoXHUwNDNBXHUwNDNCLiAyMCk8L2I+OiA8Yj4rMyBcdTA0MTRcdTA0MzVcdTA0NDIuPC9iPiAoKzEgXHUwNDE0XHUwNDM1XHUwNDQyLiwgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IDxiPkQ2IFx1MjI2NCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0Mzg8L2I+KS4nLFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaGVhZGluZzogJ1x1MDQyOFx1MDQzMFx1MDQzMyAyLiBcdTA0MTJcdTA0NEJcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDFFXHUwNDE0XHUwNDFEXHUwNDFFIFx1MDQzNFx1MDQzNVx1MDQzOVx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzOFx1MDQzNScsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgJzxiPlx1MDQxNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0Qzo8L2I+ICsxIFx1MDQzQVx1MDQzQi4gKDAgXHUwNDE0LikgXHUwNDM4XHUwNDNCXHUwNDM4ICsyIFx1MDQzQVx1MDQzQi4gKDEgXHUwNDE0LikgXHUyMDE0IFx1MDQyMVx1MDQyMlx1MDQxRVx1MDQxRiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDNDIChcdTA0M0FcdTA0M0IuIDcvMTIvMTcpLicsXG4gICAgICAgICAgJzxiPlx1MDQxN1x1MDQzMFx1MDQzMlx1MDQzRVx1MDQzNDo8L2I+IFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyArMSAoXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiA2KS4gXHUwNDIzXHUwNDQwLiAxXHUyMDEzMyBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDIgPGI+MCBcdTA0MTQuPC9iPjsgXHUwNDQzXHUwNDQwLiA0XHUyMDEzNiAoXHUwNDM4IDNcdTIxOTI0KSBcdTIwMTQgPGI+MSBcdTA0MTQuPC9iPicsXG4gICAgICAgICAgJzxiPlx1MDQyMFx1MDQzMFx1MDQzN1x1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzMCAoXHUwNDNEXHUwNDM1IFx1MDQzMiBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzUpOjwvYj4gXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDQyXHUwNDRDICgrMSBcdTA0MTQuKSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQxXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MjIxMjEgXHUwNDNBXHUwNDNCLiAoKzIgXHUwNDE0LikuJyxcbiAgICAgICAgICAnPGI+XHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyIChcdTA0M0FcdTA0M0IuIDYvMTEvMTYpOjwvYj4gXHUwNDMyXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1IFx1MjI2NTEgXHUwNDE0LiAoXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIDMvNC80IFx1MDQxNC4pLiBcdTA0MTdcdTA0MzBcdTA0M0FcdTA0NDBcdTA0NEJcdTA0M0JcdTA0MzggXHUyMDE0IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0NDFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDMgXHUwNDQ4XHUwNDMwXHUwNDMzXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0IuIFx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMCEnLFxuICAgICAgICAgICc8Yj5cdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0MzAgKFx1MDQzQVx1MDQzQi4gMjAsIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRC4gNCspOjwvYj4gMSBcdTA0MTQuIFx1MjE5MiBcdTA0MTdcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0FcdTA0MzAgKzEgKFx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQ0QyA0LzQpLicsXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgdGlwOiAnXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0NDEgXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDOiBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0MzlcdTA0NDJcdTA0MzUgMVx1MjAxMzIgXHUwNDE0LiBcdTA0M0RcdTA0MzAgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4IFx1MDQzOCBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzRVx1MDQzQyBcdTA0MjBcdTA0M0VcdTA0NEYuJyxcbiAgfSxcbiAgZGVmZW5kZXI6IHtcbiAgICBpZDogJ2RlZmVuZGVyJyxcbiAgICBzaG9ydExhYmVsOiAnXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBJyxcbiAgICBpY29uOiAnXHVEODNEXHVERUUxJyxcbiAgICB0aXRsZTogJ1x1MDQxOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQSAyIFx1MjAxNCBcdTA0MTdcdTA0MTBcdTA0MjlcdTA0MThcdTA0MjJcdTA0MURcdTA0MThcdTA0MUEnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDFFXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiwgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4IFx1MDQzOCBcdTA0M0NcdTA0MzhcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRGJyxcbiAgICBnb2FsOiAnXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDNBXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQ0M1x1MDQ0RSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NDMgXHUwNDNFXHUwNDQyIFx1MDQzMFx1MDQ0Mlx1MDQzMFx1MDQzQSBcdTA0MjBcdTA0M0VcdTA0NEYsIFx1MDQzRFx1MDQzNSBcdTA0MzRcdTA0MzBcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0MzggXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0MyBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgXHUwNDNBXHUwNDNCLiAwLicsXG4gICAgYWNjZW50OiAnZGVmZW5kZXInLFxuICAgIHNlY3Rpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGhlYWRpbmc6ICcxLiBcdTA0MUZcdTA0M0VcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0M0FcdTA0MzggXHUwNDM3XHUwNDMwIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggKFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDNcdTA0MzNcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UpJyxcbiAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICAnPGI+XHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDICgxIFx1MDQxNC4sIFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gMyk6PC9iPiBcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzhcdTA0NDIgMSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QgXHUwNDNGXHUwNDNFIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNSBcdTA0MzggXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIChcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UgXHUwNDNBXHUwNDQzXHUwNDNGXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzMCkuJyxcbiAgICAgICAgICAnPGI+XHUwNDFDXHUwNDM4XHUwNDNEXHUwNDMwICgxIFx1MDQxNC4sIFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gNCBcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDM1KTo8L2I+IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0NDNcdTA0NEUgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDQzIFx1MDQzMiBcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCLiBcdTA0MTJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzIgPSA8Yj5cdTIyMTIxIEhQIFx1MDQxMlx1MDQyMVx1MDQxNVx1MDQxQzwvYj4gXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0MzUuIDUtXHUwNDRGIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NDNcdTA0NEUuJyxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGhlYWRpbmc6ICcyLiBcdTA0MUVcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM1IFx1MDQzNFx1MDQzNVx1MDQzOVx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzOFx1MDQzNSAoMCBcdTA0MTRcdTA0MzVcdTA0NDIuKScsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgJzxiPlx1MDQxMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQjo8L2I+IFx1MjIxMjEgSFAgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQ0MyBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiAoMyBcdTA0M0FcdTA0M0IuIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzkpIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDNFXHUwNDM5IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNS4nLFxuICAgICAgICAgICc8Yj5cdTA0MjFcdTA0MzBcdTA0M0ZcdTA0NTFcdTA0NDA6PC9iPiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgMSBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgPGI+XHUwNDE4XHUwNDFCXHUwNDE4PC9iPiBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQzN1x1MDQzMCAwIFx1MDQxNC4gKFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IDAgXHUwNDNDXHUwNDM4XHUwNDNEKS4nLFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICAgIHRpcDogJ1x1MDQxRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNTogMSkgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDIFx1MjE5MiAyKSBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgXHUyMjEyMSBcdTIxOTIgMykgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRC4gMCBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0MzBcdTA0NDIgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCIFx1MDQzRFx1MDQzMCBcdTIyMTIxIFx1MDQzQVx1MDQzQi4nLFxuICB9LFxuICBvdmVyc2Vlcjoge1xuICAgIGlkOiAnb3ZlcnNlZXInLFxuICAgIHNob3J0TGFiZWw6ICdcdTA0MjBcdTA0M0VcdTA0MzknLFxuICAgIGljb246ICdcdUQ4M0VcdUREODInLFxuICAgIHRpdGxlOiAnXHUwNDE4XHUwNDMzXHUwNDQwXHUwNDNFXHUwNDNBIDMgXHUyMDE0IFx1MDQxRlx1MDQxRVx1MDQxMlx1MDQxNVx1MDQxQlx1MDQxOFx1MDQyMlx1MDQxNVx1MDQxQlx1MDQyQyBcdTA0MjBcdTA0MUVcdTA0MkYnLFxuICAgIHN1YnRpdGxlOiAnXHUwNDExXHUwNDM4XHUwNDNFXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwLCBcdTA0MzJcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NEIgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDNFXHUwNDMyIFx1MDQzOCBcdTA0NDhcdTA0NDJcdTA0NDNcdTA0NDBcdTA0M0MgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCJyxcbiAgICBnb2FsOiAnXHUwNDFFXHUwNDQyXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0MyBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgXHUwNDNBXHUwNDNCLiAwIFx1MDQxOFx1MDQxQlx1MDQxOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzBcdTA0NDJcdTA0NENcdTA0NDFcdTA0NEYgXHUwNDMyXHUwNDQxXHUwNDM1IDI5IFx1MDQ0MFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQzRVx1MDQzMiwgXHUwNDQxXHUwNDNFXHUwNDQwXHUwNDMyXHUwNDMwXHUwNDMyIFx1MDQzN1x1MDQzMFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQzQSBcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NEIuJyxcbiAgICBhY2NlbnQ6ICdvdmVyc2VlcicsXG4gICAgc2VjdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaGVhZGluZzogJ1x1MDQyOFx1MDQzMFx1MDQzM1x1MDQzOCAxXHUyMDEzMi4gXHUwNDExXHUwNDM4XHUwNDNFXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwIChcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDEuIDkpIFx1MDQzOCBcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0EgKFx1MDQzNFx1MDQzRSAyL1x1MDQ0NVx1MDQzRVx1MDQzNCknLFxuICAgICAgICBpdGVtczogW1xuICAgICAgICAgICdcdTA0MTRcdTA0M0VcdTA0NDVcdTA0M0VcdTA0MzQgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzQi4gXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCOiAwXHUyMDEzNCAoPGI+KzJcdTA0MTE8L2I+KSwgNVx1MjAxMzEyICg8Yj4rM1x1MDQxMTwvYj4pLCAxM1x1MjAxMzE5ICg8Yj4rNFx1MDQxMTwvYj4pLCBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzAgMjAgKDxiPis2XHUwNDExPC9iPikuJyxcbiAgICAgICAgICAnXHUwNDIyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQzQVx1MDQzMCBcdTIwMTQgNC1cdTA0NEYgXHUwNDNBXHUwNDNCLiBcdTA0M0ZcdTA0M0VcdTA0MzQgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDM5IChcdTIyNjUwKSwgXHUwNDFCL1x1MDQxRjsgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM1IFx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0MiBcdTA0NDFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDM6JyxcbiAgICAgICAgICAnXHUyMDIyIDxiPlx1MDQyMFx1MDQzRVx1MDQzNVx1MDQzMlx1MDQzOFx1MDQzQSAoMlx1MDQxMSk6PC9iPiAxIEhQLCBcdTA0NDhcdTA0MzBcdTA0MzMgKzMsIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0MzkgMSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QgKFx1MDQzRlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMFx1MDQzNVx1MDQ0MikuJyxcbiAgICAgICAgICAnXHUyMDIyIDxiPlx1MDQxRlx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzMFx1MDQzQVx1MDQzMCAoM1x1MDQxMSk6PC9iPiAxIEhQLCBcdTA0NDhcdTA0MzBcdTA0MzMgKzIsIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzRiBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiwgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRGXHUwNDM1XHUwNDQyIDEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEIChcdTA0MzJcdTA0NEJcdTA0MzZcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIpLicsXG4gICAgICAgICAgJ1x1MjAyMiA8Yj5cdTA0MTFcdTA0MzVcdTA0MzNcdTA0MzVcdTA0M0NcdTA0M0VcdTA0NDIgKDVcdTA0MTEpOjwvYj4gMiBIUCwgXHUwNDQ4XHUwNDMwXHUwNDMzICszLCBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDMxXHUwNDNFXHUwNDM5IDIgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDMwIChcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzVcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMyXHUwNDQxXHUwNDUxIFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzRFx1MDQzRSBcdTA0MzFcdTA0NENcdTA0NTFcdTA0NDIgXHUwNDNEXHUwNDMwIDIpLicsXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBoZWFkaW5nOiAnXHUwNDI4XHUwNDMwXHUwNDMzXHUwNDM4IDNcdTIwMTM0LiBcdTA0MTRcdTA0MzJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDM4IFx1MDQxMFx1MDQ0Mlx1MDQzMFx1MDQzQVx1MDQzMCcsXG4gICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgJ1x1MDQxNlx1MDQ0M1x1MDQzQVx1MDQzOCBcdTA0MzhcdTA0MzRcdTA0NDNcdTA0NDIgXHUwNDNGXHUwNDNFIDEgXHUwNDNBXHUwNDNCLiBcdTA0MzJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDUgKFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQSBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0NDJcdTA0MzUgXHUwNDMyXHUwNDRCOyBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0NEIgXHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0OFx1MDQzMFx1MDQ0RVx1MDQ0MikuJyxcbiAgICAgICAgICAnPGI+XHUwMEFCXHUwNDIwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDNBIFx1MDQyMFx1MDQzRVx1MDQ0Rlx1MDBCQiAoM1x1MDQxMSwgMS9cdTA0NDVcdTA0M0VcdTA0MzQpOjwvYj4gXHUwNDEyXHUwNDIxXHUwNDE1IFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzOCBcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzBcdTA0NEVcdTA0NDIgKzEgXHUwNDQ4XHUwNDMwXHUwNDMzIFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NS4nLFxuICAgICAgICAgICdcdTA0MTBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0MzA6IFx1MDQ0MVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzMCBcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIsIFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQyBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzZcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQzRFx1MDQzMCBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0MzUuJyxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICB0aXA6ICdcdTA0MUZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzlcdTA0NDJcdTA0MzUgXHUwNDExXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNDXHUwNDNFXHUwNDQyXHUwNDMwIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNlx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNFXHUwNDNEIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNlx1MDQzOFx1MDQzMlx1MDQ1MVx1MDQ0MiBcdTA0MzJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzIgKDIgSFApIFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDIgXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDRDIScsXG4gIH0sXG59O1xuXG4vLyA9PT09PT09PT09PT09PT09PT09PSBSVUxFUyBIVE1MID09PT09PT09PT09PT09PT09PT09XG5cbmV4cG9ydCBjb25zdCBSVUxFU19IVE1MID0gYFxuICA8ZGl2IGNsYXNzPVwicnVsZS1ibG9ja1wiPlxuICAgIDxoND5cdUQ4M0NcdURGQUYgXHUwNDIxXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQ0QiAoMiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDJcdTA0MzhcdTA0MzIgMSkgXHUyMDE0IFx1MDBBQlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQjogXHUwNDIwXHUwNDQzXHUwNDMxXHUwNDM1XHUwNDM2XHUwMEJCPC9oND5cbiAgICA8cD5cdTA0MTBcdTA0NDFcdTA0MzhcdTA0M0NcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDMyXHUwNDRCXHUwNDM2XHUwNDM4XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzNFx1MDQzQlx1MDQ0RiAzIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzMjogXHUwNDE4XHUwNDNEXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM1XHUwNDQwXHUwNDRCICg8Yj5cdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDI8L2I+ICsgPGI+XHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBPC9iPikgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQyXHUwNDM4XHUwNDMyIDxiPlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0RiBcdTA0MjBcdTA0M0VcdTA0NEY8L2I+LjwvcD5cbiAgICA8cD5cdTIwMjIgPGI+XHUwNDI2XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQxOFx1MDQzRFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzNVx1MDQ0MFx1MDQzRVx1MDQzMjo8L2I+IFx1MDQzQSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDZcdTA0NDMgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0MFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQzMCAoXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzN1x1MDQzNlx1MDQzNSA8Yj4yOS1cdTA0MzNcdTA0M0U8L2I+KSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDMyIDxiPlx1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzNSAoXHUwNDNBXHUwNDNCLiAyMCk8L2I+IFx1MDQ0MSA8Yj5cdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcdTA0NEUgNCs8L2I+IFx1MDQzOCA8Yj5cdTA0MTdcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDRCIDQvNDwvYj4uPC9wPlxuICAgIDxwPlx1MjAyMiA8Yj5cdTA0MjZcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGIFx1MDQyMFx1MDQzRVx1MDQ0Rjo8L2I+IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NDMgPGI+XHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IFx1MDQzQVx1MDQzQi4gMDwvYj4gXHUwNDE4XHUwNDFCXHUwNDE4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzMFx1MDQ0Mlx1MDQ0Q1x1MDQ0MVx1MDQ0RiBcdTA0MzJcdTA0NDFcdTA0MzUgPGI+MjkgXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDMyPC9iPi48L3A+XG4gIDwvZGl2PlxuXG4gIDxkaXYgY2xhc3M9XCJydWxlLWJsb2NrXCI+XG4gICAgPGg0Plx1RDgzRFx1RERGQSBcdTA0MUZcdTA0M0VcdTA0M0JcdTA0MzUsIFx1MDQ0MVx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQ0QyBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwPC9oND5cbiAgICA8cD48Yj5cdTA0MUZcdTA0M0VcdTA0M0JcdTA0MzU6PC9iPiAyIFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNlx1MDQzQVx1MDQzOCAoPGI+XHUwNDFCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDRGPC9iPiBcdTA0MzggPGI+XHUwNDFGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDMwXHUwNDRGPC9iPiksIFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzQVx1MDQzOCA8Yj4wXHUyMDEzMjA8L2I+LiA8Yj5cdTA0MTFcdTA0MzBcdTA0MzdcdTA0MzA8L2I+IFx1MjAxNCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQ0XHUwNDM4XHUwNDQ4XHUwNDNBXHUwNDMwIFx1MDQxOFx1MDQzRFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzNVx1MDQ0MFx1MDQzRVx1MDQzMiAoXHUwNDNFXHUwNDMxXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNlx1MDQzQVx1MDQzOCkuIFx1MDQxRFx1MDQzMCBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM1IFx1MDQzQ1x1MDQzRVx1MDQzNlx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0M1x1MDQzM1x1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIuPC9wPlxuICAgIDxwPjxiPlx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMDo8L2I+IFx1MDQyMlx1MDQzMFx1MDQzOVx1MDQzQ1x1MDQzNVx1MDQ0MCBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0M0VcdTA0MzIgXHUyMDE0IDxiPjEvMjk8L2I+LCBcdTA0MTdcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0FcdTA0MzAgXHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDRCIFx1MjAxNCA8Yj4wLzQ8L2I+LiBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0NEIgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQi4gPGI+NzwvYj4gKDMgXHUwNDE0XHUwNDM1XHUwNDQyLiksIFx1MDQzQVx1MDQzQi4gPGI+MTI8L2I+ICg0IFx1MDQxNFx1MDQzNVx1MDQ0Mi4pIFx1MDQzOCBcdTA0M0FcdTA0M0IuIDxiPjE3PC9iPiAoNCBcdTA0MTRcdTA0MzVcdTA0NDIuKS4gXHUwNDExXHUwNDMwXHUwNDM3XHUwNDMwIFx1MDQzRFx1MDQzMCA8Yj5cdTA0M0FcdTA0M0IuIDI8L2I+LCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgXHUyMDE0IDxiPjI8L2I+LCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MjAxNCA8Yj4yPC9iPiwgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4IFx1MjAxNCA8Yj4wPC9iPiAoXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiAzKSwgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDRCIFx1MjAxNCA8Yj4wPC9iPiAoXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiA0KS4gXHUwNDExXHUwNDM4XHUwNDNFXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQ0RiBcdTIwMTQgPGI+MjwvYj4gKFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gOSkuPC9wPlxuICAgIDxwPlx1MjAyMiA8Yj5cdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0NEIgKFx1MDQzQVx1MDQzQi4gNywgMTIsIDE3KTo8L2I+IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzNFx1MDQ0QiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiBcdTIwMTQgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQ0Rlx1MDQ0MiBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UuPC9wPlxuICAgIDxwPlx1MjAyMiA8Yj5cdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCOjwvYj4gMyBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDM0IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzOSAoXHUwNDNFXHUwNDMxXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzNlx1MDQzQVx1MDQzODsgXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDMyXHUwNDQ1XHUwNDNFXHUwNDM0XHUwNDM4XHUwNDQyKSBcdTIwMTQgXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQxQ1x1MDQzOFx1MDQzRCwgXHUwNDEyXHUwNDRCXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDMwIFx1MDQzOCBcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0EuPC9wPlxuICAgIDxwPlx1MjAyMiA8Yj5cdTA0MjJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzAgXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwOjwvYj4gNC1cdTA0NEYgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzNCBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzkgKFx1MDQzRFx1MDQzNSBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgXHUwNDNBXHUwNDNCLiAwKSBcdTIwMTQgXHUwNDNBXHUwNDQzXHUwNDM0XHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDIgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzRVx1MDQzMi48L3A+XG4gICAgPHA+XHUyMDIyIDxiPlx1MDQyM1x1MDQ0MFx1MDQzRVx1MDQzRCBcdTA0M0ZcdTA0M0UgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1OjwvYj4gXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDRCXHUwNDM5IDEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEIFx1MDQzMVx1MDQ0Q1x1MDQ1MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDNFXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM4OiA8Yj4xKSBcdTA0MjJcdTA0NDNcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NEM8L2I+IChcdTA0NDFcdTA0M0RcdTA0MzhcdTA0M0NcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYpIFx1MjE5MiA8Yj4yKSBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgXHUyMjEyMTwvYj4gXHUyMTkyIDxiPjMpIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggMCBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0MzBcdTA0NDIgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCIFx1MDQzRFx1MDQzMCBcdTIyMTIxIFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzQVx1MDQ0MzwvYj4gKFx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzNSBcdTA0M0FcdTA0M0IuIDAgPSBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0MzVcdTA0MzRcdTA0MzAgXHUwNDIwXHUwNDNFXHUwNDRGISkuPC9wPlxuICA8L2Rpdj5cblxuICA8ZGl2IGNsYXNzPVwicnVsZS1ibG9ja1wiPlxuICAgIDxoND5cdTI2OTkgXHUwNDI1XHUwNDNFXHUwNDM0IFx1MDQxOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCAxIFx1MjAxNCBcdTA0MUJcdTA0MUVcdTA0MTNcdTA0MThcdTA0MjFcdTA0MjIgKFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzOFx1MDQzN1x1MDQzMlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQzRSBcdTA0MzggXHUwNDE0XHUwNDMyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1KTwvaDQ+XG4gICAgPHA+PGI+XHUwNDI4XHUwNDMwXHUwNDMzIDEuIFx1MDQxNFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNCAoRDYpOjwvYj48YnIvPlxuICAgIFx1MjAyMiBcdTA0MURcdTA0MzAgXHUwNDNBXHUwNDNCLiA8Yj4wXHUyMDEzMTk8L2I+OiBcdTA0MzJcdTA0M0VcdTA0MzdcdTA0NENcdTA0M0NcdTA0MzhcdTA0NDJcdTA0MzUgPGI+MSBcdTA0MTRcdTA0MzVcdTA0NDIuPC9iPiAoKzEgXHUwNDE0XHUwNDM1XHUwNDQyLiwgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzMCBENiBcdTIyNjQgXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4KS48YnIvPlxuICAgIFx1MjAyMiBcdTA0MTIgPGI+XHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDM1IChcdTA0M0FcdTA0M0IuIDIwKTwvYj46IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQ0Q1x1MDQzQ1x1MDQzOFx1MDQ0Mlx1MDQzNSA8Yj4zIFx1MDQxNFx1MDQzNVx1MDQ0Mi48L2I+ICgrMSBcdTA0MTRcdTA0MzVcdTA0NDIuLCBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwIEQ2IFx1MjI2NCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzgpLjwvcD5cbiAgICA8cD48Yj5cdTA0MjhcdTA0MzBcdTA0MzMgMi4gXHUwNDEyXHUwNDRCXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQxRVx1MDQxNFx1MDQxRFx1MDQxRSBcdTA0MzRcdTA0MzVcdTA0MzlcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzhcdTA0MzU6PC9iPjxici8+XG4gICAgMSkgPGI+XHUwNDE1XHUwNDQ1XHUwNDMwXHUwNDQyXHUwNDRDOjwvYj4gKzEgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDMwIFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSAoMCBcdTA0MTRcdTA0MzVcdTA0NDIuKSBcdTA0MzhcdTA0M0JcdTA0MzggKzIgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM4IFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSAoMSBcdTA0MTRcdTA0MzVcdTA0NDIuKSBcdTIwMTQgXHUwNDIxXHUwNDIyXHUwNDFFXHUwNDFGIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0M0MuPGJyLz5cbiAgICAyKSA8Yj5cdTA0MTdcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzQ6PC9iPiBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgKzEgKFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gNikuIFx1MDQyM1x1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzOCAxXHUyMDEzMyBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDIgPGI+MCBcdTA0MTRcdTA0MzVcdTA0NDIuPC9iPjsgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDNEXHUwNDM4IDRcdTIwMTM2IChcdTA0MzJcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQ1XHUwNDNFXHUwNDM0IDNcdTIxOTI0KSBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDIgPGI+MSBcdTA0MTRcdTA0MzVcdTA0NDIuPC9iPjxici8+XG4gICAgMykgPGI+XHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIChcdTA0M0RcdTA0MzUgXHUwNDMyIFx1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzNSk6PC9iPiBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNSAoKzEgXHUwNDE0XHUwNDM1XHUwNDQyLikgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRVx1MDQ0Mlx1MDQ0QVx1MDQzNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0M0RcdTA0MzAgMSBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0NDMgXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDM3ICgrMiBcdTA0MTRcdTA0MzVcdTA0NDIuKS48YnIvPlxuICAgIDQpIDxiPlx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMiAoXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGIFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQzRSBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDNEXHUwNDM4XHUwNDNDIFx1MjAxNCBcdTA0M0FcdTA0M0IuIDYsIDExIFx1MDQzOFx1MDQzQlx1MDQzOCAxNik6PC9iPiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDNEXHUwNDMwIFx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMiAxIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM5LiBcdTA0MURcdTA0MzBcdTA0MzFcdTA0NDBcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwICgzIFx1MDQzOFx1MDQzQlx1MDQzOCA0IFx1MDQxNFx1MDQzNVx1MDQ0Mi4pIFx1MjAxNCBcdTA0NDNcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyIFx1MDQzOCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzgsIFx1MDQzMCA8Yj5cdTA0MTFcdTA0MzBcdTA0MzdcdTA0MzAgXHUwNDQxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzIFx1MDQzMiBcdTA0NERcdTA0NDJcdTA0M0VcdTA0NDIgXHUwNDM2XHUwNDM1IFx1MDQ0NVx1MDQzRVx1MDQzNCBcdTA0NDhcdTA0MzBcdTA0MzNcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzMlx1MDQ0OFx1MDQ0M1x1MDQ0RVx1MDQ0MVx1MDQ0RiBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0NDM8L2I+Ljxici8+XG4gICAgNSkgPGI+XHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDMwIChcdTA0MzIgXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDM1IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggNCspOjwvYj4gXHUwNDQxXHUwNDMxXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDRDXHUwNDQyXHUwNDM1IDEgXHUwNDE0XHUwNDM1XHUwNDQyLiBcdTIxOTIgXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QiArMSAoXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDQvNCkuIFx1MDQxRlx1MDQ0MFx1MDQzOCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM4XHUwNDM2XHUwNDM1IDQgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0MzBcdTA0NDNcdTA0MzdcdTA0MzUgXHUwNDM0XHUwNDNFIFx1MDQ0MFx1MDQzNVx1MDQzQ1x1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQzMCBcdTA0MzdcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzRcdTA0MzAuPC9wPlxuICA8L2Rpdj5cblxuICA8ZGl2IGNsYXNzPVwicnVsZS1ibG9ja1wiPlxuICAgIDxoND5cdUQ4M0RcdURFRTEgXHUwNDI1XHUwNDNFXHUwNDM0IFx1MDQxOFx1MDQzM1x1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCAyIFx1MjAxNCBcdTA0MTdcdTA0MTBcdTA0MjlcdTA0MThcdTA0MjJcdTA0MURcdTA0MThcdTA0MUEgKFx1MDQxRVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDRCKTwvaDQ+XG4gICAgPHA+XHUwNDEyXHUwNDRCXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQzMCBcdTA0M0ZcdTA0NDNcdTA0M0RcdTA0M0FcdTA0NDJcdTA0MzAgKFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDQxIFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyk6PC9wPlxuICAgIDxwPjxiPjEpIFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzQVx1MDQzOCBcdTA0MzdcdTA0MzAgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IChcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQzXHUwNDMzXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFLCBcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UgMCk6PC9iPjxici8+XG4gICAgXHUyMDIyIDxiPlx1MDQyMlx1MDQ0M1x1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0RcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDQzICgxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4sIFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gMyk6PC9iPiBcdTA0MzNcdTA0MzBcdTA0NDFcdTA0MzhcdTA0NDIgMSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQzMFx1MDQ0Mlx1MDQzMFx1MDQzQVx1MDQzNSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiAoXHUwNDNGXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDQzQ1x1MDQzRVx1MDQzNlx1MDQzRFx1MDQzRSBcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDQxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDMwKS48YnIvPlxuICAgIFx1MjAyMiA8Yj5cdTA0MUNcdTA0MzhcdTA0M0RcdTA0MzAgKDEgXHUwNDE0XHUwNDM1XHUwNDQyLiwgXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiA0IFx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDFcdTA0NTEgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDM1KTo8L2I+IFx1MDQ0MVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0MyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQ0RSBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0NDMgKFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzQ1x1MDQzOFx1MDQzRCkgXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIuIFx1MDQxMlx1MDQzN1x1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0RcdTA0MzAgPGI+MSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QgXHUwNDEyXHUwNDIxXHUwNDE1XHUwNDFDIFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM1PC9iPi4gXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQ0QiBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEY7IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQ0RiA1LVx1MDQ0RSwgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQ0Q1x1MDQ0Mlx1MDQzNSBcdTA0M0JcdTA0NEVcdTA0MzFcdTA0NDNcdTA0NEUgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDQzXHUwNDRFLjwvcD5cbiAgICA8cD48Yj4yKSBcdTA0MTJcdTA0NEJcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDFFXHUwNDE0XHUwNDFEXHUwNDFFIFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNSBcdTA0MzRcdTA0MzVcdTA0MzlcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzhcdTA0MzUgKDAgXHUwNDE0XHUwNDM1XHUwNDQyLik6PC9iPjxici8+XG4gICAgXHUyMDIyIDxiPlx1MDQxMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQjo8L2I+IDEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEIFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzBcdTA0M0NcdTA0M0VcdTA0MzkgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1Ljxici8+XG4gICAgXHUyMDIyIDxiPlx1MDQyMVx1MDQzMFx1MDQzRlx1MDQ1MVx1MDQ0MDo8L2I+IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0QyAxIFx1MDQxQ1x1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiBcdTA0MThcdTA0MUJcdTA0MTggXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0MzdcdTA0MzAgMCBcdTA0MTRcdTA0MzVcdTA0NDIuIChcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgMCBcdTA0M0NcdTA0MzhcdTA0M0QpLjwvcD5cbiAgPC9kaXY+XG5cbiAgPGRpdiBjbGFzcz1cInJ1bGUtYmxvY2tcIj5cbiAgICA8aDQ+XHVEODNFXHVERDgyIFx1MDQyNVx1MDQzRVx1MDQzNCBcdTA0MThcdTA0MzNcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgMyBcdTIwMTQgXHUwNDFGXHUwNDFFXHUwNDEyXHUwNDE1XHUwNDFCXHUwNDE4XHUwNDIyXHUwNDE1XHUwNDFCXHUwNDJDIFx1MDQyMFx1MDQxRVx1MDQyRjwvaDQ+XG4gICAgPHA+PGI+XHUwNDI4XHUwNDMwXHUwNDMzIDEuIFx1MDQxMVx1MDQzOFx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMCAoXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiA5IFx1MDQzMiBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0MzUpPC9iPiBcdTA0M0ZcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QjogXHUwNDNBXHUwNDNCLiAwXHUyMDEzNCAoPGI+KzI8L2I+KSwgXHUwNDNBXHUwNDNCLiA1XHUyMDEzMTIgKDxiPiszPC9iPiksIFx1MDQzQVx1MDQzQi4gMTNcdTIwMTMxOSAoPGI+KzQ8L2I+KSwgXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDMwIFx1MDQzQVx1MDQzQi4gMjAgKDxiPis2PC9iPikuPC9wPlxuICAgIDxwPjxiPlx1MDQyOFx1MDQzMFx1MDQzMyAyLiBcdTA0MTJcdTA0NEJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0EgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDNFXHUwNDMyIChcdTA0MzRcdTA0M0UgMiBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIgXHUwNDM3XHUwNDMwIFx1MDQ0NVx1MDQzRVx1MDQzNCk8L2I+IFx1MDQzMiBcdTA0MjJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0NDMgXHUwNDMyXHUwNDRCXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0MUJcdTA0MzVcdTA0MzJcdTA0NDNcdTA0NEUgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQxRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0MzRcdTA0M0VcdTA0NDBcdTA0M0VcdTA0MzZcdTA0M0FcdTA0NDMgKFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQiBcdTA0M0RcdTA0MzAgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzIFx1MjAxNCBcdTA0MzJcdTA0MzdcdTA0NDBcdTA0NEJcdTA0MzIgXHUwNDQxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzOyBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDQ1XHUwNDNFXHUwNDM0XHUwNDRGXHUwNDQyIFx1MDQzMiBcdTA0NERcdTA0NDJcdTA0M0VcdTA0NDIgXHUwNDM2XHUwNDM1IFx1MDQ0NVx1MDQzRVx1MDQzNCk6PGJyLz5cbiAgICBcdTIwMjIgPGI+XHUwNDIwXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDM4XHUwNDNBICgyIFx1MDQxMVx1MDQzOFx1MDQzRSk6PC9iPiAxIEhQLCBcdTA0NDhcdTA0MzBcdTA0MzMgKzMsIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNSAoMSBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0QsIFx1MDQzRlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMFx1MDQzNVx1MDQ0MikuPGJyLz5cbiAgICBcdTIwMjIgPGI+XHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDNBXHUwNDMwICgzIFx1MDQxMVx1MDQzOFx1MDQzRSk6PC9iPiAxIEhQLCBcdTA0NDhcdTA0MzBcdTA0MzMgKzIsIFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiBcdTA0MzggXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRGXHUwNDM1XHUwNDQyICgxIFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRCwgXHUwNDFEXHUwNDE1IFx1MDQzRlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMFx1MDQzNVx1MDQ0MikuPGJyLz5cbiAgICBcdTIwMjIgPGI+XHUwNDExXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNDXHUwNDNFXHUwNDQyICg1IFx1MDQxMVx1MDQzOFx1MDQzRSk6PC9iPiAyIEhQLCBcdTA0NDhcdTA0MzBcdTA0MzMgKzMsIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNSAoMiBcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0RcdTA0MzAsIFx1MDQzRlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMFx1MDQzNVx1MDQ0MjsgXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0MSAxIEhQIFx1MDQzOFx1MDQzNFx1MDQ1MVx1MDQ0MiBcdTA0MzRcdTA0MzBcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgXHUwNDM4IFx1MDQzMlx1MDQ0MVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0RcdTA0M0UgXHUwNDMxXHUwNDRDXHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQzMCAyIFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzMCkuPC9wPlxuICAgIDxwPjxiPlx1MDQyOFx1MDQzMFx1MDQzMyAzLiBcdTA0MTRcdTA0MzJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgKFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDM1IFx1MDQzMlx1MDQ0Qik6PC9iPiBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDM4XHUwNDM0XHUwNDQzXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0MzUgXHUwNDMyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1LiBcdTA0MURcdTA0MzAgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDM1IFx1MjAxNCAxIFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRCBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0M0MgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0MzUuPGJyLz5cbiAgICBcdTIwMjIgPGI+XHUwMEFCXHUwNDIwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDNBIFx1MDQyMFx1MDQzRVx1MDQ0Rlx1MDBCQiAoMyBcdTA0MTFcdTA0MzhcdTA0M0UgXHUwNDM3XHUwNDMwIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSwgMSBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDM3XHUwNDMwIFx1MDQ0NVx1MDQzRVx1MDQzNCk6PC9iPiBcdTA0MTJcdTA0MjFcdTA0MTUgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDM4IFx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzMFx1MDQ0RVx1MDQ0MiArMSBcdTA0NDhcdTA0MzBcdTA0MzMgXHUwNDMyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1IChcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzggXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDQzXHUwNDQyIFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0Rlx1MDQ0Mlx1MDQ0QykuPC9wPlxuICAgIDxwPjxiPlx1MDQyOFx1MDQzMFx1MDQzMyA0LiBcdTA0MTBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0MzA6PC9iPiBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRGXHUwNDRFXHUwNDQyIFx1MDQxRlx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzMFx1MDQzQVx1MDQzOCBcdTA0MzIgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiwgXHUwNDM3XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNDIFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDNEXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNS4gXHUwNDEyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Nlx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzRVx1MDQzMVx1MDQzNVx1MDQzNFx1MDQzMCBcdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDBcdTA0M0VcdTA0MzI7IFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0RcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQ0MVx1MDQzNFx1MDQzMlx1MDQzOFx1MDQzRFx1MDQ0Q1x1MDQ0Mlx1MDQzNSBcdTA0MjJcdTA0MzBcdTA0MzlcdTA0M0NcdTA0MzVcdTA0NDAgXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzMCArMSAoXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1IDI5LVx1MDQzM1x1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzRcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDIwXHUwNDNFXHUwNDM5KS48L3A+XG4gIDwvZGl2PlxuYDtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQm9hcmRHYW1lU3RhdGUsXG4gIExhbmVJZCxcbiAgTG9nRW50cnksXG4gIFJvbGVJZCxcbiAgU3dhcm1FbnRpdHksXG4gIFN3YXJtS2luZCxcbiAgVmlzdWFsRXZlbnQsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgSU5JVElBTF9DSEFTTVMsXG4gIE1BWF9CSU9NQVNTLFxuICBNQVhfTUlORVMsXG4gIE1BWF9ST1VORFMsXG4gIE1BWF9TUEFXTlNfUEVSX1RVUk4sXG4gIE1BWF9UVVJSRVRTLFxuICBST0NLRVRfRlVFTF9UQVJHRVQsXG4gIFNXQVJNX1JVU0hfQ09TVCxcbiAgU1dBUk1fVU5JVFMsXG4gIGNhbkRlZmVuZGVyQnV5TWluZSxcbiAgY2FuRGVmZW5kZXJCdXlUdXJyZXQsXG4gIGNhbkRlZmVuZGVyU2FwcGVyLFxuICBjYW5EZWZlbmRlclNob290LFxuICBjYW5Mb2dpc3REaXNtYW50bGVCYWNrLFxuICBjYW5Mb2dpc3REaXNtYW50bGVTdGF5LFxuICBjYW5Mb2dpc3RGdWVsUm9ja2V0LFxuICBjYW5Mb2dpc3RJbnZlc3RDaGFzbSxcbiAgY2FuTG9naXN0TW92ZTEsXG4gIGNhbkxvZ2lzdE1vdmUyLFxuICBjYW5Mb2dpc3RVcGdyYWRlUG93ZXIsXG4gIGNhbk92ZXJzZWVyUnVzaCxcbiAgY2FuT3ZlcnNlZXJTcGF3bixcbiAgZm9ybWF0Q29vcmQsXG4gIGdldEJpb21hc3NJbmNvbWUsXG4gIGdldE1pbmVBdCxcbiAgZ2V0TWluZXNJbkJhc2Vab25lLFxuICBnZXRQb3dlclVwZ3JhZGVDb3N0LFxuICBnZXRTcGF3blBvaW50Q2VsbCxcbiAgaXNJbkJhc2Vab25lLFxuICBpc0luU2hvb3RSYW5nZSxcbn0gZnJvbSAnLi9ydWxlcyc7XG5cbmludGVyZmFjZSBTY2hlZHVsZWRTdGVwIHtcbiAgZGVsYXk6IG51bWJlcjtcbiAgZm46ICgpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lRW5naW5lIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHN0YXRlOiBCb2FyZEdhbWVTdGF0ZTtcbiAgcHJpdmF0ZSBxdWV1ZTogU2NoZWR1bGVkU3RlcFtdID0gW107XG4gIHB1YmxpYyBmYXN0Rm9yd2FyZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuYnVpbGRJbml0aWFsU3RhdGUoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkSW5pdGlhbFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyk6IEJvYXJkR2FtZVN0YXRlIHtcbiAgICBjb25zdCBzdDogQm9hcmRHYW1lU3RhdGUgPSB7XG4gICAgICBzY3JlZW4sXG4gICAgICByb3VuZDogMSxcbiAgICAgIGFjdGl2ZVJvbGU6ICdsb2dpc3QnLFxuICAgICAgc3ViUGhhc2U6ICdsb2dpc3RfZGljZScsXG5cbiAgICAgIGJhc2VQb3M6IDIsXG4gICAgICBwb3dlcjogMixcbiAgICAgIHBhcnRzOiAyLFxuICAgICAgdHVycmV0czogMCxcbiAgICAgIHJvY2tldEZ1ZWw6IDAsXG5cbiAgICAgIGNoYXNtczogSU5JVElBTF9DSEFTTVMubWFwKChjKSA9PiAoeyAuLi5jLCBpbnZlc3RlZDogMCwgY2xlYXJlZDogZmFsc2UgfSkpLFxuICAgICAgbWluZXM6IFtdLFxuICAgICAgc3dhcm1zOiBbXSxcbiAgICAgIG5leHRNaW5lSWQ6IDEsXG4gICAgICBuZXh0U3dhcm1JZDogMSxcblxuICAgICAgYmlvbWFzczogMixcbiAgICAgIHNwYXduc1RoaXNUdXJuOiAwLFxuICAgICAgcnVzaFVzZWRUaGlzVHVybjogZmFsc2UsXG5cbiAgICAgIGxhc3REaWNlOiBudWxsLFxuICAgICAgZGVmZW5kZXJBY3Rpb25Eb25lOiBmYWxzZSxcbiAgICAgIHBoYXNlQnVzeTogZmFsc2UsXG5cbiAgICAgIHJlc3VsdDogbnVsbCxcbiAgICAgIGxvZ3M6IFtdLFxuICAgICAgbmV4dExvZ0lkOiAxLFxuICAgIH07XG5cbiAgICB0aGlzLnB1c2hMb2dUbyhcbiAgICAgIHN0LFxuICAgICAgbnVsbCxcbiAgICAgICdpbmZvJyxcbiAgICAgIGBcdTA0MUZcdTA0MzBcdTA0NDBcdTA0NDJcdTA0MzhcdTA0NEYgXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDQyXHUwNDMwICgyIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzOFx1MDQzMiAxKTogXHUwNDExXHUwNDMwXHUwNDM3XHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0IuIDIgKFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRC4gMiwgMiBcdTA0MTRcdTA0MzVcdTA0NDIuKS4gXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDRCOiA3ICgzXHUwNDE0KSwgMTIgKDRcdTA0MTQpLCAxNyAoNFx1MDQxNCkuIFx1MDQxQlx1MDQzOFx1MDQzQ1x1MDQzOFx1MDQ0MjogJHtNQVhfUk9VTkRTfSBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0M0VcdTA0MzIuYFxuICAgICk7XG4gICAgcmV0dXJuIHN0O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnF1ZXVlID0gW107XG4gICAgdGhpcy5mYXN0Rm9yd2FyZCA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmJ1aWxkSW5pdGlhbFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcHVzaExvZ1RvKFxuICAgIHN0OiBCb2FyZEdhbWVTdGF0ZSxcbiAgICByb2xlOiBSb2xlSWQgfCBudWxsLFxuICAgIHRvbmU6IExvZ0VudHJ5Wyd0b25lJ10sXG4gICAgdGV4dDogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIHN0LmxvZ3MudW5zaGlmdCh7XG4gICAgICBpZDogc3QubmV4dExvZ0lkKyssXG4gICAgICByb3VuZDogc3Qucm91bmQsXG4gICAgICByb2xlLFxuICAgICAgdG9uZSxcbiAgICAgIHRleHQsXG4gICAgfSk7XG4gICAgaWYgKHN0LmxvZ3MubGVuZ3RoID4gOTApIHtcbiAgICAgIHN0LmxvZ3MubGVuZ3RoID0gOTA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsb2cocm9sZTogUm9sZUlkIHwgbnVsbCwgdG9uZTogTG9nRW50cnlbJ3RvbmUnXSwgdGV4dDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5wdXNoTG9nVG8odGhpcy5zdGF0ZSwgcm9sZSwgdG9uZSwgdGV4dCk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRWaXN1YWwoZXY6IFZpc3VhbEV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCd2aXN1YWxFdmVudCcsIGV2KTtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFRVUk4gMTogTE9HSVNUID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHVibGljIHJvbGxMb2dpc3REaWNlKGZvcmNlZFJvbGw/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVJvbGUgIT09ICdsb2dpc3QnIHx8XG4gICAgICB0aGlzLnN0YXRlLnN1YlBoYXNlICE9PSAnbG9naXN0X2RpY2UnIHx8XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlQnVzeVxuICAgICkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHJvbGwgPVxuICAgICAgZm9yY2VkUm9sbCAhPT0gdW5kZWZpbmVkXG4gICAgICAgID8gTWF0aC5tYXgoMSwgTWF0aC5taW4oNiwgTWF0aC5mbG9vcihmb3JjZWRSb2xsKSkpXG4gICAgICAgIDogMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDYpO1xuXG4gICAgY29uc3QgaW5TaWxvID0gdGhpcy5zdGF0ZS5iYXNlUG9zID09PSAyMDtcbiAgICBjb25zdCBiYXNlUGFydHMgPSBpblNpbG8gPyAzIDogMTtcbiAgICBjb25zdCBib251c1BhcnQgPSByb2xsIDw9IHRoaXMuc3RhdGUucG93ZXI7XG4gICAgY29uc3QgdG90YWxQYXJ0cyA9IGJhc2VQYXJ0cyArIChib251c1BhcnQgPyAxIDogMCk7XG5cbiAgICB0aGlzLnN0YXRlLnBhcnRzICs9IHRvdGFsUGFydHM7XG5cbiAgICBjb25zdCBzdW1tYXJ5ID0gYm9udXNQYXJ0XG4gICAgICA/IGArJHt0b3RhbFBhcnRzfSBcdTA0MTRcdTA0MzVcdTA0NDIuIChcdTA0MzFcdTA0MzBcdTA0MzdcdTA0MzAgKyR7YmFzZVBhcnRzfSwgRDZcdTIyNjQke3RoaXMuc3RhdGUucG93ZXJ9ICsxKWBcbiAgICAgIDogYCske3RvdGFsUGFydHN9IFx1MDQxNFx1MDQzNVx1MDQ0Mi4gKEQ2PiR7dGhpcy5zdGF0ZS5wb3dlcn0pYDtcblxuICAgIHRoaXMuc3RhdGUubGFzdERpY2UgPSB7XG4gICAgICByb2xsLFxuICAgICAgYmFzZVBhcnRzLFxuICAgICAgYm9udXNQYXJ0LFxuICAgICAgdG90YWxQYXJ0cyxcbiAgICAgIGluU2lsbyxcbiAgICAgIHN1bW1hcnksXG4gICAgfTtcblxuICAgIHRoaXMubG9nKCdsb2dpc3QnLCBib251c1BhcnQgPyAnZ29vZCcgOiAnaW5mbycsIGBcdUQ4M0NcdURGQjIgXHUwNDFCXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzOFx1MDQzQiBbJHtyb2xsfV06ICR7c3VtbWFyeX0uIFx1MDQxMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzRTogJHt0aGlzLnN0YXRlLnBhcnRzfSBcdTA0MTRcdTA0MzVcdTA0NDIuYCk7XG4gICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ2RpY2UnLCByb2xsLCBiYXNlUGFydHMsIGJvbnVzUGFydCwgdG90YWxQYXJ0cyB9KTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAncGFydEdhaW4nLCBhbW91bnQ6IHRvdGFsUGFydHMsIHNvdXJjZTogJ2RpY2UnIH0pO1xuXG4gICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSA9ICdsb2dpc3RfYWN0aW9uJztcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGRvTG9naXN0TW92ZTEoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLmlzTG9naXN0QWN0aW9uUmVhZHkoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNoZWNrID0gY2FuTG9naXN0TW92ZTEodGhpcy5zdGF0ZSk7XG4gICAgaWYgKCFjaGVjay5hbGxvd2VkKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBmcm9tID0gdGhpcy5zdGF0ZS5iYXNlUG9zO1xuICAgIHRoaXMuc3RhdGUuYmFzZVBvcyA9IGNoZWNrLnRhcmdldFBvcztcbiAgICB0aGlzLmxvZygnbG9naXN0JywgJ2luZm8nLCBgXHUyNUI2IFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MjogXHUwNDE1XHUwNDQ1XHUwNDMwXHUwNDQyXHUwNDRDICsxICgwIFx1MDQxNFx1MDQzNVx1MDQ0Mi4pOiBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0MzAgXHUwNDNBXHUwNDNCLiAke2Zyb219IFx1MjE5MiAke3RoaXMuc3RhdGUuYmFzZVBvc30uYCk7XG4gICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ2Jhc2VNb3ZlJywgZnJvbSwgdG86IHRoaXMuc3RhdGUuYmFzZVBvcywgYm9vc3Q6IGZhbHNlIH0pO1xuICAgIHRoaXMuc3RhcnREZWZlbmRlclR1cm4oKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkb0xvZ2lzdE1vdmUyKCk6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5pc0xvZ2lzdEFjdGlvblJlYWR5KCkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaGVjayA9IGNhbkxvZ2lzdE1vdmUyKHRoaXMuc3RhdGUpO1xuICAgIGlmICghY2hlY2suYWxsb3dlZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgZnJvbSA9IHRoaXMuc3RhdGUuYmFzZVBvcztcbiAgICB0aGlzLnN0YXRlLnBhcnRzIC09IDE7XG4gICAgdGhpcy5zdGF0ZS5iYXNlUG9zID0gY2hlY2sudGFyZ2V0UG9zO1xuICAgIHRoaXMubG9nKCdsb2dpc3QnLCAnZ29vZCcsIGBcdUQ4M0RcdUREMjUgXHUwNDFCXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyOiBcdTA0MTVcdTA0NDVcdTA0MzBcdTA0NDJcdTA0NEMgKzIgKDEgXHUwNDE0XHUwNDM1XHUwNDQyLik6IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0M0FcdTA0M0IuICR7ZnJvbX0gXHUyMTkyICR7dGhpcy5zdGF0ZS5iYXNlUG9zfS5gKTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAnYmFzZU1vdmUnLCBmcm9tLCB0bzogdGhpcy5zdGF0ZS5iYXNlUG9zLCBib29zdDogdHJ1ZSB9KTtcbiAgICB0aGlzLnN0YXJ0RGVmZW5kZXJUdXJuKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZG9Mb2dpc3RVcGdyYWRlUG93ZXIoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLmlzTG9naXN0QWN0aW9uUmVhZHkoKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNoZWNrID0gY2FuTG9naXN0VXBncmFkZVBvd2VyKHRoaXMuc3RhdGUpO1xuICAgIGlmICghY2hlY2suYWxsb3dlZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5wYXJ0cyAtPSBjaGVjay5jb3N0O1xuICAgIHRoaXMuc3RhdGUucG93ZXIgKz0gMTtcbiAgICBjb25zdCBjb3N0VHh0ID0gY2hlY2suY29zdCA+IDAgPyBgJHtjaGVjay5jb3N0fSBcdTA0MTRcdTA0MzVcdTA0NDIuYCA6ICcwIFx1MDQxNFx1MDQzNVx1MDQ0Mi4nO1xuICAgIHRoaXMubG9nKCdsb2dpc3QnLCAnZ29vZCcsIGBcdUQ4M0RcdUREMEIgXHUwNDFCXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyOiBcdTA0MTdcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzQgKCR7Y29zdFR4dH0pIFx1MjE5MiBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgJHt0aGlzLnN0YXRlLnBvd2VyfS82LmApO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdwb3dlclVwJywgcG93ZXI6IHRoaXMuc3RhdGUucG93ZXIgfSk7XG4gICAgdGhpcy5zdGFydERlZmVuZGVyVHVybigpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvTG9naXN0RGlzbWFudGxlU3RheSgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNMb2dpc3RBY3Rpb25SZWFkeSgpIHx8ICFjYW5Mb2dpc3REaXNtYW50bGVTdGF5KHRoaXMuc3RhdGUpKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLnBhcnRzICs9IDE7XG4gICAgdGhpcy5sb2coJ2xvZ2lzdCcsICdnb29kJywgYFx1RDgzRFx1REQyNyBcdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDI6IFx1MDQyMFx1MDQzMFx1MDQzN1x1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM1IFx1MjE5MiArMSBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgKFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzRSAke3RoaXMuc3RhdGUucGFydHN9KS5gKTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAncGFydEdhaW4nLCBhbW91bnQ6IDEsIHNvdXJjZTogJ2Rpc21hbnRsZScgfSk7XG4gICAgdGhpcy5zdGFydERlZmVuZGVyVHVybigpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvTG9naXN0RGlzbWFudGxlQmFjaygpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNMb2dpc3RBY3Rpb25SZWFkeSgpIHx8ICFjYW5Mb2dpc3REaXNtYW50bGVCYWNrKHRoaXMuc3RhdGUpKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBmcm9tID0gdGhpcy5zdGF0ZS5iYXNlUG9zO1xuICAgIHRoaXMuc3RhdGUuYmFzZVBvcyAtPSAxO1xuICAgIHRoaXMuc3RhdGUucGFydHMgKz0gMjtcbiAgICB0aGlzLmxvZygnbG9naXN0JywgJ2dvb2QnLCBgXHVEODNEXHVERDI3IFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MjogXHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzRSBcdTA0NDFcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0MgKFx1MDQzQVx1MDQzQi4gJHtmcm9tfSBcdTIxOTIgJHt0aGlzLnN0YXRlLmJhc2VQb3N9KSBcdTIxOTIgKzIgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IWApO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdiYXNlTW92ZScsIGZyb20sIHRvOiB0aGlzLnN0YXRlLmJhc2VQb3MsIGJvb3N0OiBmYWxzZSB9KTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAncGFydEdhaW4nLCBhbW91bnQ6IDIsIHNvdXJjZTogJ2Rpc21hbnRsZScgfSk7XG4gICAgdGhpcy5zdGFydERlZmVuZGVyVHVybigpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvTG9naXN0SW52ZXN0Q2hhc20oYW1vdW50OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNMb2dpc3RBY3Rpb25SZWFkeSgpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2hlY2sgPSBjYW5Mb2dpc3RJbnZlc3RDaGFzbSh0aGlzLnN0YXRlKTtcbiAgICBpZiAoIWNoZWNrLmFsbG93ZWQgfHwgIWNoZWNrLmNoYXNtKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBjbGVhbkFtb3VudCA9IE1hdGgubWF4KDEsIE1hdGgubWluKGNoZWNrLm1heEludmVzdCwgTWF0aC5mbG9vcihhbW91bnQpKSk7XG4gICAgaWYgKGNsZWFuQW1vdW50IDwgMSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgY2hhc20gPSBjaGVjay5jaGFzbTtcbiAgICB0aGlzLnN0YXRlLnBhcnRzIC09IGNsZWFuQW1vdW50O1xuICAgIGNoYXNtLmludmVzdGVkICs9IGNsZWFuQW1vdW50O1xuXG4gICAgaWYgKGNoYXNtLmludmVzdGVkID49IGNoYXNtLmNvc3QpIHtcbiAgICAgIGNoYXNtLmNsZWFyZWQgPSB0cnVlO1xuICAgICAgY29uc3QgZnJvbSA9IHRoaXMuc3RhdGUuYmFzZVBvcztcbiAgICAgIHRoaXMuc3RhdGUuYmFzZVBvcyA9IGNoYXNtLmNlbGw7XG4gICAgICB0aGlzLmxvZyhcbiAgICAgICAgJ2xvZ2lzdCcsXG4gICAgICAgICdnb29kJyxcbiAgICAgICAgYFx1RDgzRVx1RERGMSBcdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDMyXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDNCICR7Y2xlYW5BbW91bnR9IFx1MDQxNFx1MDQzNVx1MDQ0Mi4gXHUwNDMyIFx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMiAoXHUwNDNBXHUwNDNCLiAke2NoYXNtLmNlbGx9KSBcdTIwMTQgXHUwNDFFXHUwNDExXHUwNDIwXHUwNDJCXHUwNDEyIFx1MDQyM1x1MDQxMVx1MDQyMFx1MDQxMFx1MDQxRCEgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDMwIFx1MDQ0MVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0MyBcdTA0NDhcdTA0MzBcdTA0MzNcdTA0M0RcdTA0NDNcdTA0M0JcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQi4gJHtjaGFzbS5jZWxsfSFgXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0VmlzdWFsKHtcbiAgICAgICAgdHlwZTogJ2NoYXNtSW52ZXN0JyxcbiAgICAgICAgY2VsbDogY2hhc20uY2VsbCxcbiAgICAgICAgYW1vdW50OiBjbGVhbkFtb3VudCxcbiAgICAgICAgaW52ZXN0ZWQ6IGNoYXNtLmludmVzdGVkLFxuICAgICAgICBjb3N0OiBjaGFzbS5jb3N0LFxuICAgICAgICBjbGVhcmVkOiB0cnVlLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAnYmFzZU1vdmUnLCBmcm9tLCB0bzogdGhpcy5zdGF0ZS5iYXNlUG9zLCBib29zdDogZmFsc2UgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubG9nKFxuICAgICAgICAnbG9naXN0JyxcbiAgICAgICAgJ2dvb2QnLFxuICAgICAgICBgXHVEODNFXHVEREYxIFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0MzJcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzhcdTA0M0IgJHtjbGVhbkFtb3VudH0gXHUwNDE0XHUwNDM1XHUwNDQyLiBcdTA0MzIgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyIChcdTA0M0FcdTA0M0IuICR7Y2hhc20uY2VsbH0pOiAke2NoYXNtLmludmVzdGVkfS8ke2NoYXNtLmNvc3R9LmBcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXRWaXN1YWwoe1xuICAgICAgICB0eXBlOiAnY2hhc21JbnZlc3QnLFxuICAgICAgICBjZWxsOiBjaGFzbS5jZWxsLFxuICAgICAgICBhbW91bnQ6IGNsZWFuQW1vdW50LFxuICAgICAgICBpbnZlc3RlZDogY2hhc20uaW52ZXN0ZWQsXG4gICAgICAgIGNvc3Q6IGNoYXNtLmNvc3QsXG4gICAgICAgIGNsZWFyZWQ6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGFydERlZmVuZGVyVHVybigpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvTG9naXN0RnVlbFJvY2tldCgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNMb2dpc3RBY3Rpb25SZWFkeSgpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2hlY2sgPSBjYW5Mb2dpc3RGdWVsUm9ja2V0KHRoaXMuc3RhdGUpO1xuICAgIGlmICghY2hlY2suYWxsb3dlZCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5wYXJ0cyAtPSAxO1xuICAgIHRoaXMuc3RhdGUucm9ja2V0RnVlbCArPSAxO1xuICAgIHRoaXMubG9nKFxuICAgICAgJ2xvZ2lzdCcsXG4gICAgICAnZ29vZCcsXG4gICAgICBgXHVEODNEXHVERTgwIFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MjogXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQyMFx1MDQzMFx1MDQzQVx1MDQzNVx1MDQ0Mlx1MDQ0QiAoLTEgXHUwNDE0XHUwNDM1XHUwNDQyLikgXHUyMTkyICR7dGhpcy5zdGF0ZS5yb2NrZXRGdWVsfS8ke1JPQ0tFVF9GVUVMX1RBUkdFVH0hYFxuICAgICk7XG4gICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ3JvY2tldEZ1ZWwnLCBmdWVsOiB0aGlzLnN0YXRlLnJvY2tldEZ1ZWwgfSk7XG4gICAgdGhpcy5zdGFydERlZmVuZGVyVHVybigpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBpc0xvZ2lzdEFjdGlvblJlYWR5KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVJvbGUgPT09ICdsb2dpc3QnICYmXG4gICAgICB0aGlzLnN0YXRlLnN1YlBoYXNlID09PSAnbG9naXN0X2FjdGlvbicgJiZcbiAgICAgICF0aGlzLnN0YXRlLnBoYXNlQnVzeVxuICAgICk7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBUVVJOIDI6IERFRkVOREVSID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHJpdmF0ZSBzdGFydERlZmVuZGVyVHVybigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZVJvbGUgPSAnZGVmZW5kZXInO1xuICAgIHRoaXMuc3RhdGUuc3ViUGhhc2UgPSAnZGVmZW5kZXJfdHVybic7XG4gICAgdGhpcy5zdGF0ZS5kZWZlbmRlckFjdGlvbkRvbmUgPSBmYWxzZTtcbiAgICB0aGlzLmxvZygnZGVmZW5kZXInLCAnaW5mbycsIGBcdUQ4M0RcdURFRTEgXHUwNDI1XHUwNDNFXHUwNDM0IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0M0EgXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBXHUwNDQzIChcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4OiAke3RoaXMuc3RhdGUucGFydHN9KS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBpc0RlZmVuZGVyUmVhZHkoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiZcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm9sZSA9PT0gJ2RlZmVuZGVyJyAmJlxuICAgICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSA9PT0gJ2RlZmVuZGVyX3R1cm4nICYmXG4gICAgICAhdGhpcy5zdGF0ZS5waGFzZUJ1c3lcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBpc0NlbGxFbXB0eUZvck1pbmUobGFuZTogTGFuZUlkLCBwb3M6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICghaXNJbkJhc2Vab25lKHRoaXMuc3RhdGUuYmFzZVBvcywgcG9zKSkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGhhc01pbmUgPSB0aGlzLnN0YXRlLm1pbmVzLnNvbWUoKG0pID0+IG0ubGFuZSA9PT0gbGFuZSAmJiBtLnBvcyA9PT0gcG9zKTtcbiAgICBjb25zdCBoYXNCdWcgPSB0aGlzLnN0YXRlLnN3YXJtcy5zb21lKChzKSA9PiBzLmxhbmUgPT09IGxhbmUgJiYgcy5wb3MgPT09IHBvcyk7XG4gICAgcmV0dXJuICFoYXNNaW5lICYmICFoYXNCdWc7XG4gIH1cblxuICBwdWJsaWMgZG9EZWZlbmRlckJ1eVR1cnJldCgpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNEZWZlbmRlclJlYWR5KCkgfHwgIWNhbkRlZmVuZGVyQnV5VHVycmV0KHRoaXMuc3RhdGUpKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnN0YXRlLnBhcnRzIC09IDE7XG4gICAgdGhpcy5zdGF0ZS50dXJyZXRzICs9IDE7XG4gICAgdGhpcy5sb2coJ2RlZmVuZGVyJywgJ2dvb2QnLCBgXHVEODNEXHVERUUxIFx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzRFx1MDQzOFx1MDQzQSBcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0M0IgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDICgxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4pIFx1MjE5MiBcdTA0M0RcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1ICR7dGhpcy5zdGF0ZS50dXJyZXRzfS8ke01BWF9UVVJSRVRTfS5gKTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAndHVycmV0QnVpbHQnLCB0dXJyZXRzOiB0aGlzLnN0YXRlLnR1cnJldHMgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBkb0RlZmVuZGVyQnV5TWluZShsYW5lOiBMYW5lSWQsIHBvczogbnVtYmVyLCByZWxvY2F0ZU1pbmVJZD86IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICghdGhpcy5pc0RlZmVuZGVyUmVhZHkoKSB8fCAhY2FuRGVmZW5kZXJCdXlNaW5lKHRoaXMuc3RhdGUpKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKCF0aGlzLmlzQ2VsbEVtcHR5Rm9yTWluZShsYW5lLCBwb3MpKSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5taW5lcy5sZW5ndGggPj0gTUFYX01JTkVTKSB7XG4gICAgICBjb25zdCB0YXJnZXRNaW5lID1cbiAgICAgICAgcmVsb2NhdGVNaW5lSWQgIT09IHVuZGVmaW5lZFxuICAgICAgICAgID8gdGhpcy5zdGF0ZS5taW5lcy5maW5kKChtKSA9PiBtLmlkID09PSByZWxvY2F0ZU1pbmVJZClcbiAgICAgICAgICA6IHRoaXMuc3RhdGUubWluZXNbMF07XG4gICAgICBpZiAoIXRhcmdldE1pbmUpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IGZyb21MYW5lID0gdGFyZ2V0TWluZS5sYW5lO1xuICAgICAgY29uc3QgZnJvbVBvcyA9IHRhcmdldE1pbmUucG9zO1xuICAgICAgY29uc3Qgb2xkQ29vcmQgPSBmb3JtYXRDb29yZChmcm9tTGFuZSwgZnJvbVBvcyk7XG4gICAgICB0aGlzLnN0YXRlLnBhcnRzIC09IDE7XG4gICAgICB0YXJnZXRNaW5lLmxhbmUgPSBsYW5lO1xuICAgICAgdGFyZ2V0TWluZS5wb3MgPSBwb3M7XG4gICAgICB0aGlzLmxvZyhcbiAgICAgICAgJ2RlZmVuZGVyJyxcbiAgICAgICAgJ2dvb2QnLFxuICAgICAgICBgXHVEODNEXHVEQ0EzIFx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzRFx1MDQzOFx1MDQzQSBcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0M0IgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzICgxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4sIFx1MDQzQlx1MDQzOFx1MDQzQ1x1MDQzOFx1MDQ0MiAke01BWF9NSU5FU30pOiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzAgJHtvbGRDb29yZH0gXHUyMTkyICR7Zm9ybWF0Q29vcmQobGFuZSwgcG9zKX0uYFxuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFZpc3VhbCh7XG4gICAgICAgIHR5cGU6ICdtaW5lUGxhY2VkJyxcbiAgICAgICAgbGFuZSxcbiAgICAgICAgcG9zLFxuICAgICAgICByZWxvY2F0ZWQ6IHRydWUsXG4gICAgICAgIGZyb21MYW5lLFxuICAgICAgICBmcm9tUG9zLFxuICAgICAgICBtaW5lSWQ6IHRhcmdldE1pbmUuaWQsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZS5wYXJ0cyAtPSAxO1xuICAgICAgY29uc3QgbmV3TWluZUlkID0gdGhpcy5zdGF0ZS5uZXh0TWluZUlkKys7XG4gICAgICB0aGlzLnN0YXRlLm1pbmVzLnB1c2goeyBpZDogbmV3TWluZUlkLCBsYW5lLCBwb3MgfSk7XG4gICAgICB0aGlzLmxvZyhcbiAgICAgICAgJ2RlZmVuZGVyJyxcbiAgICAgICAgJ2dvb2QnLFxuICAgICAgICBgXHVEODNEXHVEQ0EzIFx1MDQxN1x1MDQzMFx1MDQ0OVx1MDQzOFx1MDQ0Mlx1MDQzRFx1MDQzOFx1MDQzQSBcdTA0M0FcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0M0IgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzICgxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4pIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0M0IgXHUwNDNEXHUwNDMwICR7Zm9ybWF0Q29vcmQobGFuZSwgcG9zKX0gKCR7dGhpcy5zdGF0ZS5taW5lcy5sZW5ndGh9LyR7TUFYX01JTkVTfSkuYFxuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdtaW5lUGxhY2VkJywgbGFuZSwgcG9zLCByZWxvY2F0ZWQ6IGZhbHNlLCBtaW5lSWQ6IG5ld01pbmVJZCB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvRGVmZW5kZXJTaG9vdChzd2FybUlkOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNEZWZlbmRlclJlYWR5KCkgfHwgIWNhbkRlZmVuZGVyU2hvb3QodGhpcy5zdGF0ZSkpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IGlkeCA9IHRoaXMuc3RhdGUuc3dhcm1zLmZpbmRJbmRleCgocykgPT4gcy5pZCA9PT0gc3dhcm1JZCk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzdyA9IHRoaXMuc3RhdGUuc3dhcm1zW2lkeF07XG4gICAgaWYgKCFpc0luU2hvb3RSYW5nZSh0aGlzLnN0YXRlLmJhc2VQb3MsIHN3LnBvcykpIHJldHVybiBmYWxzZTtcblxuICAgIGNvbnN0IHVuaXQgPSBTV0FSTV9VTklUU1tzdy5raW5kXTtcbiAgICBzdy5ocCAtPSAxO1xuICAgIGNvbnN0IGtpbGxlZCA9IHN3LmhwIDw9IDA7XG4gICAgaWYgKGtpbGxlZCkge1xuICAgICAgdGhpcy5zdGF0ZS5zd2FybXMuc3BsaWNlKGlkeCwgMSk7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuZGVmZW5kZXJBY3Rpb25Eb25lID0gdHJ1ZTtcblxuICAgIHRoaXMubG9nKFxuICAgICAgJ2RlZmVuZGVyJyxcbiAgICAgICdnb29kJyxcbiAgICAgIGtpbGxlZFxuICAgICAgICA/IGBcdUQ4M0NcdURGQUYgXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBOiBcdTA0MTJcdTA0NEJcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzVcdTA0M0IgKDAgXHUwNDE0XHUwNDM1XHUwNDQyLikgXHUwNDQzXHUwNDNEXHUwNDM4XHUwNDQ3XHUwNDQyXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDNCICR7dW5pdC5uYW1lfSBcdTA0M0RcdTA0MzAgJHtmb3JtYXRDb29yZChzdy5sYW5lLCBzdy5wb3MpfSFgXG4gICAgICAgIDogYFx1RDgzQ1x1REZBRiBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0E6IFx1MDQxMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQiAoMCBcdTA0MTRcdTA0MzVcdTA0NDIuKSBcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0M0IgJHt1bml0Lm5hbWV9IFx1MDQzRFx1MDQzMCAke2Zvcm1hdENvb3JkKHN3LmxhbmUsIHN3LnBvcyl9IChcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgJHtzdy5ocH0vJHtzdy5tYXhIcH0gSFApLmBcbiAgICApO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdkZWZlbmRlclNob3QnLCBzd2FybUlkOiBzdy5pZCwgbGFuZTogc3cubGFuZSwgcG9zOiBzdy5wb3MsIGtpbGxlZCwga2luZDogc3cua2luZCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvRGVmZW5kZXJTYXBwZXIobGFuZTogTGFuZUlkLCBwb3M6IG51bWJlciwgcmVsb2NhdGVNaW5lSWQ/OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAoIXRoaXMuaXNEZWZlbmRlclJlYWR5KCkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjaGVjayA9IGNhbkRlZmVuZGVyU2FwcGVyKHRoaXMuc3RhdGUpO1xuICAgIGlmICghY2hlY2suYWxsb3dlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICghdGhpcy5pc0NlbGxFbXB0eUZvck1pbmUobGFuZSwgcG9zKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgaWYgKGNoZWNrLm1vZGUgPT09ICdmcmVlX25ldycpIHtcbiAgICAgIGNvbnN0IG5ld01pbmVJZCA9IHRoaXMuc3RhdGUubmV4dE1pbmVJZCsrO1xuICAgICAgdGhpcy5zdGF0ZS5taW5lcy5wdXNoKHsgaWQ6IG5ld01pbmVJZCwgbGFuZSwgcG9zIH0pO1xuICAgICAgdGhpcy5zdGF0ZS5kZWZlbmRlckFjdGlvbkRvbmUgPSB0cnVlO1xuICAgICAgdGhpcy5sb2coXG4gICAgICAgICdkZWZlbmRlcicsXG4gICAgICAgICdnb29kJyxcbiAgICAgICAgYFx1RDgzRFx1REQyNyBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EgKFx1MDQyMVx1MDQzMFx1MDQzRlx1MDQ1MVx1MDQ0MCwgMCBcdTA0MTRcdTA0MzVcdTA0NDIuKTogXHUwNDMyIFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzNSAwIFx1MDQzQ1x1MDQzOFx1MDQzRCBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDNCIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDNEXHUwNDMwICR7Zm9ybWF0Q29vcmQobGFuZSwgcG9zKX0hYFxuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdtaW5lUGxhY2VkJywgbGFuZSwgcG9zLCByZWxvY2F0ZWQ6IGZhbHNlLCBtaW5lSWQ6IG5ld01pbmVJZCB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcG9vbCA9XG4gICAgICAgIGNoZWNrLm1vZGUgPT09ICdyZWxvY2F0ZV96b25lJyA/IGdldE1pbmVzSW5CYXNlWm9uZSh0aGlzLnN0YXRlKSA6IHRoaXMuc3RhdGUubWluZXM7XG4gICAgICBjb25zdCBtaW5lID1cbiAgICAgICAgcmVsb2NhdGVNaW5lSWQgIT09IHVuZGVmaW5lZCA/IHBvb2wuZmluZCgobSkgPT4gbS5pZCA9PT0gcmVsb2NhdGVNaW5lSWQpIDogcG9vbFswXTtcbiAgICAgIGlmICghbWluZSkgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgZnJvbUxhbmUgPSBtaW5lLmxhbmU7XG4gICAgICBjb25zdCBmcm9tUG9zID0gbWluZS5wb3M7XG4gICAgICBjb25zdCBvbGRDb29yZCA9IGZvcm1hdENvb3JkKGZyb21MYW5lLCBmcm9tUG9zKTtcbiAgICAgIG1pbmUubGFuZSA9IGxhbmU7XG4gICAgICBtaW5lLnBvcyA9IHBvcztcbiAgICAgIHRoaXMuc3RhdGUuZGVmZW5kZXJBY3Rpb25Eb25lID0gdHJ1ZTtcbiAgICAgIHRoaXMubG9nKFxuICAgICAgICAnZGVmZW5kZXInLFxuICAgICAgICAnZ29vZCcsXG4gICAgICAgIGBcdUQ4M0RcdUREMjcgXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBIChcdTA0MjFcdTA0MzBcdTA0M0ZcdTA0NTFcdTA0NDAsIDAgXHUwNDE0XHUwNDM1XHUwNDQyLik6IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQzQiBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NDMgJHtvbGRDb29yZH0gXHUyMTkyICR7Zm9ybWF0Q29vcmQobGFuZSwgcG9zKX0uYFxuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFZpc3VhbCh7XG4gICAgICAgIHR5cGU6ICdtaW5lUGxhY2VkJyxcbiAgICAgICAgbGFuZSxcbiAgICAgICAgcG9zLFxuICAgICAgICByZWxvY2F0ZWQ6IHRydWUsXG4gICAgICAgIGZyb21MYW5lLFxuICAgICAgICBmcm9tUG9zLFxuICAgICAgICBtaW5lSWQ6IG1pbmUuaWQsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGZpbmlzaERlZmVuZGVyVHVybigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNEZWZlbmRlclJlYWR5KCkpIHJldHVybjtcbiAgICB0aGlzLnN0YXJ0T3ZlcnNlZXJUdXJuKCk7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBUVVJOIDM6IFNXQVJNIE9WRVJTRUVSID09PT09PT09PT09PT09PT09PT09XG5cbiAgcHJpdmF0ZSBzdGFydE92ZXJzZWVyVHVybigpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZVJvbGUgPSAnb3ZlcnNlZXInO1xuICAgIHRoaXMuc3RhdGUuc3ViUGhhc2UgPSAnb3ZlcnNlZXJfc3Bhd24nO1xuICAgIHRoaXMuc3RhdGUuc3Bhd25zVGhpc1R1cm4gPSAwO1xuICAgIHRoaXMuc3RhdGUucnVzaFVzZWRUaGlzVHVybiA9IGZhbHNlO1xuXG4gICAgY29uc3QgZ2FpbiA9IGdldEJpb21hc3NJbmNvbWUodGhpcy5zdGF0ZS5iYXNlUG9zKTtcbiAgICBjb25zdCBwcmV2ID0gdGhpcy5zdGF0ZS5iaW9tYXNzO1xuICAgIHRoaXMuc3RhdGUuYmlvbWFzcyA9IE1hdGgubWluKE1BWF9CSU9NQVNTLCBwcmV2ICsgZ2Fpbik7XG4gICAgY29uc3QgYWN0dWFsR2FpbiA9IHRoaXMuc3RhdGUuYmlvbWFzcyAtIHByZXY7XG5cbiAgICB0aGlzLmxvZyhcbiAgICAgICdvdmVyc2VlcicsXG4gICAgICAnc3dhcm0nLFxuICAgICAgYFx1RDgzRVx1REQ4MiBcdTA0MjVcdTA0M0VcdTA0MzQgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRGIFx1MDQyMFx1MDQzRVx1MDQ0RjogKyR7YWN0dWFsR2Fpbn0gXHUwNDExXHUwNDM4XHUwNDNFIChcdTA0MzRcdTA0M0VcdTA0NDVcdTA0M0VcdTA0MzQgKyR7Z2Fpbn0gXHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzQi4gJHt0aGlzLnN0YXRlLmJhc2VQb3N9KSBcdTIxOTIgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDQxICR7dGhpcy5zdGF0ZS5iaW9tYXNzfS8ke01BWF9CSU9NQVNTfS5gXG4gICAgKTtcbiAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAnYmlvbWFzc0dhaW4nLCBhbW91bnQ6IGFjdHVhbEdhaW4sIHRvdGFsOiB0aGlzLnN0YXRlLmJpb21hc3MgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgZGV0b25hdGVNaW5lQXQobGFuZTogTGFuZUlkLCBwb3M6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG1pbmVJZHggPSB0aGlzLnN0YXRlLm1pbmVzLmZpbmRJbmRleCgobSkgPT4gbS5sYW5lID09PSBsYW5lICYmIG0ucG9zID09PSBwb3MpO1xuICAgIGlmIChtaW5lSWR4ID09PSAtMSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zdGF0ZS5taW5lcy5zcGxpY2UobWluZUlkeCwgMSk7XG5cbiAgICBsZXQga2lsbGVkQ291bnQgPSAwO1xuICAgIGxldCB3b3VuZGVkQ291bnQgPSAwO1xuICAgIGNvbnN0IHN1cnZpdm9yczogU3dhcm1FbnRpdHlbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBzdyBvZiB0aGlzLnN0YXRlLnN3YXJtcykge1xuICAgICAgaWYgKHN3LmxhbmUgPT09IGxhbmUgJiYgc3cucG9zID09PSBwb3MpIHtcbiAgICAgICAgc3cuaHAgLT0gMTtcbiAgICAgICAgaWYgKHN3LmhwIDw9IDApIHtcbiAgICAgICAgICBraWxsZWRDb3VudCArPSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHdvdW5kZWRDb3VudCArPSAxO1xuICAgICAgICAgIHN1cnZpdm9ycy5wdXNoKHN3KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3Vydml2b3JzLnB1c2goc3cpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnN0YXRlLnN3YXJtcyA9IHN1cnZpdm9ycztcblxuICAgIGNvbnN0IHBhcnRzVHh0OiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChraWxsZWRDb3VudCA+IDApIHBhcnRzVHh0LnB1c2goYFx1MDQ0M1x1MDQzRFx1MDQzOFx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzRTogJHtraWxsZWRDb3VudH1gKTtcbiAgICBpZiAod291bmRlZENvdW50ID4gMCkgcGFydHNUeHQucHVzaChgXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDNFOiAke3dvdW5kZWRDb3VudH1gKTtcbiAgICB0aGlzLmxvZyhcbiAgICAgIG51bGwsXG4gICAgICAnZ29vZCcsXG4gICAgICBgXHVEODNEXHVEQ0E1IFx1MDQxQ1x1MDQxOFx1MDQxRFx1MDQxMCBcdTA0M0RcdTA0MzAgJHtmb3JtYXRDb29yZChsYW5lLCBwb3MpfSBcdTA0MzJcdTA0MzdcdTA0M0VcdTA0NDBcdTA0MzJcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDFcdTA0NEMgKFx1MjIxMjEgSFAgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDNDIFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQzQyBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM1OiAke3BhcnRzVHh0LmpvaW4oJywgJykgfHwgJzAnfSkhYFxuICAgICk7XG4gICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ21pbmVFeHBsb2RlJywgbGFuZSwgcG9zLCBraWxsZWRDb3VudCwgd291bmRlZENvdW50IH0pO1xuICB9XG5cbiAgcHVibGljIGRvT3ZlcnNlZXJTcGF3bihraW5kOiBTd2FybUtpbmQsIGxhbmU6IExhbmVJZCk6IGJvb2xlYW4ge1xuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm9sZSAhPT0gJ292ZXJzZWVyJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSAhPT0gJ292ZXJzZWVyX3NwYXduJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5waGFzZUJ1c3lcbiAgICApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKCFjYW5PdmVyc2VlclNwYXduKHRoaXMuc3RhdGUsIGtpbmQpKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCB1bml0ID0gU1dBUk1fVU5JVFNba2luZF07XG4gICAgY29uc3Qgc3Bhd25Qb3MgPSBnZXRTcGF3blBvaW50Q2VsbCh0aGlzLnN0YXRlLmJhc2VQb3MpO1xuICAgIHRoaXMuc3RhdGUuYmlvbWFzcyAtPSB1bml0LmNvc3Q7XG4gICAgdGhpcy5zdGF0ZS5zcGF3bnNUaGlzVHVybiArPSAxO1xuXG4gICAgY29uc3Qgc3c6IFN3YXJtRW50aXR5ID0ge1xuICAgICAgaWQ6IHRoaXMuc3RhdGUubmV4dFN3YXJtSWQrKyxcbiAgICAgIGtpbmQsXG4gICAgICBsYW5lLFxuICAgICAgcG9zOiBzcGF3blBvcyxcbiAgICAgIGhwOiB1bml0Lm1heEhwLFxuICAgICAgbWF4SHA6IHVuaXQubWF4SHAsXG4gICAgICBtb3ZlZFRoaXNUdXJuOiBmYWxzZSxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUuc3dhcm1zLnB1c2goc3cpO1xuXG4gICAgdGhpcy5sb2coXG4gICAgICAnb3ZlcnNlZXInLFxuICAgICAgJ3N3YXJtJyxcbiAgICAgIGBcdUQ4M0VcdURENUEgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQyMFx1MDQzRVx1MDQ0RiBcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0M0IgJHt1bml0Lm5hbWV9ICgke3VuaXQuY29zdH0gXHUwNDExXHUwNDM4XHUwNDNFKSBcdTA0M0RcdTA0MzAgJHtmb3JtYXRDb29yZChsYW5lLCBzcGF3blBvcyl9LmBcbiAgICApO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdzd2FybVNwYXduJywgc3dhcm1JZDogc3cuaWQsIGxhbmUsIHBvczogc3Bhd25Qb3MsIGtpbmQgfSk7XG5cbiAgICAvLyBJbW1lZGlhdGUgbWluZSBkZXRvbmF0aW9uIGlmIHNwYXduZWQgb24gYSBtaW5lXG4gICAgaWYgKGdldE1pbmVBdCh0aGlzLnN0YXRlLCBsYW5lLCBzcGF3blBvcykpIHtcbiAgICAgIHRoaXMuZGV0b25hdGVNaW5lQXQobGFuZSwgc3Bhd25Qb3MpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnN0YXRlLnNwYXduc1RoaXNUdXJuID49IE1BWF9TUEFXTlNfUEVSX1RVUk4pIHtcbiAgICAgIHRoaXMuZW50ZXJPdmVyc2Vlck1vdmUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZmluaXNoT3ZlcnNlZXJTcGF3bigpOiB2b2lkIHtcbiAgICBpZiAoXG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZVJvbGUgIT09ICdvdmVyc2VlcicgfHxcbiAgICAgIHRoaXMuc3RhdGUuc3ViUGhhc2UgIT09ICdvdmVyc2Vlcl9zcGF3bicgfHxcbiAgICAgIHRoaXMuc3RhdGUucGhhc2VCdXN5XG4gICAgKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuZW50ZXJPdmVyc2Vlck1vdmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZW50ZXJPdmVyc2Vlck1vdmUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSA9ICdvdmVyc2Vlcl9tb3ZlJztcbiAgICBmb3IgKGNvbnN0IHN3IG9mIHRoaXMuc3RhdGUuc3dhcm1zKSB7XG4gICAgICBzdy5tb3ZlZFRoaXNUdXJuID0gZmFsc2U7XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLnN3YXJtcy5sZW5ndGggPT09IDApIHtcbiAgICAgIC8vIE5vIGJ1Z3MgdG8gbW92ZSBvciBhdHRhY2sgXHUyMDE0IGxldCBPdmVyc2VlciBzZWUgb3IgcHJvY2VlZCBkaXJlY3RseVxuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgbW92ZUJ1Z1N0ZXBzKHN3OiBTd2FybUVudGl0eSwgc3RlcHM6IG51bWJlciwgaXNSdXNoID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCB1bml0ID0gU1dBUk1fVU5JVFNbc3cua2luZF07XG4gICAgY29uc3Qgc3RhcnRQb3MgPSBzdy5wb3M7XG4gICAgY29uc3QgYmFzZVpvbmVNaW4gPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmJhc2VQb3MgLSAzKTtcblxuICAgIGZvciAobGV0IHMgPSAwOyBzIDwgc3RlcHM7IHMrKykge1xuICAgICAgLy8gVmVyaWZ5IGJ1ZyBpcyBzdGlsbCBhbGl2ZVxuICAgICAgaWYgKCF0aGlzLnN0YXRlLnN3YXJtcy5zb21lKChiKSA9PiBiLmlkID09PSBzdy5pZCkpIGJyZWFrO1xuXG4gICAgICBpZiAodW5pdC5yYW5nZWQpIHtcbiAgICAgICAgLy8gXHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDNBXHUwNDMwIHN0b3BzIGltbWVkaWF0ZWx5IHVwb24gZW50ZXJpbmcgQmFzZSBab25lIChvciBpZiBhbHJlYWR5IGluIEJhc2UgWm9uZSAvIG9uIEJhc2UpXG4gICAgICAgIGlmIChzdy5wb3MgPj0gYmFzZVpvbmVNaW4pIGJyZWFrO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gTWVsZWUgYnVncyBzdG9wIGF0IEJhc2UgY2VsbFxuICAgICAgICBpZiAoc3cucG9zID49IHRoaXMuc3RhdGUuYmFzZVBvcykgYnJlYWs7XG4gICAgICB9XG5cbiAgICAgIHN3LnBvcyA9IE1hdGgubWluKDIwLCBzdy5wb3MgKyAxKTtcblxuICAgICAgLy8gQ2hlY2sgbWluZSBvbiBlbnRlcmVkIGNlbGxcbiAgICAgIGlmIChnZXRNaW5lQXQodGhpcy5zdGF0ZSwgc3cubGFuZSwgc3cucG9zKSkge1xuICAgICAgICB0aGlzLmRldG9uYXRlTWluZUF0KHN3LmxhbmUsIHN3LnBvcyk7XG4gICAgICAgIC8vIElmIGJ1ZyBkaWVkIGZyb20gbWluZSwgc3RvcCBzdGVwcGluZ1xuICAgICAgICBpZiAoIXRoaXMuc3RhdGUuc3dhcm1zLnNvbWUoKGIpID0+IGIuaWQgPT09IHN3LmlkKSkgYnJlYWs7XG4gICAgICB9XG5cbiAgICAgIC8vIFN0b3AgY2hlY2sgYWZ0ZXIgc3RlcHBpbmdcbiAgICAgIGlmICh1bml0LnJhbmdlZCAmJiBzdy5wb3MgPj0gYmFzZVpvbmVNaW4pIGJyZWFrO1xuICAgICAgaWYgKCF1bml0LnJhbmdlZCAmJiBzdy5wb3MgPj0gdGhpcy5zdGF0ZS5iYXNlUG9zKSBicmVhaztcbiAgICB9XG5cbiAgICBpZiAoc3cucG9zICE9PSBzdGFydFBvcykge1xuICAgICAgdGhpcy5lbWl0VmlzdWFsKHtcbiAgICAgICAgdHlwZTogJ3N3YXJtTW92ZScsXG4gICAgICAgIHN3YXJtSWQ6IHN3LmlkLFxuICAgICAgICBsYW5lOiBzdy5sYW5lLFxuICAgICAgICBmcm9tOiBzdGFydFBvcyxcbiAgICAgICAgdG86IHN3LnBvcyxcbiAgICAgICAga2luZDogc3cua2luZCxcbiAgICAgICAgaXNSdXNoLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRvT3ZlcnNlZXJNb3ZlQnVnKHN3YXJtSWQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm9sZSAhPT0gJ292ZXJzZWVyJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSAhPT0gJ292ZXJzZWVyX21vdmUnIHx8XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlQnVzeVxuICAgICkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBzdyA9IHRoaXMuc3RhdGUuc3dhcm1zLmZpbmQoKGIpID0+IGIuaWQgPT09IHN3YXJtSWQgJiYgIWIubW92ZWRUaGlzVHVybik7XG4gICAgaWYgKCFzdykgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgdW5pdCA9IFNXQVJNX1VOSVRTW3N3LmtpbmRdO1xuICAgIGNvbnN0IGZyb20gPSBzdy5wb3M7XG4gICAgc3cubW92ZWRUaGlzVHVybiA9IHRydWU7XG4gICAgdGhpcy5tb3ZlQnVnU3RlcHMoc3csIHVuaXQuc3BlZWQsIGZhbHNlKTtcblxuICAgIGNvbnN0IGFsaXZlID0gdGhpcy5zdGF0ZS5zd2FybXMuc29tZSgoYikgPT4gYi5pZCA9PT0gc3dhcm1JZCk7XG4gICAgaWYgKGFsaXZlKSB7XG4gICAgICBpZiAoc3cucG9zICE9PSBmcm9tKSB7XG4gICAgICAgIHRoaXMubG9nKCdvdmVyc2VlcicsICdzd2FybScsIGBcdUQ4M0VcdUREODIgJHt1bml0Lm5hbWV9OiAke2Zvcm1hdENvb3JkKHN3LmxhbmUsIGZyb20pfSBcdTIxOTIgJHtmb3JtYXRDb29yZChzdy5sYW5lLCBzdy5wb3MpfS5gKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubG9nKCdvdmVyc2VlcicsICdpbmZvJywgYFx1RDgzRVx1REQ4MiAke3VuaXQubmFtZX0gXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0MzhcdTA0NDZcdTA0MzhcdTA0MzggJHtmb3JtYXRDb29yZChzdy5sYW5lLCBzdy5wb3MpfS5gKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvT3ZlcnNlZXJNb3ZlQWxsKCk6IGJvb2xlYW4ge1xuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm9sZSAhPT0gJ292ZXJzZWVyJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSAhPT0gJ292ZXJzZWVyX21vdmUnIHx8XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlQnVzeVxuICAgICkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8vIE1vdmUgQmVnZW1vdHMgZmlyc3QgKHNtYXJ0IGRlZmF1bHQgZm9yIHNvYWtpbmcgbWluZXMpLCB0aGVuIFJvZXZpa3MsIHRoZW4gUGxldmFrYXMsIGhpZ2hlc3QgcG9zIGZpcnN0XG4gICAgY29uc3QgcHJpb3JpdHk6IFJlY29yZDxTd2FybUtpbmQsIG51bWJlcj4gPSB7IGJlZ2Vtb3Q6IDAsIHJvZXZpazogMSwgcGxldmFrYTogMiB9O1xuICAgIGNvbnN0IHVubW92ZWRJZHMgPSB0aGlzLnN0YXRlLnN3YXJtc1xuICAgICAgLmZpbHRlcigoYikgPT4gIWIubW92ZWRUaGlzVHVybilcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBwcmlvcml0eVthLmtpbmRdIC0gcHJpb3JpdHlbYi5raW5kXSB8fCBiLnBvcyAtIGEucG9zKVxuICAgICAgLm1hcCgoYikgPT4gYi5pZCk7XG5cbiAgICBpZiAodW5tb3ZlZElkcy5sZW5ndGggPT09IDApIHJldHVybiBmYWxzZTtcblxuICAgIGxldCBtb3ZlZENvdW50ID0gMDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIHVubW92ZWRJZHMpIHtcbiAgICAgIGNvbnN0IHN3ID0gdGhpcy5zdGF0ZS5zd2FybXMuZmluZCgoYikgPT4gYi5pZCA9PT0gaWQpO1xuICAgICAgaWYgKCFzdyB8fCBzdy5tb3ZlZFRoaXNUdXJuKSBjb250aW51ZTtcbiAgICAgIHN3Lm1vdmVkVGhpc1R1cm4gPSB0cnVlO1xuICAgICAgY29uc3QgZnJvbSA9IHN3LnBvcztcbiAgICAgIHRoaXMubW92ZUJ1Z1N0ZXBzKHN3LCBTV0FSTV9VTklUU1tzdy5raW5kXS5zcGVlZCwgZmFsc2UpO1xuICAgICAgaWYgKHN3LnBvcyAhPT0gZnJvbSkgbW92ZWRDb3VudCArPSAxO1xuICAgIH1cblxuICAgIHRoaXMubG9nKCdvdmVyc2VlcicsICdzd2FybScsIGBcdUQ4M0VcdUREODIgXHUwNDE0XHUwNDMyXHUwNDM4XHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQyMFx1MDQzRVx1MDQ0RjogXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNDXHUwNDM1XHUwNDQ5XHUwNDM1XHUwNDNEXHUwNDNFIFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzRVx1MDQzMiBcdTIwMTQgJHttb3ZlZENvdW50fS5gKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRvT3ZlcnNlZXJSdXNoKCk6IGJvb2xlYW4ge1xuICAgIGlmIChcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlUm9sZSAhPT0gJ292ZXJzZWVyJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSAhPT0gJ292ZXJzZWVyX21vdmUnIHx8XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlQnVzeVxuICAgICkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBpZiAoIWNhbk92ZXJzZWVyUnVzaCh0aGlzLnN0YXRlKSkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5zdGF0ZS5iaW9tYXNzIC09IFNXQVJNX1JVU0hfQ09TVDtcbiAgICB0aGlzLnN0YXRlLnJ1c2hVc2VkVGhpc1R1cm4gPSB0cnVlO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdzd2FybVJ1c2gnIH0pO1xuXG4gICAgY29uc3QgcHJpb3JpdHk6IFJlY29yZDxTd2FybUtpbmQsIG51bWJlcj4gPSB7IGJlZ2Vtb3Q6IDAsIHJvZXZpazogMSwgcGxldmFrYTogMiB9O1xuICAgIGNvbnN0IGJ1Z0lkcyA9IHRoaXMuc3RhdGUuc3dhcm1zXG4gICAgICAuc2xpY2UoKVxuICAgICAgLnNvcnQoKGEsIGIpID0+IHByaW9yaXR5W2Eua2luZF0gLSBwcmlvcml0eVtiLmtpbmRdIHx8IGIucG9zIC0gYS5wb3MpXG4gICAgICAubWFwKChiKSA9PiBiLmlkKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgYnVnSWRzKSB7XG4gICAgICBjb25zdCBzdyA9IHRoaXMuc3RhdGUuc3dhcm1zLmZpbmQoKGIpID0+IGIuaWQgPT09IGlkKTtcbiAgICAgIGlmICghc3cpIGNvbnRpbnVlO1xuICAgICAgdGhpcy5tb3ZlQnVnU3RlcHMoc3csIDEsIHRydWUpO1xuICAgIH1cblxuICAgIHRoaXMubG9nKCdvdmVyc2VlcicsICd3YXJuJywgYFx1MjZBMSBcdTA0MjBcdTA0MkJcdTA0MTJcdTA0MUVcdTA0MUEgXHUwNDIwXHUwNDFFXHUwNDJGICgke1NXQVJNX1JVU0hfQ09TVH0gXHUwNDExXHUwNDM4XHUwNDNFKTogXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzOCBcdTA0NDFcdTA0MzRcdTA0MzVcdTA0M0JcdTA0MzBcdTA0M0JcdTA0MzggKzEgXHUwNDQ4XHUwNDMwXHUwNDMzIFx1MDQzMlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NSFgKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0T3ZlcnNlZXJBdHRhY2soKTogdm9pZCB7XG4gICAgaWYgKFxuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fFxuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVSb2xlICE9PSAnb3ZlcnNlZXInIHx8XG4gICAgICB0aGlzLnN0YXRlLnN1YlBoYXNlICE9PSAnb3ZlcnNlZXJfbW92ZScgfHxcbiAgICAgIHRoaXMuc3RhdGUucGhhc2VCdXN5XG4gICAgKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRW5zdXJlIGFueSB1bm1vdmVkIGJ1Z3MgY29tcGxldGUgdGhlaXIgbWFuZGF0b3J5IG1vdmVtZW50IGZpcnN0XG4gICAgaWYgKHRoaXMuc3RhdGUuc3dhcm1zLnNvbWUoKGIpID0+ICFiLm1vdmVkVGhpc1R1cm4pKSB7XG4gICAgICB0aGlzLmRvT3ZlcnNlZXJNb3ZlQWxsKCk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSA9ICdvdmVyc2Vlcl9hdHRhY2snO1xuICAgIHRoaXMuc3RhdGUucGhhc2VCdXN5ID0gdHJ1ZTtcblxuICAgIC8vIE9yZGVyOiAxKSBcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzggaW4gQmFzZSBab25lIChvciBvbiBCYXNlKSwgMikgTWVsZWUgYnVncyBvbiBCYXNlIGNlbGxcbiAgICBjb25zdCByYW5nZWRJZHMgPSB0aGlzLnN0YXRlLnN3YXJtc1xuICAgICAgLmZpbHRlcigocykgPT4gcy5raW5kID09PSAncGxldmFrYScgJiYgaXNJblNob290UmFuZ2UodGhpcy5zdGF0ZS5iYXNlUG9zLCBzLnBvcykpXG4gICAgICAubWFwKChzKSA9PiBzLmlkKTtcbiAgICBjb25zdCBtZWxlZUlkcyA9IHRoaXMuc3RhdGUuc3dhcm1zXG4gICAgICAuZmlsdGVyKChzKSA9PiBzLmtpbmQgIT09ICdwbGV2YWthJyAmJiBzLnBvcyA9PT0gdGhpcy5zdGF0ZS5iYXNlUG9zKVxuICAgICAgLm1hcCgocykgPT4gcy5pZCk7XG5cbiAgICBjb25zdCBhdHRhY2tlclF1ZXVlID0gWy4uLnJhbmdlZElkcywgLi4ubWVsZWVJZHNdO1xuXG4gICAgaWYgKGF0dGFja2VyUXVldWUubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmxvZygnb3ZlcnNlZXInLCAnaW5mbycsICdcdUQ4M0VcdUREODIgXHUwNDEwXHUwNDQyXHUwNDMwXHUwNDNBXHUwNDMwIFx1MDQyMFx1MDQzRVx1MDQ0RjogXHUwNDNEXHUwNDM4IFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzRCBcdTA0MzZcdTA0NDNcdTA0M0EgXHUwNDNEXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQiBcdTA0MzRcdTA0M0UgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCLicpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHRoaXMuc2NoZWR1bGUoMC4zNSwgKCkgPT4gdGhpcy5maW5pc2hSb3VuZCgpKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc2NoZWR1bGUoMC4yOCwgKCkgPT4gdGhpcy5yZXNvbHZlTmV4dEF0dGFja2VyKGF0dGFja2VyUXVldWUpKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZU5leHRBdHRhY2tlcihhdHRhY2tlclF1ZXVlOiBudW1iZXJbXSk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKGF0dGFja2VyUXVldWUubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnNjaGVkdWxlKDAuMzUsICgpID0+IHRoaXMuZmluaXNoUm91bmQoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgaWQgPSBhdHRhY2tlclF1ZXVlLnNoaWZ0KCkhO1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuc3RhdGUuc3dhcm1zLmZpbmRJbmRleCgocykgPT4gcy5pZCA9PT0gaWQpO1xuICAgIGlmIChpZHggPT09IC0xKSB7XG4gICAgICB0aGlzLnJlc29sdmVOZXh0QXR0YWNrZXIoYXR0YWNrZXJRdWV1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3cgPSB0aGlzLnN0YXRlLnN3YXJtc1tpZHhdO1xuICAgIGNvbnN0IHVuaXQgPSBTV0FSTV9VTklUU1tzdy5raW5kXTtcblxuICAgIGlmICh1bml0LnJhbmdlZCkge1xuICAgICAgdGhpcy5lbWl0VmlzdWFsKHtcbiAgICAgICAgdHlwZTogJ2FjaWRTaG90JyxcbiAgICAgICAgbGFuZTogc3cubGFuZSxcbiAgICAgICAgZnJvbVBvczogc3cucG9zLFxuICAgICAgICB0b1BvczogdGhpcy5zdGF0ZS5iYXNlUG9zLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmxvZyhcbiAgICAgICAgJ292ZXJzZWVyJyxcbiAgICAgICAgJ2RhbmdlcicsXG4gICAgICAgIGBcdUQ4M0VcdURERUEgXHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDNBXHUwNDMwIFx1MDQ0MSAke2Zvcm1hdENvb3JkKHN3LmxhbmUsIHN3LnBvcyl9IFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1ICgxIFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRCwgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDUxXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCKSFgXG4gICAgICApO1xuICAgICAgY29uc3QgZmF0YWwgPSB0aGlzLmFwcGx5RGFtYWdlVG9CYXNlKDEpO1xuICAgICAgaWYgKGZhdGFsKSByZXR1cm47XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE1lbGVlIGJ1ZyBkaWVzIG9uIGF0dGFja1xuICAgICAgdGhpcy5zdGF0ZS5zd2FybXMuc3BsaWNlKGlkeCwgMSk7XG4gICAgICB0aGlzLmVtaXRWaXN1YWwoe1xuICAgICAgICB0eXBlOiAnbWVsZWVBdHRhY2snLFxuICAgICAgICBsYW5lOiBzdy5sYW5lLFxuICAgICAgICBwb3M6IHRoaXMuc3RhdGUuYmFzZVBvcyxcbiAgICAgICAga2luZDogc3cua2luZCxcbiAgICAgICAgZGFtYWdlOiB1bml0LmRhbWFnZSxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5sb2coXG4gICAgICAgICdvdmVyc2VlcicsXG4gICAgICAgICdkYW5nZXInLFxuICAgICAgICBgXHVEODNEXHVEQ0E1ICR7dW5pdC5uYW1lfSBcdTA0M0RcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1IChcdTA0M0FcdTA0M0IuICR7dGhpcy5zdGF0ZS5iYXNlUG9zfSkgXHUwNDNEXHUwNDMwXHUwNDNEXHUwNDUxXHUwNDQxICR7dW5pdC5kYW1hZ2V9IFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzRChcdTA0MzApIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0MzNcdTA0MzhcdTA0MzEhYFxuICAgICAgKTtcbiAgICAgIGNvbnN0IGZhdGFsID0gdGhpcy5hcHBseURhbWFnZVRvQmFzZSh1bml0LmRhbWFnZSk7XG4gICAgICBpZiAoZmF0YWwpIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc2NoZWR1bGUoMC40OCwgKCkgPT4gdGhpcy5yZXNvbHZlTmV4dEF0dGFja2VyKGF0dGFja2VyUXVldWUpKTtcbiAgfVxuXG4gIC8qKiBBcHBsaWVzIGBhbW91bnRgIGRhbWFnZSB0byBCYXNlLCAxIHBvaW50IGF0IGEgdGltZTogVHVycmV0IC0+IFBvd2VyIC0xIC0+IEJhc2UgLTEuIFJldHVybnMgdHJ1ZSBpZiBTd2FybSB3aW5zLiAqL1xuICBwcml2YXRlIGFwcGx5RGFtYWdlVG9CYXNlKGFtb3VudDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbW91bnQ7IGkrKykge1xuICAgICAgaWYgKHRoaXMuc3RhdGUudHVycmV0cyA+IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS50dXJyZXRzIC09IDE7XG4gICAgICAgIHRoaXMubG9nKG51bGwsICdnb29kJywgYFx1RDgzRFx1REVFMSBcdTA0MjJcdTA0NDNcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNGXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDQxXHUwNDM4XHUwNDNCXHUwNDMwIDEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEIFx1MDQzOCBcdTA0NDFcdTA0M0RcdTA0NEZcdTA0NDJcdTA0MzAgKFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyAke3RoaXMuc3RhdGUudHVycmV0c30vJHtNQVhfVFVSUkVUU30pLmApO1xuICAgICAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAndHVycmV0QmxvY2snLCB0dXJyZXRzTGVmdDogdGhpcy5zdGF0ZS50dXJyZXRzLCBwb3M6IHRoaXMuc3RhdGUuYmFzZVBvcyB9KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5wb3dlciA+IDApIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wb3dlciAtPSAxO1xuICAgICAgICB0aGlzLmxvZyhudWxsLCAnd2FybicsIGBcdTI2QTEgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM2XHUwNDM0XHUwNDUxXHUwNDNEIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzRVx1MDQzNCEgXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0M0UgJHt0aGlzLnN0YXRlLnBvd2VyfS82LmApO1xuICAgICAgICB0aGlzLmVtaXRWaXN1YWwoeyB0eXBlOiAncG93ZXJIaXQnLCBwb3dlckxlZnQ6IHRoaXMuc3RhdGUucG93ZXIsIHBvczogdGhpcy5zdGF0ZS5iYXNlUG9zIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZnJvbSA9IHRoaXMuc3RhdGUuYmFzZVBvcztcbiAgICAgICAgdGhpcy5zdGF0ZS5iYXNlUG9zIC09IDE7XG4gICAgICAgIHRoaXMubG9nKG51bGwsICdkYW5nZXInLCBgXHVEODNEXHVEQzgwIFx1MDQxQ1x1MDQzRVx1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAwIFx1MjAxNCBcdTA0MTFcdTA0MTBcdTA0MTdcdTA0MTAgXHUwNDFFXHUwNDIyXHUwNDFBXHUwNDEwXHUwNDIyXHUwNDE4XHUwNDFCXHUwNDEwXHUwNDIxXHUwNDJDOiBcdTA0M0FcdTA0M0IuICR7ZnJvbX0gXHUyMTkyICR7dGhpcy5zdGF0ZS5iYXNlUG9zfSFgKTtcbiAgICAgICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ2Jhc2VSb2xsYmFjaycsIGZyb20sIHRvOiB0aGlzLnN0YXRlLmJhc2VQb3MgfSk7XG5cbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuYmFzZVBvcyA8IDApIHtcbiAgICAgICAgICB0aGlzLnRyaWdnZXJTd2FybVZpY3RvcnkoXG4gICAgICAgICAgICAnXHVEODNFXHVERDgyIFx1MDQxRlx1MDQxRVx1MDQxMVx1MDQxNVx1MDQxNFx1MDQxMCBcdTA0MUZcdTA0MUVcdTA0MTJcdTA0MTVcdTA0MUJcdTA0MThcdTA0MjJcdTA0MTVcdTA0MUJcdTA0MkYgXHUwNDIwXHUwNDFFXHUwNDJGIScsXG4gICAgICAgICAgICAnXHUwNDExXHUwNDMwXHUwNDM3XHUwNDMwIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzQlx1MDQzMFx1MDQ0MVx1MDQ0QyBcdTA0M0RcdTA0MzhcdTA0MzZcdTA0MzUgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM4IDAhIFx1MDQyMFx1MDQzRVx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDBcdTA0MzJcdTA0MzBcdTA0M0IgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwIFx1MDQzOCBcdTA0NDNcdTA0M0RcdTA0MzhcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzZcdTA0MzhcdTA0M0IgXHUwNDM4XHUwNDNEXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzRlx1MDQzQlx1MDQzMFx1MDQ0Mlx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0My4nXG4gICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PSBFTkQgT0YgUk9VTkQgJiBWSUNUT1JZL0RFRkVBVCA9PT09PT09PT09PT09PT09PT09PVxuXG4gIHByaXZhdGUgZmluaXNoUm91bmQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBoYXNlQnVzeSA9IGZhbHNlO1xuICAgIHRoaXMuZmFzdEZvcndhcmQgPSBmYWxzZTtcblxuICAgIC8vIENoZWNrIEVuZ2luZWVycyBWaWN0b3J5XG4gICAgaWYgKFxuICAgICAgdGhpcy5zdGF0ZS5iYXNlUG9zID09PSAyMCAmJlxuICAgICAgdGhpcy5zdGF0ZS5wb3dlciA+PSA0ICYmXG4gICAgICB0aGlzLnN0YXRlLnJvY2tldEZ1ZWwgPj0gUk9DS0VUX0ZVRUxfVEFSR0VUXG4gICAgKSB7XG4gICAgICB0aGlzLnRyaWdnZXJFbmdpbmVlcnNWaWN0b3J5KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgUm91bmQgVGltZXIgTGltaXQgKGFmdGVyIHJvdW5kIDI5IC0+IFN3YXJtIHdpbnMpXG4gICAgaWYgKHRoaXMuc3RhdGUucm91bmQgPj0gTUFYX1JPVU5EUykge1xuICAgICAgdGhpcy50cmlnZ2VyU3dhcm1WaWN0b3J5KFxuICAgICAgICAnXHVEODNFXHVERDgyIFx1MDQxRlx1MDQxRVx1MDQxMVx1MDQxNVx1MDQxNFx1MDQxMCBcdTA0MUZcdTA0MUVcdTA0MTJcdTA0MTVcdTA0MUJcdTA0MThcdTA0MjJcdTA0MTVcdTA0MUJcdTA0MkYgXHUwNDIwXHUwNDFFXHUwNDJGIScsXG4gICAgICAgIGBcdTA0MThcdTA0NDFcdTA0NDJcdTA0MzVcdTA0M0FcdTA0M0JcdTA0MzggXHUwNDMyXHUwNDQxXHUwNDM1ICR7TUFYX1JPVU5EU30gXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDMyISBcdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDBcdTA0NEIgXHUwNDNEXHUwNDM1IFx1MDQ0M1x1MDQ0MVx1MDQzRlx1MDQzNVx1MDQzQlx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDQzIChcdTA0MTFcdTA0MzBcdTA0MzdcdTA0MzA6IFx1MDQzQVx1MDQzQi4gJHt0aGlzLnN0YXRlLmJhc2VQb3N9LCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0QuICR7dGhpcy5zdGF0ZS5wb3dlcn0sIFx1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQVx1MDQzMCAke3RoaXMuc3RhdGUucm9ja2V0RnVlbH0vJHtST0NLRVRfRlVFTF9UQVJHRVR9KS5gXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEFkdmFuY2UgUm91bmQgLT4gUGxheWVyIDEgKFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MilcbiAgICB0aGlzLnN0YXRlLnJvdW5kICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVSb2xlID0gJ2xvZ2lzdCc7XG4gICAgdGhpcy5zdGF0ZS5zdWJQaGFzZSA9ICdsb2dpc3RfZGljZSc7XG4gICAgdGhpcy5zdGF0ZS5sYXN0RGljZSA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5kZWZlbmRlckFjdGlvbkRvbmUgPSBmYWxzZTtcbiAgICB0aGlzLmxvZyhcbiAgICAgICdsb2dpc3QnLFxuICAgICAgJ2luZm8nLFxuICAgICAgYFx1MjU1MFx1MjU1MFx1MjU1MCBcdTA0MjBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzQgJHt0aGlzLnN0YXRlLnJvdW5kfSAvICR7TUFYX1JPVU5EU306IFx1MDQ0NVx1MDQzRVx1MDQzNCBcdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAgXHUyNTUwXHUyNTUwXHUyNTUwYFxuICAgICk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckVuZ2luZWVyc1ZpY3RvcnkoKTogdm9pZCB7XG4gICAgdGhpcy5xdWV1ZSA9IFtdO1xuICAgIHRoaXMuc3RhdGUucGhhc2VCdXN5ID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc3RhdGUucmVzdWx0ID0ge1xuICAgICAgd2lubmVyOiAnZW5naW5lZXJzJyxcbiAgICAgIHRpdGxlOiAnXHVEODNEXHVERTgwIFx1MDQxRlx1MDQxRVx1MDQxMVx1MDQxNVx1MDQxNFx1MDQxMCBcdTA0MThcdTA0MURcdTA0MTZcdTA0MTVcdTA0MURcdTA0MTVcdTA0MjBcdTA0MUVcdTA0MTIhIFx1MDQxN1x1MDQxMFx1MDQxRlx1MDQyM1x1MDQyMVx1MDQxQSBcdTA0MjBcdTA0MTBcdTA0MUFcdTA0MTVcdTA0MjJcdTA0MkIhJyxcbiAgICAgIHJlYXNvbjogYFx1MDQxRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0MzUgJHt0aGlzLnN0YXRlLnJvdW5kfS8ke01BWF9ST1VORFN9IFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0MzggXHUwNDE3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDNEXHUwNDM4XHUwNDNBIFx1MDQ0M1x1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0NDMgKFx1MDQzQVx1MDQzQi4gMjApIFx1MDQ0MSBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NENcdTA0NEUgJHt0aGlzLnN0YXRlLnBvd2VyfS82IFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDNFXHUwNDM5ICR7Uk9DS0VUX0ZVRUxfVEFSR0VUfS8ke1JPQ0tFVF9GVUVMX1RBUkdFVH0hYCxcbiAgICB9O1xuICAgIHRoaXMubG9nKG51bGwsICdnb29kJywgJ1x1RDgzRFx1REU4MCBcdTA0MjBcdTA0MTBcdTA0MUFcdTA0MTVcdTA0MjJcdTA0MTAgXHUwNDE3XHUwNDEwXHUwNDFGXHUwNDIzXHUwNDI5XHUwNDE1XHUwNDFEXHUwNDEwISBcdTA0MUZcdTA0M0VcdTA0MzFcdTA0MzVcdTA0MzRcdTA0MzAgXHUwNDE4XHUwNDNEXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDMyIChcdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDIgKyBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EpIScpO1xuICAgIHRoaXMuZW1pdFZpc3VhbCh7IHR5cGU6ICdsYXVuY2gnIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTd2FybVZpY3RvcnkodGl0bGU6IHN0cmluZywgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnF1ZXVlID0gW107XG4gICAgdGhpcy5zdGF0ZS5waGFzZUJ1c3kgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS5yZXN1bHQgPSB7XG4gICAgICB3aW5uZXI6ICdzd2FybScsXG4gICAgICB0aXRsZSxcbiAgICAgIHJlYXNvbixcbiAgICB9O1xuICAgIHRoaXMubG9nKCdvdmVyc2VlcicsICdkYW5nZXInLCBgJHt0aXRsZX0gJHtyZWFzb259YCk7XG4gICAgdGhpcy5lbWl0VmlzdWFsKHsgdHlwZTogJ3N3YXJtVmljdG9yeScgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBzcGVlZFVwUGVuZGluZygpOiB2b2lkIHtcbiAgICB0aGlzLmZhc3RGb3J3YXJkID0gdHJ1ZTtcbiAgICB0aGlzLnN0ZXBUaW1lKDEwKTtcbiAgfVxuXG4gIHByaXZhdGUgc2NoZWR1bGUoZGVsYXk6IG51bWJlciwgZm46ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mYXN0Rm9yd2FyZCkge1xuICAgICAgZm4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5xdWV1ZS5wdXNoKHsgZGVsYXksIGZuIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXBUaW1lKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5xdWV1ZS5sZW5ndGggPT09IDApIHJldHVybjtcbiAgICBsZXQgcmVtYWluaW5nID0gZHQ7XG4gICAgd2hpbGUgKHRoaXMucXVldWUubGVuZ3RoID4gMCAmJiByZW1haW5pbmcgPj0gMCkge1xuICAgICAgY29uc3QgaGVhZCA9IHRoaXMucXVldWVbMF07XG4gICAgICBpZiAocmVtYWluaW5nID49IGhlYWQuZGVsYXkpIHtcbiAgICAgICAgcmVtYWluaW5nIC09IGhlYWQuZGVsYXk7XG4gICAgICAgIHRoaXMucXVldWUuc2hpZnQoKTtcbiAgICAgICAgaGVhZC5mbigpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaGVhZC5kZWxheSAtPSByZW1haW5pbmc7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnc2Z4X2NsaWNrJ1xuICB8ICdzZnhfZGljZSdcbiAgfCAnc2Z4X21vdmUnXG4gIHwgJ3NmeF90dXJyZXQnXG4gIHwgJ3NmeF9wb3dlcidcbiAgfCAnc2Z4X3BhcnQnXG4gIHwgJ3NmeF9hbGFybSdcbiAgfCAnc2Z4X3N3YXJtJ1xuICB8ICdzZnhfbGF1bmNoJ1xuICB8ICdzZnhfZXhwbG9zaW9uJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvTWFuYWdlciB7XG4gIHByaXZhdGUgc291bmQ/OiBQaGFzZXIuU291bmQuQmFzZVNvdW5kTWFuYWdlcjtcbiAgcHJpdmF0ZSBiZ20/OiBQaGFzZXIuU291bmQuQmFzZVNvdW5kO1xuICBwdWJsaWMgbXV0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bmxvY2tlZCA9IGZhbHNlO1xuXG4gIHB1YmxpYyBiaW5kKHNvdW5kTWFuYWdlcjogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZE1hbmFnZXIsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kTWFuYWdlcjtcbiAgICB0aGlzLm11dGVkID0gbXV0ZWQ7XG4gICAgdGhpcy5zb3VuZC5tdXRlID0gbXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNvdW5kKSByZXR1cm47XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGN0eCA9ICh0aGlzLnNvdW5kIGFzIHVua25vd24gYXMgeyBjb250ZXh0PzogQXVkaW9Db250ZXh0IH0pLmNvbnRleHQ7XG4gICAgICBpZiAoY3R4ICYmIGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgdm9pZCBjdHgucmVzdW1lKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgV2ViQXVkaW8gY29udGV4dCByZXN1bWUgZXJyb3JzXG4gICAgfVxuICAgIGlmICghdGhpcy5iZ20gJiYgdGhpcy5zb3VuZC5nYW1lLmNhY2hlLmF1ZGlvLmV4aXN0cygnYmdtX3F1YXJyeScpKSB7XG4gICAgICB0aGlzLmJnbSA9IHRoaXMuc291bmQuYWRkKCdiZ21fcXVhcnJ5JywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMjggfSk7XG4gICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNik6IHZvaWQge1xuICAgIGlmICghdGhpcy5zb3VuZCB8fCB0aGlzLm11dGVkIHx8ICF0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLnNvdW5kLmdhbWUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHJldHVybjtcbiAgICB0aGlzLnNvdW5kLnBsYXkoa2V5LCB7IHZvbHVtZSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubXV0ZWQgPSAhdGhpcy5tdXRlZDtcbiAgICBpZiAodGhpcy5zb3VuZCkge1xuICAgICAgdGhpcy5zb3VuZC5tdXRlID0gdGhpcy5tdXRlZDtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lRW5naW5lIH0gZnJvbSAnLi9lbmdpbmUnO1xuaW1wb3J0IHsgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQge1xuICBCSU9NQVNTX1pPTkVTLFxuICBNQVhfVFVSUkVUUyxcbiAgUk9DS0VUX0ZVRUxfVEFSR0VULFxuICBTV0FSTV9VTklUUyxcbiAgY2FuTG9naXN0TW92ZTEsXG4gIGNhbkxvZ2lzdE1vdmUyLFxuICBnZXRCYXNlWm9uZUNlbGxzLFxuICBnZXRDaGFzbUFoZWFkLFxuICBnZXRFbXB0eUJhc2Vab25lQ29vcmRzLFxuICBnZXRTaG9vdGFibGVCdWdzLFxuICBnZXRTcGF3blBvaW50Q2VsbCxcbiAgZ2V0Wm9uZUJhbmRGb3JDZWxsLFxufSBmcm9tICcuL3J1bGVzJztcbmltcG9ydCB7IExhbmVJZCwgU3dhcm1LaW5kLCBWaXN1YWxFdmVudCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBCT0FSRF9TQ0FMRSA9IDEuMjU7XG5jb25zdCBTSUxPX0hfUkFXID0gMTc2O1xuY29uc3QgUk9XX0hfUkFXID0gODg7XG5jb25zdCBCT0FSRF9UT1RBTF9IID0gMTk4MCAqIEJPQVJEX1NDQUxFOyAvLyAyNDc1XG5jb25zdCBMQU5FX09GRlNFVF9YID0gNTg7XG5cbmV4cG9ydCB0eXBlIFByZXZpZXdBY3Rpb24gPVxuICB8ICdub25lJ1xuICB8ICdtb3ZlMSdcbiAgfCAnbW92ZTInXG4gIHwgJ3Bvd2VyJ1xuICB8ICdzdGF5J1xuICB8ICdiYWNrJ1xuICB8ICdjaGFzbSdcbiAgfCAncm9ja2V0J1xuICB8ICd0dXJyZXQnXG4gIHwgJ21pbmUnXG4gIHwgJ3Nob290J1xuICB8ICdzYXBwZXInXG4gIHwgJ3NwYXduX2wnXG4gIHwgJ3NwYXduX3InXG4gIHwgJ3J1c2gnO1xuXG5leHBvcnQgdHlwZSBCb2FyZFBpY2tNb2RlID1cbiAgfCB7IHR5cGU6ICdub25lJyB9XG4gIHwgeyB0eXBlOiAnbWluZV9jZWxsJzsgb25QaWNrOiAobGFuZTogTGFuZUlkLCBwb3M6IG51bWJlcikgPT4gdm9pZCB9XG4gIHwgeyB0eXBlOiAnc2hvb3RfYnVnJzsgb25QaWNrOiAoc3dhcm1JZDogbnVtYmVyKSA9PiB2b2lkIH07XG5cbmludGVyZmFjZSBWZnhQYXJ0aWNsZSB7XG4gIGtpbmQ6ICdzbW9rZScgfCAnc3BhcmsnIHwgJ2VtYmVyJyB8ICdzcG9yZSc7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGdyb3c6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIGRyYWc6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFZmeEFyYyB7XG4gIHBvaW50czogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W107XG4gIGNvbG9yOiBudW1iZXI7XG4gIHdpZHRoOiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgVmZ4RGVjYWwge1xuICBraW5kOiAnc2NvcmNoJyB8ICdhY2lkJztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENoYXNtQnVpbGRCZWFtIHtcbiAgY2hhc21JZDogbnVtYmVyO1xuICBjZWxsOiBudW1iZXI7XG4gIHNlZ21lbnRJbmRleDogbnVtYmVyO1xuICB0b3RhbFNlZ21lbnRzOiBudW1iZXI7XG4gIHN0YXJ0WDogbnVtYmVyO1xuICBzdGFydFk6IG51bWJlcjtcbiAgdGFyZ2V0WDogbnVtYmVyO1xuICB0YXJnZXRZOiBudW1iZXI7XG4gIGVsYXBzZWQ6IG51bWJlcjtcbiAgZGVsYXk6IG51bWJlcjtcbiAgZHVyYXRpb246IG51bWJlcjtcbiAgbGFuZGVkOiBib29sZWFuO1xuICBpc0ZpbmFsOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgQ2hhc21WaXN1YWxTdGF0ZSB7XG4gIGRpc3BsYXlJbnZlc3RlZDogbnVtYmVyO1xuICB3ZWxkRmxhc2g6IG51bWJlcjtcbiAgd2VsZFg6IG51bWJlcjtcbiAgd2VsZFk6IG51bWJlcjtcbiAgY29tcGxldGVGbGFzaDogbnVtYmVyO1xuICBsb2NrQW5pbTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQmFzZVRyZWFkTWFyayB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBkaXI6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDZWxsU3RlcEZsYXNoIHtcbiAgY2VsbDogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgZGlyOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBNaW5lVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICByYWRhcjogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGVkOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBsZWRHbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBsYW5lOiBMYW5lSWQ7XG4gIHBvczogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3dhcm1WaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGFjaWRHbG93PzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAga2luZDogU3dhcm1LaW5kO1xufVxuXG5leHBvcnQgY2xhc3MgQm9hcmRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgZW5naW5lITogR2FtZUVuZ2luZTtcbiAgcHJpdmF0ZSBhdWRpbyE6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBvblJlYWR5Q2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgd29ybGRMYW1wR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdvcmxkTGFtcHM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGNvbG9yOiBudW1iZXI7IHBoYXNlOiBudW1iZXI7IHJhZGl1czogbnVtYmVyIH1bXSA9IFtdO1xuICBwcml2YXRlIHdvcmxkVmVudEFjYyA9IDA7XG4gIHByaXZhdGUgYm9hcmRJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjb252ZXlvckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB6b25lR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGRlY2FsR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGNlbGxIaWdobGlnaHRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY2hhc21VbmRlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjaGFzbUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjaGFzbUJlYW1HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2lsb1ZmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB2ZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgLy8gQ2hhc20gcmFzdGVyIHNwcml0ZXMgJiBwcm9ncmVzc2l2ZSBicmlkZ2UgYnVpbGQgYW5pbWF0aW9uIHN0YXRlXG4gIHByaXZhdGUgY2hhc21TcHJpdGVzOiBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGNoYXNtQmFkZ2VzOiBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgY2hhc21WaXN1YWxzOiBNYXA8bnVtYmVyLCBDaGFzbVZpc3VhbFN0YXRlPiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBjaGFzbUJ1aWxkQmVhbXM6IENoYXNtQnVpbGRCZWFtW10gPSBbXTtcbiAgcHJpdmF0ZSBjaGFzbU1pc3RBY2MgPSAwO1xuXG4gIC8vIFN3YXJtIHNwb3JlIG5lc3Qgc3ByaXRlcyBhdCBTcGF3biBQb2ludFxuICBwcml2YXRlIG5lc3RMZWZ0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG5lc3RSaWdodCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcblxuICAvLyBTaGFyZWQgQmFzZSBjb250YWluZXIgKHNwYW5zIGJvdGggdHJhY2tzKVxuICBwcml2YXRlIGJhc2VDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGJhc2VVbmRlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBiYXNlQ3Jhd2xlclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBiYXNlQ29yZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsb2dpc3RTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZGVmZW5kZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgYmFzZUxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYmFzZVR1cnJldENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdHVycmV0U3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBiYXNlTW92ZU1vdGlvblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBiYXNlSGl0Rmxhc2hUaW1lciA9IDA7XG4gIHByaXZhdGUgYmFzZVBvd2VyU3VyZ2VUaW1lciA9IDA7XG4gIHByaXZhdGUgYmFzZVBvd2VySGl0VGltZXIgPSAwO1xuICBwcml2YXRlIGJhc2VTaGllbGRGbGFzaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBzaWxvRnVlbEZsYXNoVGltZXIgPSAwO1xuICBwcml2YXRlIHNpbG9MYXN0RnVlbGVkSWR4ID0gLTE7XG4gIHByaXZhdGUgc3dhcm1SdXNoTGluZXNUaW1lciA9IDA7XG4gIHByaXZhdGUgcGVuZGluZ1R1cnJldEFuaW1JZHggPSAtMTtcbiAgcHJpdmF0ZSBhbmltYXRpbmdTd2FybXM6IFNldDxudW1iZXI+ID0gbmV3IFNldCgpO1xuICBwcml2YXRlIGFuaW1hdGluZ01pbmVzOiBTZXQ8bnVtYmVyPiA9IG5ldyBTZXQoKTtcbiAgcHJpdmF0ZSBzdGVhbUVtaXRBY2MgPSAwO1xuICBwcml2YXRlIGFtYmllbnRFbWl0QWNjID0gMDtcbiAgcHJpdmF0ZSBsYXN0VmlzdWFsQmFzZVBvcyA9IDI7XG4gIHByaXZhdGUgYmFzZU1vdmVUd2Vlbj86IFBoYXNlci5Ud2VlbnMuVHdlZW47XG4gIHByaXZhdGUgYmFzZVRyZWFkUGhhc2UgPSAwO1xuICBwcml2YXRlIGJhc2VQcmV2WSA9IDA7XG4gIHByaXZhdGUgYmFzZU1vdmVEaXIgPSAwO1xuICBwcml2YXRlIGJhc2VNb3ZlSXNCb29zdCA9IGZhbHNlO1xuICBwcml2YXRlIGJhc2VNb3ZlSXNSb2xsYmFjayA9IGZhbHNlO1xuICBwcml2YXRlIGJhc2VFbmdpbmVHbG93ID0gMDtcbiAgcHJpdmF0ZSBiYXNlVHJlYWRNYXJrQWNjID0gMDtcbiAgcHJpdmF0ZSBiYXNlRHVzdEFjYyA9IDA7XG4gIHByaXZhdGUgcGVuZGluZ0Jhc2VNb3ZlRGVsYXkgPSAwO1xuICBwcml2YXRlIHRyZWFkTWFya3M6IEJhc2VUcmVhZE1hcmtbXSA9IFtdO1xuICBwcml2YXRlIGNlbGxTdGVwRmxhc2hlczogQ2VsbFN0ZXBGbGFzaFtdID0gW107XG5cbiAgLy8gWm9uZSBiYWRnZXNcbiAgcHJpdmF0ZSBiYXNlWm9uZUJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3Bhd25Qb2ludEJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcm9ja2V0RnVlbEJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gV29ybGQtc3BhY2UgYW5pbWF0ZWQgRDYgZGllIG5lYXIgdGhlIEJhc2VcbiAgcHJpdmF0ZSBib2FyZERpZUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYm9hcmREaWVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYm9hcmREaWVUYWchOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBib2FyZERpZVJvbGxpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBib2FyZERpZUZhY2UgPSAxO1xuICBwcml2YXRlIGJvYXJkRGllVGltZXIgPSAwO1xuICBwcml2YXRlIGJvYXJkRGllVmlzaWJsZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBib2FyZERpZVRvbmU6ICduZXV0cmFsJyB8ICdnb29kJyA9ICduZXV0cmFsJztcblxuICAvLyBFbnRpdHkgcG9vbHNcbiAgcHJpdmF0ZSBtaW5lUG9vbDogTWFwPG51bWJlciwgTWluZVZpc3VhbD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgc3dhcm1Qb29sOiBNYXA8bnVtYmVyLCBTd2FybVZpc3VhbD4gPSBuZXcgTWFwKCk7XG5cbiAgLy8gQW1iaWVudCB3b3JsZC1zcGFjZSBzbW9nIG1vdGVzICYgZHluYW1pYyBWRlggcG9vbHNcbiAgcHJpdmF0ZSBzbW9nTW90ZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHI6IG51bWJlcjsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgYWxwaGE6IG51bWJlcjsgY29sb3I6IG51bWJlciB9W10gPSBbXTtcbiAgcHJpdmF0ZSBzbW9nR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBhcnRpY2xlczogVmZ4UGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIGFyY3M6IFZmeEFyY1tdID0gW107XG4gIHByaXZhdGUgZGVjYWxzOiBWZnhEZWNhbFtdID0gW107XG5cbiAgcHJpdmF0ZSBwcmV2aWV3QWN0aW9uOiBQcmV2aWV3QWN0aW9uID0gJ25vbmUnO1xuICBwcml2YXRlIHBpY2tNb2RlOiBCb2FyZFBpY2tNb2RlID0geyB0eXBlOiAnbm9uZScgfTtcblxuICBwdWJsaWMgb3ZlcnZpZXdNb2RlID0gZmFsc2U7XG4gIHByaXZhdGUgdGFyZ2V0U2Nyb2xsWSA9IDE4MDA7XG4gIHByaXZhdGUgdGFyZ2V0Wm9vbSA9IDE7XG4gIHByaXZhdGUgbWFudWFsRm9jdXNDZWxsOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ01vdmVkID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRTY3JvbGxZID0gMDtcblxuICBwcml2YXRlIGxhdW5jaFJvY2tldEdmeD86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsYXVuY2hBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXVuY2hQcm9ncmVzcyA9IDA7XG4gIHByaXZhdGUgZWxhcHNlZFRpbWUgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdCb2FyZFNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgaW5pdERlcHMoZW5naW5lOiBHYW1lRW5naW5lLCBhdWRpbzogQXVkaW9NYW5hZ2VyLCBvblJlYWR5PzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuZW5naW5lID0gZW5naW5lO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uUmVhZHlDYWxsYmFjayA9IG9uUmVhZHk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGlja01vZGUobW9kZTogQm9hcmRQaWNrTW9kZSk6IHZvaWQge1xuICAgIHRoaXMucGlja01vZGUgPSBtb2RlO1xuICB9XG5cbiAgcHVibGljIHNldFByZXZpZXdBY3Rpb24oYWN0aW9uOiBQcmV2aWV3QWN0aW9uKTogdm9pZCB7XG4gICAgdGhpcy5wcmV2aWV3QWN0aW9uID0gYWN0aW9uO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19zZWN0b3JfcmVhY3RvcicsICdhc3NldHMvYmFja2dyb3VuZHMvYmdfc2VjdG9yX3JlYWN0b3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19zZWN0b3JfcXVhcnJ5JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ19zZWN0b3JfcXVhcnJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfc2VjdG9yX2NoZW0nLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3NlY3Rvcl9jaGVtLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfc2VjdG9yX2ZvdW5kcnknLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3NlY3Rvcl9mb3VuZHJ5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfc2VjdG9yX3NpbG8nLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3NlY3Rvcl9zaWxvLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYm9hcmRfdG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMvYm9hcmRfdG93ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXNlX2NyYXdsZXInLCAnYXNzZXRzL3Nwcml0ZXMvYmFzZV9jcmF3bGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hhc21fcmF2aW5lJywgJ2Fzc2V0cy9zcHJpdGVzL2NoYXNtX3JhdmluZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N3YXJtX25lc3QnLCAnYXNzZXRzL3Nwcml0ZXMvc3dhcm1fbmVzdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3R1cnJldF9tb3VudGVkJywgJ2Fzc2V0cy9zcHJpdGVzL3R1cnJldF9tb3VudGVkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW5naW5lZXJfMScsICdhc3NldHMvc3ByaXRlcy9lbmdpbmVlcl8xLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW5naW5lZXJfMicsICdhc3NldHMvc3ByaXRlcy9lbmdpbmVlcl8yLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHVycmV0JywgJ2Fzc2V0cy9zcHJpdGVzL3R1cnJldC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21pbmUnLCAnYXNzZXRzL3Nwcml0ZXMvbWluZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhcnRfdG9rZW4nLCAnYXNzZXRzL3Nwcml0ZXMvcGFydF90b2tlbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N3YXJtJywgJ2Fzc2V0cy9zcHJpdGVzL3N3YXJtLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3dhcm1fYWNpZCcsICdhc3NldHMvc3ByaXRlcy9zd2FybV9hY2lkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3dhcm1fYnJ1dGUnLCAnYXNzZXRzL3Nwcml0ZXMvc3dhcm1fYnJ1dGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb3dlcl90b3dlcicsICdhc3NldHMvc3ByaXRlcy9wb3dlcl90b3dlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21vZHVsZV9jaGVtJywgJ2Fzc2V0cy9zcHJpdGVzL21vZHVsZV9jaGVtLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbW9kdWxlX3N0ZWFtJywgJ2Fzc2V0cy9zcHJpdGVzL21vZHVsZV9zdGVhbS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jhc2VfcmlnJywgJ2Fzc2V0cy9zcHJpdGVzL2Jhc2VfcmlnLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncXVhcnJ5X2NsaWZmJywgJ2Fzc2V0cy9zcHJpdGVzL3F1YXJyeV9jbGlmZi5wbmcnKTtcblxuICAgIHRoaXMubG9hZC5hdWRpbygnYmdtX3F1YXJyeScsICdhc3NldHMvYXVkaW8vYmdtX3F1YXJyeS5tcDMnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9jbGljaycsICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2RpY2UnLCAnYXNzZXRzL2F1ZGlvL3NmeF9kaWNlLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X21vdmUnLCAnYXNzZXRzL2F1ZGlvL3NmeF9tb3ZlLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X3R1cnJldCcsICdhc3NldHMvYXVkaW8vc2Z4X3R1cnJldC53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9wb3dlcicsICdhc3NldHMvYXVkaW8vc2Z4X3Bvd2VyLndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X3BhcnQnLCAnYXNzZXRzL2F1ZGlvL3NmeF9wYXJ0LndhdicpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2FsYXJtJywgJ2Fzc2V0cy9hdWRpby9zZnhfYWxhcm0ud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfc3dhcm0nLCAnYXNzZXRzL2F1ZGlvL3NmeF9zd2FybS53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9sYXVuY2gnLCAnYXNzZXRzL2F1ZGlvL3NmeF9sYXVuY2gud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfZXhwbG9zaW9uJywgJ2Fzc2V0cy9hdWRpby9zZnhfZXhwbG9zaW9uLndhdicpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN3YXJtUG9vbC5jbGVhcigpO1xuICAgIHRoaXMubWluZVBvb2wuY2xlYXIoKTtcbiAgICB0aGlzLmNoYXNtU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2hhc21CYWRnZXMuY2xlYXIoKTtcbiAgICB0aGlzLmNoYXNtVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuY2hhc21CdWlsZEJlYW1zID0gW107XG4gICAgdGhpcy5jaGFzbU1pc3RBY2MgPSAwO1xuICAgIHRoaXMudHVycmV0U3ByaXRlcyA9IFtdO1xuICAgIHRoaXMud29ybGRMYW1wcyA9IFtdO1xuICAgIHRoaXMud29ybGRWZW50QWNjID0gMDtcbiAgICB0aGlzLnNtb2dNb3RlcyA9IFtdO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy5hcmNzID0gW107XG4gICAgdGhpcy5kZWNhbHMgPSBbXTtcbiAgICB0aGlzLnRyZWFkTWFya3MgPSBbXTtcbiAgICB0aGlzLmNlbGxTdGVwRmxhc2hlcyA9IFtdO1xuICAgIHRoaXMuYW5pbWF0aW5nU3dhcm1zLmNsZWFyKCk7XG4gICAgdGhpcy5hbmltYXRpbmdNaW5lcy5jbGVhcigpO1xuICAgIHRoaXMubGF1bmNoQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5sYXVuY2hQcm9ncmVzcyA9IDA7XG4gICAgdGhpcy5sYXVuY2hSb2NrZXRHZnggPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5wcmV2aWV3QWN0aW9uID0gJ25vbmUnO1xuICAgIHRoaXMucGlja01vZGUgPSB7IHR5cGU6ICdub25lJyB9O1xuICAgIHRoaXMuYm9hcmREaWVSb2xsaW5nID0gZmFsc2U7XG4gICAgdGhpcy5ib2FyZERpZUZhY2UgPSAxO1xuICAgIHRoaXMuYm9hcmREaWVUaW1lciA9IDA7XG4gICAgdGhpcy5ib2FyZERpZVZpc2libGVUaW1lciA9IDA7XG4gICAgdGhpcy5ib2FyZERpZVRvbmUgPSAnbmV1dHJhbCc7XG4gICAgdGhpcy5vdmVydmlld01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLnRhcmdldFNjcm9sbFkgPSAxODAwO1xuICAgIHRoaXMudGFyZ2V0Wm9vbSA9IDE7XG4gICAgdGhpcy5tYW51YWxGb2N1c0NlbGwgPSBudWxsO1xuICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ01vdmVkID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRTY3JvbGxZID0gMDtcbiAgICB0aGlzLmJhc2VNb3ZlTW90aW9uVGltZXIgPSAwO1xuICAgIHRoaXMuYmFzZUhpdEZsYXNoVGltZXIgPSAwO1xuICAgIHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciA9IDA7XG4gICAgdGhpcy5iYXNlUG93ZXJIaXRUaW1lciA9IDA7XG4gICAgdGhpcy5iYXNlU2hpZWxkRmxhc2hUaW1lciA9IDA7XG4gICAgdGhpcy5zaWxvRnVlbEZsYXNoVGltZXIgPSAwO1xuICAgIHRoaXMuc2lsb0xhc3RGdWVsZWRJZHggPSAtMTtcbiAgICB0aGlzLnN3YXJtUnVzaExpbmVzVGltZXIgPSAwO1xuICAgIHRoaXMucGVuZGluZ1R1cnJldEFuaW1JZHggPSAtMTtcbiAgICB0aGlzLnN0ZWFtRW1pdEFjYyA9IDA7XG4gICAgdGhpcy5hbWJpZW50RW1pdEFjYyA9IDA7XG4gICAgdGhpcy5sYXN0VmlzdWFsQmFzZVBvcyA9IHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3M7XG4gICAgdGhpcy5iYXNlTW92ZVR3ZWVuID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuYmFzZVRyZWFkUGhhc2UgPSAwO1xuICAgIHRoaXMuYmFzZU1vdmVEaXIgPSAwO1xuICAgIHRoaXMuYmFzZU1vdmVJc0Jvb3N0ID0gZmFsc2U7XG4gICAgdGhpcy5iYXNlTW92ZUlzUm9sbGJhY2sgPSBmYWxzZTtcbiAgICB0aGlzLmJhc2VFbmdpbmVHbG93ID0gMDtcbiAgICB0aGlzLmJhc2VUcmVhZE1hcmtBY2MgPSAwO1xuICAgIHRoaXMuYmFzZUR1c3RBY2MgPSAwO1xuICAgIHRoaXMucGVuZGluZ0Jhc2VNb3ZlRGVsYXkgPSAwO1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgPSAwO1xuXG4gICAgLy8gMSAmIDIuIFNlYW1sZXNzIGZ1bGwtbGVuZ3RoIHdvcmxkLXNwYWNlIGluZHVzdHJpYWwgcXVhcnJ5L2NhbnlvbiBlbnZpcm9ubWVudCArIGZsYW5raW5nIHByb3BzICYgY29uZHVpdHNcbiAgICB0aGlzLmJ1aWxkV29ybGRFbnZpcm9ubWVudCgpO1xuXG4gICAgLy8gMy4gQ2VudGVycGllY2UgMC4uMjAgYm9hcmRcbiAgICB0aGlzLmJvYXJkSW1hZ2UgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdib2FyZF90b3dlcicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXRTY2FsZShCT0FSRF9TQ0FMRSlcbiAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgIC8vIDQuIEJvYXJkIHJhaWxzLCBiaW9tYXNzIHpvbmVzICYgY2VsbCBsYWJlbHNcbiAgICB0aGlzLmRyYXdCb2FyZExhYmVscygpO1xuXG4gICAgLy8gNS4gRHluYW1pYyBncmFwaGljcyBsYXllcnNcbiAgICB0aGlzLmNvbnZleW9yR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0LjQpO1xuICAgIHRoaXMuem9uZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNC44KTtcbiAgICB0aGlzLmRlY2FsR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1LjIpO1xuICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNS42KTtcbiAgICB0aGlzLmNoYXNtVW5kZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUuOSk7XG4gICAgdGhpcy5jaGFzbUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNi42KTtcbiAgICB0aGlzLnNpbG9WZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDcuMik7XG4gICAgdGhpcy5jaGFzbUJlYW1HZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE1LjUpO1xuICAgIHRoaXMudmZ4R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNi41KTtcblxuICAgIC8vIDViLiBTd2FybSBTcG9yZSBOZXN0cyBhdCBTcGF3biBQb2ludCAoTGVmdCAmIFJpZ2h0IHRyYWNrcylcbiAgICBjb25zdCBpbml0U3BZID0gdGhpcy5nZXRDZWxsWSgwKTtcbiAgICB0aGlzLm5lc3RMZWZ0ID0gdGhpcy5hZGQuaW1hZ2UoLUxBTkVfT0ZGU0VUX1gsIGluaXRTcFksICdzd2FybV9uZXN0Jykuc2V0U2NhbGUoMC4zNCkuc2V0RGVwdGgoNS4xKS5zZXRBbHBoYSgwLjkyKTtcbiAgICB0aGlzLm5lc3RSaWdodCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoTEFORV9PRkZTRVRfWCwgaW5pdFNwWSwgJ3N3YXJtX25lc3QnKVxuICAgICAgLnNldFNjYWxlKDAuMzQpXG4gICAgICAuc2V0RmxpcFgodHJ1ZSlcbiAgICAgIC5zZXREZXB0aCg1LjEpXG4gICAgICAuc2V0QWxwaGEoMC45Mik7XG5cbiAgICAvLyA2LiBTaGFyZWQgQmFzZSBjb250YWluZXIgKE11bHRpLWxheWVyZWQgTW9iaWxlIEluZHVzdHJpYWwgQ3Jhd2xlciBGb3J0cmVzcylcbiAgICBjb25zdCBzdGFydFkgPSB0aGlzLmdldENlbGxZKE1hdGgubWF4KDAsIHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3MpKTtcbiAgICB0aGlzLmJhc2VQcmV2WSA9IHN0YXJ0WTtcbiAgICB0aGlzLmJhc2VDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgc3RhcnRZKS5zZXREZXB0aCg5KTtcbiAgICB0aGlzLmJhc2VVbmRlckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5iYXNlQ3Jhd2xlclNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdiYXNlX2NyYXdsZXInKS5zZXRTY2FsZSgwLjU2KTtcbiAgICB0aGlzLmJhc2VDb3JlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmxvZ2lzdFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKC03NiwgLTgsICdlbmdpbmVlcl8xJykuc2V0U2NhbGUoMC40NCk7XG4gICAgdGhpcy5kZWZlbmRlclNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDc2LCAtOCwgJ2VuZ2luZWVyXzInKS5zZXRTY2FsZSgwLjQ0KTtcbiAgICB0aGlzLmJhc2VUdXJyZXRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMzQpO1xuICAgIHRoaXMuYmFzZUxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC04MiwgJ1x1MjY5OSBcdTA0MTFcdTA0MTBcdTA0MTdcdTA0MTAgKFx1MDQzQVx1MDQzQi4gMiknLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTdGVlbERpc3BsYXksIERlamFWdSBTYW5zLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmVmM2M3JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBmMTcyYWYyJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuYmFzZUNvbnRhaW5lci5hZGQoW1xuICAgICAgdGhpcy5iYXNlVW5kZXJHZngsXG4gICAgICB0aGlzLmJhc2VDcmF3bGVyU3ByaXRlLFxuICAgICAgdGhpcy5iYXNlQ29yZUdmeCxcbiAgICAgIHRoaXMubG9naXN0U3ByaXRlLFxuICAgICAgdGhpcy5kZWZlbmRlclNwcml0ZSxcbiAgICAgIHRoaXMuYmFzZVR1cnJldENvbnRhaW5lcixcbiAgICAgIHRoaXMuYmFzZUxhYmVsLFxuICAgIF0pO1xuXG4gICAgLy8gNy4gWm9uZSAmIFJvY2tldCBiYWRnZXNcbiAgICB0aGlzLmJhc2Vab25lQmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoLTE2NiwgdGhpcy5nZXRDZWxsWSgxKSwgJ1x1RDgzRFx1REVFMSBcdTA0MTdcdTA0MUVcdTA0MURcdTA0MTAgXHUwNDExXHUwNDEwXHUwNDE3XHUwNDJCJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3RlZWxEaXNwbGF5LCBEZWphVnUgU2Fucywgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTAuNXB4JyxcbiAgICAgICAgY29sb3I6ICcjYmFlNmZkJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBjNGE2ZWVlJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigxLCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMTEuNSk7XG5cbiAgICB0aGlzLnNwYXduUG9pbnRCYWRnZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgtMTY2LCB0aGlzLmdldENlbGxZKDApLCAnXHVEODNFXHVERDVBIFx1MDQyMlx1MDQxRVx1MDQyN1x1MDQxQVx1MDQxMCBcdTA0MTJcdTA0MkJcdTA0MUZcdTA0MjNcdTA0MjFcdTA0MUFcdTA0MTAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTdGVlbERpc3BsYXksIERlamFWdSBTYW5zLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMC41cHgnLFxuICAgICAgICBjb2xvcjogJyNmZWNhY2EnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjN2YxZDFkZWUnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgxMS41KTtcblxuICAgIHRoaXMucm9ja2V0RnVlbEJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDI2LCBgXHUyNkZEIFx1MDQxN1x1MDQxMFx1MDQxRlx1MDQyMFx1MDQxMFx1MDQxMlx1MDQxQVx1MDQxMCBcdTA0MjBcdTA0MTBcdTA0MUFcdTA0MTVcdTA0MjJcdTA0MkI6IDAvJHtST0NLRVRfRlVFTF9UQVJHRVR9YCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3RlZWxNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzExLjVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZlZjA4YScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwZjE3MmFlNicsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDExLjUpO1xuXG4gICAgLy8gOC4gV29ybGQtc3BhY2UgRDYgdmlzdWFsaXplclxuICAgIHRoaXMuYm9hcmREaWVDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTkpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMuYm9hcmREaWVHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuYm9hcmREaWVUYWcgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTdGVlbERpc3BsYXksIERlamFWdSBTYW5zLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBmMTcyYWVlJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuYm9hcmREaWVDb250YWluZXIuYWRkKFt0aGlzLmJvYXJkRGllR2Z4LCB0aGlzLmJvYXJkRGllVGFnXSk7XG5cbiAgICAvLyA5LiBDYW1lcmEgcGFuICsgYm9hcmQgY2xpY2sgcGlja2luZ1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMuY2FtU3RhcnRTY3JvbGxZID0gdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcgfHwgIXBvaW50ZXIuaXNEb3duKSByZXR1cm47XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFgsIHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WSk7XG4gICAgICBpZiAoZGlzdCA+IDcpIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgIGlmICh0aGlzLm92ZXJ2aWV3TW9kZSkgcmV0dXJuO1xuICAgICAgaWYgKHRoaXMuZHJhZ01vdmVkKSB7XG4gICAgICAgIHRoaXMubWFudWFsRm9jdXNDZWxsID0gbnVsbDtcbiAgICAgICAgY29uc3QgZHkgPSAodGhpcy5kcmFnU3RhcnRZIC0gcG9pbnRlci55KSAvIE1hdGgubWF4KDAuNCwgdGhpcy5jYW1lcmFzLm1haW4uem9vbSk7XG4gICAgICAgIHRoaXMudGFyZ2V0U2Nyb2xsWSA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuY2FtU3RhcnRTY3JvbGxZICsgZHksIC0xMDAsIEJPQVJEX1RPVEFMX0ggKyAxMDApO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgY29uc3Qgd2FzQ2xpY2sgPSB0aGlzLmlzRHJhZ2dpbmcgJiYgIXRoaXMuZHJhZ01vdmVkO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICBpZiAod2FzQ2xpY2spIHtcbiAgICAgICAgdGhpcy5oYW5kbGVCb2FyZENsaWNrKHBvaW50ZXIpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuaW5wdXQub24oJ3doZWVsJywgKF9wdHI6IHVua25vd24sIF9vYmpzOiB1bmtub3duLCBfZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4ge1xuICAgICAgaWYgKHRoaXMub3ZlcnZpZXdNb2RlKSByZXR1cm47XG4gICAgICB0aGlzLm1hbnVhbEZvY3VzQ2VsbCA9IG51bGw7XG4gICAgICB0aGlzLnRhcmdldFNjcm9sbFkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnRhcmdldFNjcm9sbFkgKyBkeSAqIDAuNjUsIC04MCwgQk9BUkRfVE9UQUxfSCArIDgwKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IG9uUmVzaXplID0gKCk6IHZvaWQgPT4ge1xuICAgICAgdGhpcy51cGRhdGVDYW1lcmFGcmFtaW5nKHRydWUpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcblxuICAgIHRoaXMuZW5naW5lLm9mZignc3RhdGVDaGFuZ2VkJywgdGhpcy5vbkVuZ2luZVN0YXRlQ2hhbmdlZCwgdGhpcyk7XG4gICAgdGhpcy5lbmdpbmUub2ZmKCd2aXN1YWxFdmVudCcsIHRoaXMuaGFuZGxlVmlzdWFsRXZlbnQsIHRoaXMpO1xuICAgIHRoaXMuZW5naW5lLm9uKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uRW5naW5lU3RhdGVDaGFuZ2VkLCB0aGlzKTtcbiAgICB0aGlzLmVuZ2luZS5vbigndmlzdWFsRXZlbnQnLCB0aGlzLmhhbmRsZVZpc3VhbEV2ZW50LCB0aGlzKTtcblxuICAgIHRoaXMuc3luY0Zyb21TdGF0ZSgpO1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhRnJhbWluZyh0cnVlKTtcblxuICAgIGlmICh0aGlzLm9uUmVhZHlDYWxsYmFjaykge1xuICAgICAgdGhpcy5vblJlYWR5Q2FsbGJhY2soKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdCYXNlRHluYW1pY092ZXJsYXlzKHRpbWVTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGU7XG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aW1lU2VjICogNC41KTtcbiAgICBjb25zdCBmYXN0UHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aW1lU2VjICogMTIpO1xuICAgIGNvbnN0IGlzTW92aW5nID0gdGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyID4gMDtcbiAgICBjb25zdCBlbmdCb29zdCA9IHRoaXMuYmFzZUVuZ2luZUdsb3c7XG5cbiAgICAvLyAxLiBVbmRlcmdsb3csIGdyb3VuZGVkIHNoYWRvdywgZGlyZWN0aW9uYWwgaGVhZGxhbXBzICYgZXhoYXVzdCBnbG93IGJlbmVhdGggY3Jhd2xlclxuICAgIGNvbnN0IHVnID0gdGhpcy5iYXNlVW5kZXJHZng7XG4gICAgdWcuY2xlYXIoKTtcbiAgICAvLyBEcm9wIHNoYWRvd1xuICAgIHVnLmZpbGxTdHlsZSgweDAyMDYxNywgMC41OCk7XG4gICAgdWcuZmlsbFJvdW5kZWRSZWN0KC0xNDYsIC02NCwgMjkyLCAxMzgsIDEyKTtcbiAgICAvLyBSb2xlLXRpbnRlZCBwZXJpbWV0ZXIgcmltIHVuZGVyIGNyYXdsZXJcbiAgICBjb25zdCByb2xlQ29sID1cbiAgICAgIHN0LmFjdGl2ZVJvbGUgPT09ICdsb2dpc3QnID8gMHhmNTllMGIgOiBzdC5hY3RpdmVSb2xlID09PSAnZGVmZW5kZXInID8gMHgzOGJkZjggOiAweGMwODRmYztcbiAgICB1Zy5saW5lU3R5bGUoMi41LCByb2xlQ29sLCAwLjQyICsgMC4zNSAqIHB1bHNlKTtcbiAgICB1Zy5zdHJva2VSb3VuZGVkUmVjdCgtMTQ0LCAtNjgsIDI4OCwgMTM2LCAxMCk7XG5cbiAgICAvLyBEaXJlY3Rpb25hbCBoZWFkbGlnaHRzIChhZHZhbmNpbmcgdXApIG9yIHJldmVyc2Ugd2FybmluZyBsYW1wcyAoYmFja2luZyBkb3duKVxuICAgIGlmIChpc01vdmluZyAmJiB0aGlzLmJhc2VNb3ZlRGlyIDwgMCkge1xuICAgICAgY29uc3QgYmVhbUNvbCA9IHRoaXMuYmFzZU1vdmVJc0Jvb3N0ID8gMHhmZGJhNzQgOiAweGJhZTZmZDtcbiAgICAgIGNvbnN0IGJlYW1BbHBoYSA9ICgwLjE2ICsgMC4xNCAqIGZhc3RQdWxzZSkgKiBNYXRoLm1heCgwLjQsIGVuZ0Jvb3N0KTtcbiAgICAgIGZvciAoY29uc3QgaHggb2YgWy02NCwgNjRdKSB7XG4gICAgICAgIHVnLmZpbGxTdHlsZShiZWFtQ29sLCBiZWFtQWxwaGEpO1xuICAgICAgICB1Zy5maWxsVHJpYW5nbGUoaHggLSA4LCAtNjQsIGh4ICsgOCwgLTY0LCBoeCAtIDI4LCAtMTE4KTtcbiAgICAgICAgdWcuZmlsbFRyaWFuZ2xlKGh4IC0gOCwgLTY0LCBoeCArIDgsIC02NCwgaHggKyAyOCwgLTExOCk7XG4gICAgICAgIHVnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC44NSk7XG4gICAgICAgIHVnLmZpbGxDaXJjbGUoaHgsIC02NCwgNCk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChpc01vdmluZyAmJiB0aGlzLmJhc2VNb3ZlRGlyID4gMCkge1xuICAgICAgY29uc3QgcmV2Q29sID0gdGhpcy5iYXNlTW92ZUlzUm9sbGJhY2sgPyAweGVmNDQ0NCA6IDB4ZmJiZjI0O1xuICAgICAgZm9yIChjb25zdCByeCBvZiBbLTY0LCA2NF0pIHtcbiAgICAgICAgdWcuZmlsbFN0eWxlKHJldkNvbCwgMC4yNSArIDAuNDUgKiBmYXN0UHVsc2UpO1xuICAgICAgICB1Zy5maWxsQ2lyY2xlKHJ4LCA2NiwgMTQgKyBmYXN0UHVsc2UgKiA1KTtcbiAgICAgICAgdWcuZmlsbFN0eWxlKDB4ZmVmMDhhLCAwLjkpO1xuICAgICAgICB1Zy5maWxsQ2lyY2xlKHJ4LCA2NCwgNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRXhoYXVzdCBnbG93IC8gdGhydXN0ZXIgZmxhcmUgYXQgcmVhciB0d2luIHZlbnRzIHdoZW4gbW92aW5nIG9yIGhpZ2ggcG93ZXJcbiAgICBpZiAoaXNNb3ZpbmcgfHwgc3QucG93ZXIgPj0gNCkge1xuICAgICAgY29uc3QgaGVhdEFscGhhID0gaXNNb3ZpbmcgPyAwLjU1ICsgMC4zNSAqIGVuZ0Jvb3N0IDogMC4yMiArIDAuMTIgKiBwdWxzZTtcbiAgICAgIGNvbnN0IGhlYXRDb2wgPSB0aGlzLmJhc2VNb3ZlSXNSb2xsYmFja1xuICAgICAgICA/IDB4ZWY0NDQ0XG4gICAgICAgIDogdGhpcy5iYXNlTW92ZUlzQm9vc3RcbiAgICAgICAgPyAweGY5NzMxNlxuICAgICAgICA6IGlzTW92aW5nXG4gICAgICAgID8gMHhmYmJmMjRcbiAgICAgICAgOiAweDM4YmRmODtcbiAgICAgIGNvbnN0IHJPdXRlciA9IGlzTW92aW5nID8gKHRoaXMuYmFzZU1vdmVJc0Jvb3N0ID8gMjIgOiAxNikgKyBmYXN0UHVsc2UgKiA0IDogMTA7XG4gICAgICBmb3IgKGNvbnN0IGV4IG9mIFstOTQsIDk0XSkge1xuICAgICAgICB1Zy5maWxsU3R5bGUoaGVhdENvbCwgaGVhdEFscGhhKTtcbiAgICAgICAgdWcuZmlsbENpcmNsZShleCwgNjIsIHJPdXRlcik7XG4gICAgICAgIGlmIChpc01vdmluZykge1xuICAgICAgICAgIHVnLmZpbGxTdHlsZSgweGZlZjA4YSwgMC43NSAqIGVuZ0Jvb3N0KTtcbiAgICAgICAgICB1Zy5maWxsQ2lyY2xlKGV4LCA2Miwgck91dGVyICogMC40NSk7XG4gICAgICAgICAgLy8gRGlzdGluY3QgdHdpbiBhZnRlcmJ1cm5lciBmbGFtZSBjb25lcyBmb3IgKzIgT3ZlcmRyaXZlIGJvb3N0IVxuICAgICAgICAgIGlmICh0aGlzLmJhc2VNb3ZlSXNCb29zdCAmJiB0aGlzLmJhc2VNb3ZlRGlyIDwgMCkge1xuICAgICAgICAgICAgY29uc3QgZmxhbWVMZW4gPSA0NiArIGZhc3RQdWxzZSAqIDI2O1xuICAgICAgICAgICAgdWcuZmlsbFN0eWxlKDB4Zjk3MzE2LCAwLjg1ICogTWF0aC5tYXgoMC40NSwgZW5nQm9vc3QpKTtcbiAgICAgICAgICAgIHVnLmZpbGxUcmlhbmdsZShleCAtIDEzLCA2NCwgZXggKyAxMywgNjQsIGV4LCA2NCArIGZsYW1lTGVuKTtcbiAgICAgICAgICAgIHVnLmZpbGxTdHlsZSgweGZlZjA4YSwgMC45NSAqIE1hdGgubWF4KDAuNSwgZW5nQm9vc3QpKTtcbiAgICAgICAgICAgIHVnLmZpbGxUcmlhbmdsZShleCAtIDYsIDY0LCBleCArIDYsIDY0LCBleCwgNjQgKyBmbGFtZUxlbiAqIDAuNjUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIER5bmFtaWMgQ29yZSwgUG93ZXIgTEVEcywgRW5naW5lZXIgSGFsb3MgJiBTcGlubmluZyBUYW5rIFRyZWFkcyBvbiB0b3Agb2YgY2hhc3Npc1xuICAgIGNvbnN0IGNnID0gdGhpcy5iYXNlQ29yZUdmeDtcbiAgICBjZy5jbGVhcigpO1xuXG4gICAgLy8gQ2VudHJhbCByZWFjdG9yIGNvcmUgZ2xvdyBzY2FsZWQgYnkgUG93ZXIgKDAuLjYpICsgbW92ZW1lbnQgZW5naW5lIHN1cmdlXG4gICAgY29uc3QgcG93ZXJSYXRpbyA9IHN0LnBvd2VyIC8gNjtcbiAgICBpZiAoc3QucG93ZXIgPT09IDApIHtcbiAgICAgIC8vIENyaXRpY2FsIGZsaWNrZXJpbmcgcmVkL2FtYmVyIHNob3J0LWNpcmN1aXQgd2FybmluZ1xuICAgICAgY2cuZmlsbFN0eWxlKDB4ZWY0NDQ0LCAwLjMgKyAwLjQ1ICogZmFzdFB1bHNlKTtcbiAgICAgIGNnLmZpbGxDaXJjbGUoMCwgLTQsIDE4ICsgZmFzdFB1bHNlICogNSk7XG4gICAgICBjZy5saW5lU3R5bGUoMiwgMHhmY2E1YTUsIDAuNyAqIGZhc3RQdWxzZSk7XG4gICAgICBjZy5zdHJva2VDaXJjbGUoMCwgLTQsIDIyKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY29yZUNvbCA9IHRoaXMuYmFzZU1vdmVJc0Jvb3N0ICYmIGlzTW92aW5nID8gMHhmOTczMTYgOiBzdC5wb3dlciA+PSA0ID8gMHgyMmQzZWUgOiAweDM4YmRmODtcbiAgICAgIGNvbnN0IHN1cmdlQm9vc3QgPVxuICAgICAgICAodGhpcy5iYXNlUG93ZXJTdXJnZVRpbWVyID4gMCA/IDE0ICogKHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciAvIDAuNjUpIDogMCkgKyBlbmdCb29zdCAqIDExO1xuICAgICAgY2cuZmlsbFN0eWxlKGNvcmVDb2wsICgwLjIgKyAwLjI4ICogcG93ZXJSYXRpbyArIDAuMjIgKiBlbmdCb29zdCkgKiAoMC43NSArIDAuMjUgKiBwdWxzZSkpO1xuICAgICAgY2cuZmlsbENpcmNsZSgwLCAtNCwgMTggKyBwb3dlclJhdGlvICogMTQgKyBzdXJnZUJvb3N0KTtcbiAgICAgIGNnLmZpbGxTdHlsZSgweGUwZjJmZSwgMC41OCArIDAuMzUgKiBwdWxzZSk7XG4gICAgICBjZy5maWxsQ2lyY2xlKDAsIC00LCA2ICsgcG93ZXJSYXRpbyAqIDQgKyBlbmdCb29zdCAqIDMpO1xuICAgICAgLy8gR2xvd2luZyBjb25kdWl0IHB1bHNlIGxpbmVzIHJhZGlhdGluZyBmcm9tIHJlYWN0b3IgY29yZSB0byBib3RoIHRyZWFkIGRyaXZlc1xuICAgICAgY2cubGluZVN0eWxlKDIgKyBlbmdCb29zdCAqIDEuNSwgY29yZUNvbCwgMC4zOCArIDAuNCAqIE1hdGgubWF4KHB1bHNlICogcG93ZXJSYXRpbywgZW5nQm9vc3QpKTtcbiAgICAgIGNnLmxpbmVCZXR3ZWVuKC0xMDYsIC00LCAtMTQsIC00KTtcbiAgICAgIGNnLmxpbmVCZXR3ZWVuKDE0LCAtNCwgMTA2LCAtNCk7XG4gICAgICBpZiAoc3QucG93ZXIgPj0gNCB8fCBpc01vdmluZykge1xuICAgICAgICBjZy5saW5lU3R5bGUoMS42LCB0aGlzLmJhc2VNb3ZlSXNCb29zdCAmJiBpc01vdmluZyA/IDB4ZmVmMDhhIDogMHg2N2U4ZjksIDAuNTUgKiBwdWxzZSArIDAuMyAqIGVuZ0Jvb3N0KTtcbiAgICAgICAgY2cuc3Ryb2tlQ2lyY2xlKDAsIC00LCAyNCArIHB1bHNlICogNCArIGVuZ0Jvb3N0ICogNCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTWVjaGFuaWNhbCBnZWFyLXJpbmcgcHVsc2UgYXJvdW5kIHJlYWN0b3IgY29yZSBkdXJpbmcgRmFjdG9yeSBQb3dlciBVcGdyYWRlXG4gICAgaWYgKHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciA+IDApIHtcbiAgICAgIGNvbnN0IHNyID0gdGhpcy5iYXNlUG93ZXJTdXJnZVRpbWVyIC8gMC42NTtcbiAgICAgIGNvbnN0IGdlYXJSID0gMjYgKyAoMSAtIHNyKSAqIDMyO1xuICAgICAgY2cubGluZVN0eWxlKDMsIDB4NjdlOGY5LCAwLjg1ICogc3IpO1xuICAgICAgY2cuc3Ryb2tlQ2lyY2xlKDAsIC00LCBnZWFyUik7XG4gICAgICBjb25zdCB0ZWV0aCA9IDg7XG4gICAgICBjb25zdCByb3QgPSB0aW1lU2VjICogNztcbiAgICAgIGZvciAobGV0IHQgPSAwOyB0IDwgdGVldGg7IHQrKykge1xuICAgICAgICBjb25zdCBhID0gcm90ICsgKHQgKiBNYXRoLlBJICogMikgLyB0ZWV0aDtcbiAgICAgICAgY2cubGluZVN0eWxlKDMuNSwgMHhmZWYwOGEsIDAuOSAqIHNyKTtcbiAgICAgICAgY2cubGluZUJldHdlZW4oXG4gICAgICAgICAgTWF0aC5jb3MoYSkgKiAoZ2VhclIgLSA0KSxcbiAgICAgICAgICAtNCArIE1hdGguc2luKGEpICogKGdlYXJSIC0gNCksXG4gICAgICAgICAgTWF0aC5jb3MoYSkgKiAoZ2VhclIgKyA3KSxcbiAgICAgICAgICAtNCArIE1hdGguc2luKGEpICogKGdlYXJSICsgNylcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEaWVnZXRpYyA2LXNlZ21lbnQgUG93ZXIgQmFyIExFRHMgYWxvbmcgdXBwZXIgYnVsa2hlYWQgKHdpdGggc3VyZ2Ugc3dlZXAgLyBoaXQgZmxpY2tlcilcbiAgICBjb25zdCBsZWRTdGFydFggPSAtMzU7XG4gICAgY29uc3QgbGVkWSA9IC00NDtcbiAgICBjZy5maWxsU3R5bGUoMHgwZjE3MmEsIDAuODgpO1xuICAgIGNnLmZpbGxSb3VuZGVkUmVjdChsZWRTdGFydFggLSA1LCBsZWRZIC0gNSwgODAsIDEwLCAzKTtcbiAgICBjb25zdCBzdXJnZVN3ZWVwID0gdGhpcy5iYXNlUG93ZXJTdXJnZVRpbWVyID4gMCA/ICgxIC0gdGhpcy5iYXNlUG93ZXJTdXJnZVRpbWVyIC8gMC42NSkgKiA2IDogLTE7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGx4ID0gbGVkU3RhcnRYICsgaSAqIDE0O1xuICAgICAgY29uc3QgbGl0ID0gaSA8IHN0LnBvd2VyO1xuICAgICAgbGV0IGxlZENvbG9yID0gbGl0ID8gKGkgPj0gMyA/IDB4MjJkM2VlIDogMHgzOGJkZjgpIDogMHgxZTI5M2I7XG4gICAgICBpZiAodGhpcy5iYXNlUG93ZXJIaXRUaW1lciA+IDAgJiYgKGkgPT09IHN0LnBvd2VyIHx8IChsaXQgJiYgTWF0aC5zaW4odGltZVNlYyAqIDQ4ICsgaSkgPiAwLjIpKSkge1xuICAgICAgICBsZWRDb2xvciA9IDB4ZWY0NDQ0O1xuICAgICAgfSBlbHNlIGlmIChzdXJnZVN3ZWVwID49IDAgJiYgbGl0ICYmIE1hdGguYWJzKGkgLSBzdXJnZVN3ZWVwKSA8IDEuMykge1xuICAgICAgICBsZWRDb2xvciA9IDB4ZmVmMDhhO1xuICAgICAgfVxuICAgICAgY2cuZmlsbFN0eWxlKGxlZENvbG9yLCBsaXQgfHwgdGhpcy5iYXNlUG93ZXJIaXRUaW1lciA+IDAgPyAwLjk1IDogMC43NSk7XG4gICAgICBjZy5maWxsUmVjdChseCwgbGVkWSAtIDMsIDEwLCA2KTtcbiAgICAgIGlmIChsaXQpIHtcbiAgICAgICAgY2cuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjQ1ICogcHVsc2UpO1xuICAgICAgICBjZy5maWxsUmVjdChseCArIDEsIGxlZFkgLSAyLCA4LCAyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBFbWVyYWxkIGVuZXJneSBzaGllbGQgYmFycmllciBhcmMgd2hlbiBhIFR1cnJldCBhYnNvcmJzIFN3YXJtIGRhbWFnZVxuICAgIGlmICh0aGlzLmJhc2VTaGllbGRGbGFzaFRpbWVyID4gMCkge1xuICAgICAgY29uc3Qgc2YgPSB0aGlzLmJhc2VTaGllbGRGbGFzaFRpbWVyIC8gMC41NTtcbiAgICAgIGNnLmxpbmVTdHlsZSgxMCwgMHgyMmM1NWUsIDAuMjggKiBzZik7XG4gICAgICBjZy5iZWdpblBhdGgoKTtcbiAgICAgIGNnLmFyYygwLCAxOCwgMTI2LCAwLjEyICogTWF0aC5QSSwgMC44OCAqIE1hdGguUEksIGZhbHNlKTtcbiAgICAgIGNnLnN0cm9rZVBhdGgoKTtcbiAgICAgIGNnLmxpbmVTdHlsZSg0LCAweDg2ZWZhYywgMC45NSAqIHNmKTtcbiAgICAgIGNnLmJlZ2luUGF0aCgpO1xuICAgICAgY2cuYXJjKDAsIDE4LCAxMjYsIDAuMTIgKiBNYXRoLlBJLCAwLjg4ICogTWF0aC5QSSwgZmFsc2UpO1xuICAgICAgY2cuc3Ryb2tlUGF0aCgpO1xuICAgICAgY2cubGluZVN0eWxlKDIsIDB4ZmZmZmZmLCAwLjg1ICogc2YpO1xuICAgICAgY2cuYmVnaW5QYXRoKCk7XG4gICAgICBjZy5hcmMoMCwgMTgsIDEyMiwgMC4xOCAqIE1hdGguUEksIDAuODIgKiBNYXRoLlBJLCBmYWxzZSk7XG4gICAgICBjZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIGVuZ2luZWVyIGRlY2sgaGlnaGxpZ2h0IHJpbmdcbiAgICBpZiAoc3QuYWN0aXZlUm9sZSA9PT0gJ2xvZ2lzdCcpIHtcbiAgICAgIGNnLmxpbmVTdHlsZSgyLCAweGZiYmYyNCwgMC42NSArIDAuMyAqIHB1bHNlKTtcbiAgICAgIGNnLnN0cm9rZUNpcmNsZSgtNzYsIDQsIDIyICsgcHVsc2UgKiAyKTtcbiAgICAgIGNnLmZpbGxTdHlsZSgweGZiYmYyNCwgMC4xNCk7XG4gICAgICBjZy5maWxsQ2lyY2xlKC03NiwgNCwgMjApO1xuICAgIH0gZWxzZSBpZiAoc3QuYWN0aXZlUm9sZSA9PT0gJ2RlZmVuZGVyJykge1xuICAgICAgY2cubGluZVN0eWxlKDIsIDB4MzhiZGY4LCAwLjY1ICsgMC4zICogcHVsc2UpO1xuICAgICAgY2cuc3Ryb2tlQ2lyY2xlKDc2LCA0LCAyMiArIHB1bHNlICogMik7XG4gICAgICBjZy5maWxsU3R5bGUoMHgzOGJkZjgsIDAuMTQpO1xuICAgICAgY2cuZmlsbENpcmNsZSg3NiwgNCwgMjApO1xuICAgIH1cblxuICAgIC8vIFZlbG9jaXR5LXN5bmNlZCBBbmltYXRlZCBDYXRlcnBpbGxhciBUcmVhZHMgKGxlZnQgJiByaWdodCB0cmFjayBob3VzaW5ncylcbiAgICBjb25zdCB0cmVhZFNwYWNpbmcgPSAxMztcbiAgICBjb25zdCB0cmVhZE9mZnNldCA9ICgodGhpcy5iYXNlVHJlYWRQaGFzZSAlIHRyZWFkU3BhY2luZykgKyB0cmVhZFNwYWNpbmcpICUgdHJlYWRTcGFjaW5nO1xuICAgIGNvbnN0IGNsZWF0Q29sID0gIWlzTW92aW5nXG4gICAgICA/IDB4OTRhM2I4XG4gICAgICA6IHRoaXMuYmFzZU1vdmVJc1JvbGxiYWNrXG4gICAgICA/IDB4Zjg3MTcxXG4gICAgICA6IHRoaXMuYmFzZU1vdmVJc0Jvb3N0XG4gICAgICA/IDB4ZmJiZjI0XG4gICAgICA6IDB4N2RkM2ZjO1xuICAgIGNvbnN0IGNsZWF0QWxwaGEgPSBpc01vdmluZyA/IDAuOTIgOiAwLjI4O1xuXG4gICAgZm9yIChjb25zdCBzaWRlIG9mIFstMSwgMV0pIHtcbiAgICAgIGNvbnN0IHR4MCA9IHNpZGUgPCAwID8gLTEzNiA6IDExMjtcbiAgICAgIGNvbnN0IHR3ID0gMjQ7XG4gICAgICAvLyBTdWJ0bGUgZGFyayB0cmVhZCBjaGFubmVsIGhpZ2hsaWdodCB3aGVuIG1vdmluZyBzbyByb2xsaW5nIGJhcnMgcG9wIGNyaXNwbHlcbiAgICAgIGlmIChpc01vdmluZykge1xuICAgICAgICBjZy5maWxsU3R5bGUoMHgwOTBkMTQsIDAuNDUpO1xuICAgICAgICBjZy5maWxsUmVjdCh0eDAsIC01OCwgdHcsIDExNik7XG4gICAgICB9XG4gICAgICBmb3IgKGxldCB0eSA9IC01NiArIHRyZWFkT2Zmc2V0OyB0eSA8PSA1NDsgdHkgKz0gdHJlYWRTcGFjaW5nKSB7XG4gICAgICAgIC8vIERhcmsgc3RlZWwgZ3JvdXNlciBncm9vdmVcbiAgICAgICAgY2cuZmlsbFN0eWxlKDB4MGYxNzJhLCBpc01vdmluZyA/IDAuODggOiAwLjM1KTtcbiAgICAgICAgY2cuZmlsbFJlY3QodHgwICsgMSwgdHkgLSAyLCB0dyAtIDIsIDUpO1xuICAgICAgICAvLyBCcmlnaHQgc3BlY3VsYXIgbWV0YWxsaWMgLyBoZWF0LWxpdCB0cmVhZCBjbGVhdFxuICAgICAgICBjZy5maWxsU3R5bGUoY2xlYXRDb2wsIGNsZWF0QWxwaGEpO1xuICAgICAgICBjZy5maWxsUmVjdCh0eDAgKyAyLCB0eSAtIDEsIHR3IC0gNCwgMi41KTtcbiAgICAgIH1cbiAgICAgIC8vIEZyb250ICYgcmVhciBkcml2ZSBzcHJvY2tldCBnbG93IGluZGljYXRvcnMgd2hpbGUgdHJlYWRzIHNwaW5cbiAgICAgIGlmIChpc01vdmluZykge1xuICAgICAgICBjZy5saW5lU3R5bGUoMS44LCBjbGVhdENvbCwgMC41NSArIDAuMzUgKiBmYXN0UHVsc2UpO1xuICAgICAgICBjZy5zdHJva2VSZWN0KHR4MCwgLTU4LCB0dywgMTE2KTtcbiAgICAgICAgY2cuZmlsbFN0eWxlKGNsZWF0Q29sLCAwLjc1ICogZmFzdFB1bHNlKTtcbiAgICAgICAgY2cuZmlsbFJlY3QodHgwICsgNCwgLTU2LCB0dyAtIDgsIDQpO1xuICAgICAgICBjZy5maWxsUmVjdCh0eDAgKyA0LCA1MiwgdHcgLSA4LCA0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUdXJyZXQgaGFyZHBvaW50IHN0YXR1cyByaW5ncyAoZ3JlZW4gTEVEIG9uIGFjdGl2ZSB0dXJyZXRzLCBkaW0gYW1iZXIgb24gZW1wdHkgc29ja2V0cylcbiAgICBjb25zdCBzb2NrZXRYcyA9IFstNDIsIDAsIDQyXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IE1BWF9UVVJSRVRTOyBpKyspIHtcbiAgICAgIGNvbnN0IHN4ID0gc29ja2V0WHNbaV07XG4gICAgICBjb25zdCBzeSA9IDM0O1xuICAgICAgY29uc3QgYWN0aXZlID0gaSA8IHN0LnR1cnJldHM7XG4gICAgICBpZiAoYWN0aXZlKSB7XG4gICAgICAgIGNnLmxpbmVTdHlsZSgxLjgsIDB4NGFkZTgwLCAwLjU1ICsgMC4zNSAqIHB1bHNlKTtcbiAgICAgICAgY2cuc3Ryb2tlQ2lyY2xlKHN4LCBzeSwgMTcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2cubGluZVN0eWxlKDEuMiwgMHg2NDc0OGIsIDAuMzUpO1xuICAgICAgICBjZy5zdHJva2VDaXJjbGUoc3gsIHN5LCAxMyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVCb2FyZENsaWNrKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSB0aGlzLmVuZ2luZS5zdGF0ZTtcbiAgICBpZiAoc3Quc2NyZWVuICE9PSAncGxheWluZycgfHwgc3QucGhhc2VCdXN5KSByZXR1cm47XG5cbiAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgY29uc3Qgd3ggPSB3b3JsZFB0Lng7XG4gICAgY29uc3Qgd3kgPSB3b3JsZFB0Lnk7XG5cbiAgICAvLyAxLiBBY3RpdmUgcGljayBtb2RlOiBNaW5lIHBsYWNlbWVudCBjZWxsXG4gICAgaWYgKHRoaXMucGlja01vZGUudHlwZSA9PT0gJ21pbmVfY2VsbCcpIHtcbiAgICAgIGNvbnN0IGNvb3JkcyA9IGdldEVtcHR5QmFzZVpvbmVDb29yZHMoc3QpO1xuICAgICAgbGV0IGJlc3Q6IHsgbGFuZTogTGFuZUlkOyBwb3M6IG51bWJlcjsgZGlzdDogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAoY29uc3QgYyBvZiBjb29yZHMpIHtcbiAgICAgICAgY29uc3QgY3ggPSBjLmxhbmUgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1g7XG4gICAgICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRDZWxsWShjLnBvcyk7XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHd4IC0gY3gsIHd5IC0gY3kpO1xuICAgICAgICBpZiAoZCA8IDU0ICYmICghYmVzdCB8fCBkIDwgYmVzdC5kaXN0KSkge1xuICAgICAgICAgIGJlc3QgPSB7IGxhbmU6IGMubGFuZSwgcG9zOiBjLnBvcywgZGlzdDogZCB9O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoYmVzdCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9jbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnBpY2tNb2RlLm9uUGljayhiZXN0LmxhbmUsIGJlc3QucG9zKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBBY3RpdmUgcGljayBtb2RlOiBEZWZlbmRlciBTaG90IHRhcmdldCBidWdcbiAgICBpZiAodGhpcy5waWNrTW9kZS50eXBlID09PSAnc2hvb3RfYnVnJykge1xuICAgICAgY29uc3QgYnVncyA9IGdldFNob290YWJsZUJ1Z3Moc3QpO1xuICAgICAgbGV0IGJlc3RJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdERpc3QgPSA0ODtcbiAgICAgIGZvciAoY29uc3Qgc3cgb2YgYnVncykge1xuICAgICAgICBjb25zdCBzdiA9IHRoaXMuc3dhcm1Qb29sLmdldChzdy5pZCk7XG4gICAgICAgIGlmICghc3YpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkID0gTWF0aC5oeXBvdCh3eCAtIHN2LmNvbnRhaW5lci54LCB3eSAtIHN2LmNvbnRhaW5lci55KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICBiZXN0SWQgPSBzdy5pZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGJlc3RJZCAhPT0gbnVsbCkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9jbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnBpY2tNb2RlLm9uUGljayhiZXN0SWQpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDMuIE92ZXJzZWVyIE1vdmUgc3RlcDogY2xpY2tpbmcgYW4gdW5tb3ZlZCBidWcgbW92ZXMgaXQhXG4gICAgaWYgKHN0LmFjdGl2ZVJvbGUgPT09ICdvdmVyc2VlcicgJiYgc3Quc3ViUGhhc2UgPT09ICdvdmVyc2Vlcl9tb3ZlJykge1xuICAgICAgbGV0IGJlc3RJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdERpc3QgPSA0NjtcbiAgICAgIGZvciAoY29uc3Qgc3cgb2Ygc3Quc3dhcm1zKSB7XG4gICAgICAgIGlmIChzdy5tb3ZlZFRoaXNUdXJuKSBjb250aW51ZTtcbiAgICAgICAgY29uc3Qgc3YgPSB0aGlzLnN3YXJtUG9vbC5nZXQoc3cuaWQpO1xuICAgICAgICBpZiAoIXN2KSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3Qod3ggLSBzdi5jb250YWluZXIueCwgd3kgLSBzdi5jb250YWluZXIueSk7XG4gICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgICAgYmVzdElkID0gc3cuaWQ7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChiZXN0SWQgIT09IG51bGwpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfY2xpY2snLCAwLjQpO1xuICAgICAgICB0aGlzLmVuZ2luZS5kb092ZXJzZWVyTW92ZUJ1ZyhiZXN0SWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25FbmdpbmVTdGF0ZUNoYW5nZWQgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5wcmV2aWV3QWN0aW9uID0gJ25vbmUnO1xuICAgIHRoaXMuc3luY0Zyb21TdGF0ZSgpO1xuICB9O1xuXG4gIHB1YmxpYyBzdGFydERpY2VSb2xsVmlzdWFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5ib2FyZERpZUNvbnRhaW5lciB8fCAhdGhpcy5ib2FyZERpZUNvbnRhaW5lci5hY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLmJvYXJkRGllUm9sbGluZyA9IHRydWU7XG4gICAgdGhpcy5ib2FyZERpZVRvbmUgPSAnbmV1dHJhbCc7XG4gICAgdGhpcy5ib2FyZERpZVRpbWVyID0gMDtcbiAgICB0aGlzLmJvYXJkRGllVmlzaWJsZVRpbWVyID0gMS42O1xuICAgIHRoaXMuYm9hcmREaWVGYWNlID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDYpO1xuICAgIGNvbnN0IGNlbGxZID0gdGhpcy5nZXRDZWxsWSh0aGlzLmVuZ2luZS5zdGF0ZS5iYXNlUG9zKSAtIDIyO1xuICAgIHRoaXMuYm9hcmREaWVDb250YWluZXIuc2V0UG9zaXRpb24oLTE1OCwgY2VsbFkpLnNldFNjYWxlKDAuOTUpLnNldEFscGhhKDEpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5ib2FyZERpZVRhZy5zZXRUZXh0KCdcdTA0MTFcdTA0MjBcdTA0MUVcdTA0MjFcdTA0MUVcdTA0MUEgRDYuLi4nKS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMxZTI5M2JlZScpLnNldENvbG9yKCcjZmRlNjhhJyk7XG4gICAgdGhpcy5yZWRyYXdCb2FyZERpZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TGFuZGVkQm9hcmREaWUocm9sbDogbnVtYmVyLCBib251c1BhcnQ6IGJvb2xlYW4sIHRvdGFsUGFydHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5ib2FyZERpZUNvbnRhaW5lciB8fCAhdGhpcy5ib2FyZERpZUNvbnRhaW5lci5hY3RpdmUpIHJldHVybjtcbiAgICB0aGlzLmJvYXJkRGllUm9sbGluZyA9IGZhbHNlO1xuICAgIHRoaXMuYm9hcmREaWVGYWNlID0gcm9sbDtcbiAgICB0aGlzLmJvYXJkRGllVmlzaWJsZVRpbWVyID0gMS42O1xuICAgIHRoaXMuYm9hcmREaWVUb25lID0gYm9udXNQYXJ0ID8gJ2dvb2QnIDogJ25ldXRyYWwnO1xuXG4gICAgY29uc3QgY2VsbFkgPSB0aGlzLmdldENlbGxZKHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3MpIC0gMjI7XG4gICAgdGhpcy5ib2FyZERpZUNvbnRhaW5lci5zZXRQb3NpdGlvbigtMTU4LCBjZWxsWSkuc2V0Um90YXRpb24oMCkuc2V0QWxwaGEoMSkuc2V0VmlzaWJsZSh0cnVlKTtcblxuICAgIGlmIChib251c1BhcnQpIHtcbiAgICAgIHRoaXMuYm9hcmREaWVUYWdcbiAgICAgICAgLnNldFRleHQoYFske3JvbGx9XSArJHt0b3RhbFBhcnRzfSBcdTA0MTRcdTA0MTVcdTA0MjIuIChcdTA0MTFcdTA0MUVcdTA0MURcdTA0MjNcdTA0MjEhKWApXG4gICAgICAgIC5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMwNjVmNDZmMCcpXG4gICAgICAgIC5zZXRDb2xvcignI2JiZjdkMCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvYXJkRGllVGFnXG4gICAgICAgIC5zZXRUZXh0KGBbJHtyb2xsfV0gKyR7dG90YWxQYXJ0c30gXHUwNDE0XHUwNDE1XHUwNDIyLmApXG4gICAgICAgIC5zZXRCYWNrZ3JvdW5kQ29sb3IoJyMxZTI5M2JmMCcpXG4gICAgICAgIC5zZXRDb2xvcignI2UyZThmMCcpO1xuICAgIH1cblxuICAgIHRoaXMucmVkcmF3Qm9hcmREaWUoKTtcbiAgICB0aGlzLmJvYXJkRGllQ29udGFpbmVyLnNldFNjYWxlKDEuMjUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmJvYXJkRGllQ29udGFpbmVyLFxuICAgICAgc2NhbGU6IDEsXG4gICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0JvYXJkRGllKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmJvYXJkRGllR2Z4O1xuICAgIGlmICghZyB8fCAhZy5hY3RpdmUpIHJldHVybjtcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3Qgc2l6ZSA9IDQyO1xuICAgIGNvbnN0IGhhbGYgPSBzaXplIC8gMjtcbiAgICBjb25zdCBib3JkZXJDb2wgPSB0aGlzLmJvYXJkRGllVG9uZSA9PT0gJ2dvb2QnID8gMHgyMmM1NWUgOiB0aGlzLmJvYXJkRGllUm9sbGluZyA/IDB4ZmJiZjI0IDogMHg5NGEzYjg7XG4gICAgY29uc3QgZ2xvd0NvbCA9IHRoaXMuYm9hcmREaWVUb25lID09PSAnZ29vZCcgPyAweDRhZGU4MCA6IHRoaXMuYm9hcmREaWVSb2xsaW5nID8gMHhmNTllMGIgOiAweDY0NzQ4YjtcblxuICAgIGcuZmlsbFN0eWxlKGdsb3dDb2wsIDAuMzgpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC1oYWxmIC0gNSwgLWhhbGYgLSA1LCBzaXplICsgMTAsIHNpemUgKyAxMCwgMTApO1xuICAgIGcuZmlsbFN0eWxlKDB4ZjhmYWZjLCAxKTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCgtaGFsZiwgLWhhbGYsIHNpemUsIHNpemUsIDcpO1xuICAgIGcubGluZVN0eWxlKDMsIGJvcmRlckNvbCwgMSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCgtaGFsZiwgLWhhbGYsIHNpemUsIHNpemUsIDcpO1xuXG4gICAgY29uc3QgcGlwT2Zmc2V0czogUmVjb3JkPG51bWJlciwgW251bWJlciwgbnVtYmVyXVtdPiA9IHtcbiAgICAgIDE6IFtbMCwgMF1dLFxuICAgICAgMjogW1xuICAgICAgICBbLTEwLCAtMTBdLFxuICAgICAgICBbMTAsIDEwXSxcbiAgICAgIF0sXG4gICAgICAzOiBbXG4gICAgICAgIFstMTAsIC0xMF0sXG4gICAgICAgIFswLCAwXSxcbiAgICAgICAgWzEwLCAxMF0sXG4gICAgICBdLFxuICAgICAgNDogW1xuICAgICAgICBbLTEwLCAtMTBdLFxuICAgICAgICBbMTAsIC0xMF0sXG4gICAgICAgIFstMTAsIDEwXSxcbiAgICAgICAgWzEwLCAxMF0sXG4gICAgICBdLFxuICAgICAgNTogW1xuICAgICAgICBbLTEwLCAtMTBdLFxuICAgICAgICBbMTAsIC0xMF0sXG4gICAgICAgIFswLCAwXSxcbiAgICAgICAgWy0xMCwgMTBdLFxuICAgICAgICBbMTAsIDEwXSxcbiAgICAgIF0sXG4gICAgICA2OiBbXG4gICAgICAgIFstMTAsIC0xMV0sXG4gICAgICAgIFsxMCwgLTExXSxcbiAgICAgICAgWy0xMCwgMF0sXG4gICAgICAgIFsxMCwgMF0sXG4gICAgICAgIFstMTAsIDExXSxcbiAgICAgICAgWzEwLCAxMV0sXG4gICAgICBdLFxuICAgIH07XG4gICAgY29uc3QgcGlwQ29sb3IgPSB0aGlzLmJvYXJkRGllVG9uZSA9PT0gJ2dvb2QnID8gMHgxNTgwM2QgOiAweDBmMTcyYTtcbiAgICBnLmZpbGxTdHlsZShwaXBDb2xvciwgMSk7XG4gICAgZm9yIChjb25zdCBbcHgsIHB5XSBvZiBwaXBPZmZzZXRzW3RoaXMuYm9hcmREaWVGYWNlXSB8fCBwaXBPZmZzZXRzWzFdKSB7XG4gICAgICBnLmZpbGxDaXJjbGUocHgsIHB5LCAzLjgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZW5zdXJlRmVhdGhlcmVkQmlvbWVUZXh0dXJlKFxuICAgIHNyY0tleTogc3RyaW5nLFxuICAgIG91dEtleTogc3RyaW5nLFxuICAgIGZhZGVUb3BGcmFjOiBudW1iZXIsXG4gICAgZmFkZUJvdHRvbUZyYWM6IG51bWJlcixcbiAgICBmYWRlU2lkZUZyYWMgPSAwXG4gICk6IHN0cmluZyB7XG4gICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKG91dEtleSkpIHJldHVybiBvdXRLZXk7XG4gICAgY29uc3Qgc3JjVGV4ID0gdGhpcy50ZXh0dXJlcy5nZXQoc3JjS2V5KTtcbiAgICBjb25zdCBzcmNJbWcgPSBzcmNUZXg/LmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudCB8IEhUTUxDYW52YXNFbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgIGlmICghc3JjSW1nKSByZXR1cm4gc3JjS2V5O1xuXG4gICAgY29uc3QgdHcgPSAxMDI0O1xuICAgIGNvbnN0IHRoID0gNTEyO1xuICAgIGNvbnN0IGNhbnZhc1RleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKG91dEtleSwgdHcsIHRoKTtcbiAgICBpZiAoIWNhbnZhc1RleCkgcmV0dXJuIHNyY0tleTtcbiAgICBjb25zdCBjdHggPSBjYW52YXNUZXguZ2V0Q29udGV4dCgpO1xuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgdHcsIHRoKTtcbiAgICBjdHguZHJhd0ltYWdlKHNyY0ltZywgMCwgMCwgdHcsIHRoKTtcblxuICAgIGlmIChmYWRlVG9wRnJhYyA+IDAgfHwgZmFkZUJvdHRvbUZyYWMgPiAwKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4Lmdsb2JhbENvbXBvc2l0ZU9wZXJhdGlvbiA9ICdkZXN0aW5hdGlvbi1pbic7XG4gICAgICBjb25zdCBncmFkViA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCAwLCAwLCB0aCk7XG4gICAgICBpZiAoZmFkZVRvcEZyYWMgPiAwKSB7XG4gICAgICAgIGdyYWRWLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjU1LDI1NSwwKScpO1xuICAgICAgICBncmFkVi5hZGRDb2xvclN0b3AoTWF0aC5taW4oMC40NiwgZmFkZVRvcEZyYWMpLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ3JhZFYuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwyNTUsMjU1LDEpJyk7XG4gICAgICB9XG4gICAgICBpZiAoZmFkZUJvdHRvbUZyYWMgPiAwKSB7XG4gICAgICAgIGdyYWRWLmFkZENvbG9yU3RvcChNYXRoLm1heCgwLjU0LCAxIC0gZmFkZUJvdHRvbUZyYWMpLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgICBncmFkVi5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjU1LDI1NSwyNTUsMCknKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdyYWRWLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgfVxuICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWRWO1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHR3LCB0aCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIGlmIChmYWRlU2lkZUZyYWMgPiAwKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4Lmdsb2JhbENvbXBvc2l0ZU9wZXJhdGlvbiA9ICdkZXN0aW5hdGlvbi1pbic7XG4gICAgICBjb25zdCBncmFkSCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCAwLCB0dywgMCk7XG4gICAgICBncmFkSC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMCknKTtcbiAgICAgIGdyYWRILmFkZENvbG9yU3RvcChNYXRoLm1pbigwLjQ0LCBmYWRlU2lkZUZyYWMpLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgZ3JhZEguYWRkQ29sb3JTdG9wKE1hdGgubWF4KDAuNTYsIDEgLSBmYWRlU2lkZUZyYWMpLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgZ3JhZEguYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwyNTUsMjU1LDApJyk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZEg7XG4gICAgICBjdHguZmlsbFJlY3QoMCwgMCwgdHcsIHRoKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgY2FudmFzVGV4LnJlZnJlc2goKTtcbiAgICByZXR1cm4gb3V0S2V5O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdvcmxkRW52aXJvbm1lbnQoKTogdm9pZCB7XG4gICAgY29uc3QgV09STERfQkdfVyA9IDgwMDA7XG5cbiAgICAvLyBFbnN1cmUgcG93ZXItb2YtdHdvIGZlYXRoZXJlZCBiaW9tZSB0ZXh0dXJlcyBmb3Igc2VhbWxlc3MgdmVydGljYWwgdHJhbnNpdGlvbnNcbiAgICBjb25zdCBjaGVtS2V5ID0gdGhpcy5lbnN1cmVGZWF0aGVyZWRCaW9tZVRleHR1cmUoJ2JnX3NlY3Rvcl9jaGVtJywgJ2JnX3NlY3Rvcl9jaGVtX2ZlYXRoZXInLCAwLjIsIDAuMiwgMCk7XG4gICAgY29uc3QgcXVhcnJ5S2V5ID0gdGhpcy5lbnN1cmVGZWF0aGVyZWRCaW9tZVRleHR1cmUoJ2JnX3NlY3Rvcl9xdWFycnknLCAnYmdfc2VjdG9yX3F1YXJyeV9mZWF0aGVyJywgMC4yNCwgMC4yNCwgMCk7XG4gICAgY29uc3Qgc2lsb0tleSA9IHRoaXMuZW5zdXJlRmVhdGhlcmVkQmlvbWVUZXh0dXJlKCdiZ19zZWN0b3Jfc2lsbycsICdiZ19zZWN0b3Jfc2lsb19mZWF0aGVyJywgMC4yMiwgMC4yMiwgMC4xOCk7XG5cbiAgICAvLyAxLiBGdWxsLWxlbmd0aCB3b3JsZC1zcGFjZSBldm9sdmluZyBiaW9tZSBzdGFjayAoc2Nyb2xsRmFjdG9yID0gMSwgbW92ZXMgJiB6b29tcyB3aXRoIGJvYXJkKVxuICAgIC8vIFVwcGVyIGJhc2U6IEhpZ2gtdGVjaCAvIG51Y2xlYXIgZm91bmRyeSBwbGF0aW5nICh5ID0gLTE4MDAgLi4gMTYwMClcbiAgICB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoMCwgLTEwMCwgV09STERfQkdfVywgMzQwMCwgJ2JnX3NlY3Rvcl9mb3VuZHJ5JylcbiAgICAgIC5zZXRUaWxlU2NhbGUoMC42NSwgMC42NSlcbiAgICAgIC5zZXRUaW50KDB4YzBjOGQyKVxuICAgICAgLnNldERlcHRoKDAuMCk7XG5cbiAgICAvLyBMb3dlciBiYXNlOiBEYXJrIGluZHVzdHJpYWwgcmVhY3RvciBmb3VuZGF0aW9uICh5ID0gMTgwMCAuLiA0MjAwLCBleHRlbmRzIHdlbGwgYmVsb3cgY2VsbCAwKVxuICAgIHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAzMDAwLCBXT1JMRF9CR19XLCAyNDAwLCAnYmdfc2VjdG9yX3JlYWN0b3InKVxuICAgICAgLnNldFRpbGVTY2FsZSgwLjY1LCAwLjY1KVxuICAgICAgLnNldFRpbnQoMHhiYWMyY2MpXG4gICAgICAuc2V0RGVwdGgoMC4wNSk7XG5cbiAgICAvLyBTZWN0b3JzIDMtNCAoY2VsbHMgNS0xMik6IEdyaW15IGNoZW1pY2FsIHBpcGVzICYgZ3JhdGVzIHRyZW5jaCAoeSA9IDg0MCAuLiAyMDIwKVxuICAgIHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAxNDMwLCBXT1JMRF9CR19XLCAxMTgwLCBjaGVtS2V5KVxuICAgICAgLnNldFRpbGVTY2FsZSgwLjcyLCAxMTgwIC8gNTEyKVxuICAgICAgLnNldFRpbnQoMHhjNGNhYmYpXG4gICAgICAuc2V0RGVwdGgoMC4yKTtcblxuICAgIC8vIFNlY3RvcnMgMS0yIChjZWxscyAxLTQpOiBEdXN0eSBlYXJ0aHkgaW5kdXN0cmlhbCBxdWFycnkgY2FueW9uICh5ID0gMTcyMCAuLiAyNDYwKVxuICAgIHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAyMDkwLCBXT1JMRF9CR19XLCA3NDAsIHF1YXJyeUtleSlcbiAgICAgIC5zZXRUaWxlU2NhbGUoMC43MiwgNzQwIC8gNTEyKVxuICAgICAgLnNldFRpbnQoMHhkMmMzYjIpXG4gICAgICAuc2V0RGVwdGgoMC4zKTtcblxuICAgIC8vIENlbGwgMjAgUm9ja2V0IFNpbG86IFJlaW5mb3JjZWQgbGF1bmNocGFkIC8gYmxhc3QtZGVmbGVjdG9yIGNvbXBsZXggZnJhbWluZyB0aGUgU2lsb1xuICAgIHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgdGhpcy5nZXRDZWxsWSgyMCksIHNpbG9LZXkpXG4gICAgICAuc2V0RGlzcGxheVNpemUoMTU4MCwgNzkwKVxuICAgICAgLnNldFRpbnQoMHhkNmQxYzYpXG4gICAgICAuc2V0RGVwdGgoMC40NSk7XG5cbiAgICAvLyAyLiBTdWJ0bGUgd29ybGQtc3BhY2Ugc2VjdG9yIHRyYW5zaXRpb24gc2VhbXMgJiBob3Jpem9udGFsIGRyYWluYWdlIHRyZW5jaGVzXG4gICAgY29uc3QgdGVycmFpbkRldGFpbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMS4yKTtcbiAgICBjb25zdCBzZWN0b3JTZWFtcyA9IFtcbiAgICAgIHsgeTogMjIwLCBjb2w6IDB4MzhiZGY4IH0sICAgLy8gU2lsbyBwZXJpbWV0ZXIgYnVsa2hlYWRcbiAgICAgIHsgeTogOTkwLCBjb2w6IDB4ODRjYzE2IH0sICAgLy8gRm91bmRyeSA8LT4gQ2hlbWljYWwgdHJlbmNoIGJ1bGtoZWFkXG4gICAgICB7IHk6IDE4NzAsIGNvbDogMHhkOTc3MDYgfSwgIC8vIENoZW1pY2FsIHRyZW5jaCA8LT4gUXVhcnJ5IGNhbnlvbiBiZXJtXG4gICAgICB7IHk6IDIzMTAsIGNvbDogMHhmNTllMGIgfSwgIC8vIFF1YXJyeSBjYW55b24gPC0+IFJlYWN0b3IgZm91bmRhdGlvbiBkb2NrXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHNlYW0gb2Ygc2VjdG9yU2VhbXMpIHtcbiAgICAgIHRlcnJhaW5EZXRhaWxHZnguZmlsbFN0eWxlKDB4MDkwYzEwLCAwLjQyKTtcbiAgICAgIHRlcnJhaW5EZXRhaWxHZnguZmlsbFJlY3QoLTE2MDAsIHNlYW0ueSAtIDcsIDMyMDAsIDE0KTtcbiAgICAgIHRlcnJhaW5EZXRhaWxHZngubGluZVN0eWxlKDIsIDB4MzM0MTU1LCAwLjU1KTtcbiAgICAgIHRlcnJhaW5EZXRhaWxHZngubGluZUJldHdlZW4oLTE2MDAsIHNlYW0ueSAtIDYsIDE2MDAsIHNlYW0ueSAtIDYpO1xuICAgICAgdGVycmFpbkRldGFpbEdmeC5saW5lQmV0d2VlbigtMTYwMCwgc2VhbS55ICsgNiwgMTYwMCwgc2VhbS55ICsgNik7XG4gICAgICAvLyBCb2x0ZWQgZXhwYW5zaW9uIGpvaW50cyBhbG9uZyB0aGUgYnVsa2hlYWQgc2VhbVxuICAgICAgZm9yIChsZXQgc3ggPSAtMTIwMDsgc3ggPD0gMTIwMDsgc3ggKz0gMTIwKSB7XG4gICAgICAgIGlmIChNYXRoLmFicyhzeCkgPCAxOTUpIGNvbnRpbnVlO1xuICAgICAgICB0ZXJyYWluRGV0YWlsR2Z4LmZpbGxTdHlsZSgweDFlMjkzYiwgMC43Mik7XG4gICAgICAgIHRlcnJhaW5EZXRhaWxHZnguZmlsbFJlY3Qoc3ggLSAxOCwgc2VhbS55IC0gNSwgMzYsIDEwKTtcbiAgICAgICAgdGVycmFpbkRldGFpbEdmeC5maWxsU3R5bGUoc2VhbS5jb2wsIDAuMjYpO1xuICAgICAgICB0ZXJyYWluRGV0YWlsR2Z4LmZpbGxSZWN0KHN4IC0gMTIsIHNlYW0ueSAtIDEuNSwgMjQsIDMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFdvcmxkLXNwYWNlIGFtYmllbnQgZHJpZnRpbmcgc21vZyAmIGNhbnlvbiBtaXN0IChtb3ZlcyB3aXRoIGNhbWVyYSlcbiAgICB0aGlzLnNtb2dHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEuNik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0NjsgaSsrKSB7XG4gICAgICBjb25zdCBzeSA9IC0yMjAgKyBNYXRoLnJhbmRvbSgpICogKEJPQVJEX1RPVEFMX0ggKyA1NDApO1xuICAgICAgY29uc3QgY29sID1cbiAgICAgICAgc3kgPCAzMjBcbiAgICAgICAgICA/IDB4OTRhM2I4IC8vIExhdW5jaHBhZCBleGhhdXN0IGhhemVcbiAgICAgICAgICA6IHN5IDwgMTAwMFxuICAgICAgICAgID8gMHgzOGJkZjggLy8gRm91bmRyeSBjb29sIHZhcG9yXG4gICAgICAgICAgOiBzeSA8IDE4ODBcbiAgICAgICAgICA/IDB4ODRjYzE2IC8vIENoZW1pY2FsIHNlY3RvciBzbW9nXG4gICAgICAgICAgOiBzeSA8IDIzMjBcbiAgICAgICAgICA/IDB4ZDk3NzA2IC8vIFF1YXJyeSBvY2hyZSBkdXN0XG4gICAgICAgICAgOiAweDY1YTMwZDsgLy8gUmVhY3RvciBwaXQgZnVtZXNcbiAgICAgIHRoaXMuc21vZ01vdGVzLnB1c2goe1xuICAgICAgICB4OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyMjAwLFxuICAgICAgICB5OiBzeSxcbiAgICAgICAgcjogMjggKyBNYXRoLnJhbmRvbSgpICogNjgsXG4gICAgICAgIHZ4OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNixcbiAgICAgICAgdnk6IC01IC0gTWF0aC5yYW5kb20oKSAqIDExLFxuICAgICAgICBhbHBoYTogMC4wMjggKyBNYXRoLnJhbmRvbSgpICogMC4wNDIsXG4gICAgICAgIGNvbG9yOiBjb2wsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA0LiBGbGFua2luZyB3b3JsZC1zcGFjZSBxdWFycnkgc3RydWN0dXJlcywgbWFjaGluZXJ5ICYgY2xpZmZzIHdpdGggZ3JvdW5kZWQgc2hhZG93c1xuICAgIGNvbnN0IHByb3BTaGFkb3dHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEuOSk7XG4gICAgY29uc3QgcGxhY2VQcm9wID0gKFxuICAgICAgeDogbnVtYmVyLFxuICAgICAgeTogbnVtYmVyLFxuICAgICAga2V5OiBzdHJpbmcsXG4gICAgICBzY2FsZTogbnVtYmVyLFxuICAgICAgZGVwdGg6IG51bWJlcixcbiAgICAgIGFscGhhID0gMC45MixcbiAgICAgIGZsaXBYID0gZmFsc2VcbiAgICApID0+IHtcbiAgICAgIGNvbnN0IHJTaGFkb3cgPSAxNDAgKiBzY2FsZTtcbiAgICAgIHByb3BTaGFkb3dHZnguZmlsbFN0eWxlKDB4MDQwNzBiLCAwLjUyKTtcbiAgICAgIHByb3BTaGFkb3dHZnguZmlsbEVsbGlwc2UoeCArIDgsIHkgKyAxMCwgclNoYWRvdyAqIDIuMSwgclNoYWRvdyAqIDEuNTUpO1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwga2V5KS5zZXRTY2FsZShzY2FsZSkuc2V0RGVwdGgoZGVwdGgpLnNldEFscGhhKGFscGhhKTtcbiAgICAgIGlmIChmbGlwWCkgaW1nLnNldEZsaXBYKHRydWUpO1xuICAgIH07XG5cbiAgICAvLyBOZWFyLWZsYW5rIGluZHVzdHJpYWwgaW5zdGFsbGF0aW9ucyBpbnRlZ3JhdGVkIGFsb25nIHRoZSB0cmFja1xuICAgIHBsYWNlUHJvcCgtMzA1LCB0aGlzLmdldENlbGxZKDApICsgMTIsICdiYXNlX3JpZycsIDAuMzksIDIuMiwgMC45NCwgdHJ1ZSk7XG4gICAgcGxhY2VQcm9wKDMwOCwgdGhpcy5nZXRDZWxsWSgxKSArIDEwLCAnbW9kdWxlX3N0ZWFtJywgMC4zNiwgMi4yLCAwLjksIHRydWUpO1xuICAgIHBsYWNlUHJvcCgtMjkyLCB0aGlzLmdldENlbGxZKDQpLCAnbW9kdWxlX3N0ZWFtJywgMC40MSwgMi4yLCAwLjk0LCBmYWxzZSk7XG4gICAgcGxhY2VQcm9wKDI5NiwgdGhpcy5nZXRDZWxsWSg3KSwgJ21vZHVsZV9jaGVtJywgMC40MSwgMi4yLCAwLjk0LCBmYWxzZSk7XG4gICAgcGxhY2VQcm9wKDI5MiwgdGhpcy5nZXRDZWxsWSgxMiksICdwb3dlcl90b3dlcicsIDAuNTIsIDIuNSwgMC45NSwgZmFsc2UpO1xuICAgIHBsYWNlUHJvcCgtMzA4LCB0aGlzLmdldENlbGxZKDE0KSArIDgsICdtb2R1bGVfY2hlbScsIDAuMzgsIDIuMiwgMC45LCBmYWxzZSk7XG5cbiAgICAvLyBNaWQvb3V0ZXIgY2FueW9uIHByb3BzIHNvIHdpZGUgJiBvdmVydmlldyBmcmFtaW5nIGZlZWxzIHJpY2hseSBidWlsdC1vdXRcbiAgICBwbGFjZVByb3AoLTM5MiwgdGhpcy5nZXRDZWxsWSg5KSAtIDEwLCAnbW9kdWxlX2NoZW0nLCAwLjM1LCAyLjEsIDAuODYsIHRydWUpO1xuICAgIHBsYWNlUHJvcCgtMzIyLCB0aGlzLmdldENlbGxZKDE4KSArIDEyLCAncG93ZXJfdG93ZXInLCAwLjQ0LCAyLjQsIDAuOTIsIHRydWUpO1xuICAgIHBsYWNlUHJvcCgzMzYsIHRoaXMuZ2V0Q2VsbFkoMTcpIC0gOCwgJ21vZHVsZV9zdGVhbScsIDAuMzgsIDIuMiwgMC45LCB0cnVlKTtcbiAgICBwbGFjZVByb3AoNDcwLCB0aGlzLmdldENlbGxZKDE0KSArIDIwLCAnYmFzZV9yaWcnLCAwLjM1LCAyLjEsIDAuODQsIGZhbHNlKTtcbiAgICBwbGFjZVByb3AoLTM0MCwgdGhpcy5nZXRDZWxsWSgyMCkgKyAxMCwgJ2Jhc2VfcmlnJywgMC4zNCwgMi4yLCAwLjksIHRydWUpO1xuICAgIHBsYWNlUHJvcCgzNDAsIHRoaXMuZ2V0Q2VsbFkoMjApICsgMTAsICdiYXNlX3JpZycsIDAuMzQsIDIuMiwgMC45LCBmYWxzZSk7XG5cbiAgICAvLyA1LiBUcmFjayBFbWJhbmttZW50LCBSZXRhaW5pbmcgV2FsbHMsIENhdXRpb24gU3RyaXBlcywgSW5kdXN0cmlhbCBQaXBlcyAmIFBvd2VyIENhYmxlc1xuICAgIGNvbnN0IGVudkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMy4yKTtcbiAgICBjb25zdCB0cmFja1RvcCA9IC0yNjtcbiAgICBjb25zdCB0cmFja0JvdCA9IEJPQVJEX1RPVEFMX0ggKyAzODtcbiAgICBjb25zdCB0cmFja0ggPSB0cmFja0JvdCAtIHRyYWNrVG9wO1xuXG4gICAgLy8gR3JvdW5kZWQgZHJvcCBzaGFkb3cgdW5kZXIgdGhlIGVudGlyZSB0cmFjayBzdHJ1Y3R1cmVcbiAgICBlbnZHZnguZmlsbFN0eWxlKDB4MDIwNjBjLCAwLjYyKTtcbiAgICBlbnZHZnguZmlsbFJvdW5kZWRSZWN0KC0yMDQsIHRyYWNrVG9wIC0gNiwgNDA4LCB0cmFja0ggKyAxNiwgMTIpO1xuXG4gICAgLy8gUmVpbmZvcmNlZCBzdGVlbCAmIGNvbmNyZXRlIHRyYWNrIGZvdW5kYXRpb24gc2hvdWxkZXJzXG4gICAgZW52R2Z4LmZpbGxTdHlsZSgweDFiMjIyYywgMC45Nik7XG4gICAgZW52R2Z4LmZpbGxSb3VuZGVkUmVjdCgtMTkwLCB0cmFja1RvcCwgMzgwLCB0cmFja0gsIDgpO1xuICAgIGVudkdmeC5saW5lU3R5bGUoMi41LCAweDMzNDE1NSwgMC45KTtcbiAgICBlbnZHZnguc3Ryb2tlUm91bmRlZFJlY3QoLTE5MCwgdHJhY2tUb3AsIDM4MCwgdHJhY2tILCA4KTtcblxuICAgIC8vIFNpZGUgc3RydWN0dXJhbCBidXR0cmVzcyByaWJzIGV2ZXJ5IGNlbGxcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8PSAyMDsgYysrKSB7XG4gICAgICBjb25zdCBjeSA9IHRoaXMuZ2V0Q2VsbFkoYyk7XG4gICAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy0xLCAxXSkge1xuICAgICAgICBjb25zdCBieCA9IHNpZGUgPCAwID8gLTE5OCA6IDE3ODtcbiAgICAgICAgZW52R2Z4LmZpbGxTdHlsZSgweDI4MzI0MCwgMC45NSk7XG4gICAgICAgIGVudkdmeC5maWxsUmVjdChieCwgY3kgLSAxMiwgMjAsIDI0KTtcbiAgICAgICAgZW52R2Z4LmxpbmVTdHlsZSgxLjIsIDB4NDc1NTY5LCAwLjcpO1xuICAgICAgICBlbnZHZnguc3Ryb2tlUmVjdChieCwgY3kgLSAxMiwgMjAsIDI0KTtcbiAgICAgICAgLy8gUml2ZXQgYm9sdCBkb3RzXG4gICAgICAgIGVudkdmeC5maWxsU3R5bGUoMHg2NDc0OGIsIDAuOCk7XG4gICAgICAgIGVudkdmeC5maWxsQ2lyY2xlKGJ4ICsgNSwgY3kgLSA3LCAxLjgpO1xuICAgICAgICBlbnZHZnguZmlsbENpcmNsZShieCArIDE1LCBjeSArIDcsIDEuOCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSGVscGVyIHRvIGRyYXcgZGlhZ29uYWwgeWVsbG93LWJsYWNrIGNhdXRpb24gc3RyaXBlIGN1cmJzXG4gICAgY29uc3QgZHJhd0hhemFyZFN0cmlwID0gKHg6IG51bWJlciwgeTogbnVtYmVyLCB3OiBudW1iZXIsIGg6IG51bWJlcikgPT4ge1xuICAgICAgZW52R2Z4LmZpbGxTdHlsZSgweDBmMTcyYSwgMC45NCk7XG4gICAgICBlbnZHZnguZmlsbFJlY3QoeCwgeSwgdywgaCk7XG4gICAgICBlbnZHZnguZmlsbFN0eWxlKDB4ZDk3NzA2LCAwLjg1KTtcbiAgICAgIGNvbnN0IHN0ZXAgPSAxMjtcbiAgICAgIGZvciAobGV0IHN5ID0geSAtIHc7IHN5IDwgeSArIGg7IHN5ICs9IHN0ZXApIHtcbiAgICAgICAgY29uc3QgeTEgPSBNYXRoLm1heCh5LCBzeSk7XG4gICAgICAgIGNvbnN0IHkyID0gTWF0aC5taW4oeSArIGgsIHN5ICsgNik7XG4gICAgICAgIGlmICh5MiA+IHkxKSB7XG4gICAgICAgICAgZW52R2Z4LmZpbGxSZWN0KHggKyAxLCB5MSwgdyAtIDIsIHkyIC0geTEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlbnZHZngubGluZVN0eWxlKDEsIDB4NDc1NTY5LCAwLjgpO1xuICAgICAgZW52R2Z4LnN0cm9rZVJlY3QoeCwgeSwgdywgaCk7XG4gICAgfTtcblxuICAgIC8vIENhdXRpb24gYXByb25zIGF0IFJlYWN0b3IgRG9jayAoY2VsbCAwKSwgQ2hhc20gYWJ1dG1lbnRzICg3LCAxMiwgMTcpLCBhbmQgU2lsbyAoY2VsbCAyMClcbiAgICBkcmF3SGF6YXJkU3RyaXAoLTE4OCwgdGhpcy5nZXRDZWxsWSgwKSAtIDQ0LCAxMiwgOTYpO1xuICAgIGRyYXdIYXphcmRTdHJpcCgxNzYsIHRoaXMuZ2V0Q2VsbFkoMCkgLSA0NCwgMTIsIDk2KTtcbiAgICBmb3IgKGNvbnN0IGNoQ2VsbCBvZiBbNywgMTIsIDE3XSkge1xuICAgICAgY29uc3QgY3kgPSB0aGlzLmdldENlbGxZKGNoQ2VsbCk7XG4gICAgICBkcmF3SGF6YXJkU3RyaXAoLTE4OCwgY3kgLSA0MiwgMTIsIDg0KTtcbiAgICAgIGRyYXdIYXphcmRTdHJpcCgxNzYsIGN5IC0gNDIsIDEyLCA4NCk7XG4gICAgfVxuICAgIGRyYXdIYXphcmRTdHJpcCgtMTg4LCAxMiwgMTQsIFNJTE9fSF9SQVcgKiBCT0FSRF9TQ0FMRSAtIDI0KTtcbiAgICBkcmF3SGF6YXJkU3RyaXAoMTc0LCAxMiwgMTQsIFNJTE9fSF9SQVcgKiBCT0FSRF9TQ0FMRSAtIDI0KTtcblxuICAgIC8vIFBhcmFsbGVsIGluZHVzdHJpYWwgY29vbGFudCBwaXBlcyAmIGluc3VsYXRlZCBwb3dlciBjYWJsZSBjb25kdWl0cyBmbGFua2luZyB0aGUgdHJhY2tcbiAgICBjb25zdCBwaXBlUnVucyA9IFtcbiAgICAgIHsgeDogLTIwNiwgdzogNywgY29sOiAweDQ3NTU2OSwgaGk6IDB4OTRhM2I4IH0sIC8vIExlZnQgbWFpbiBzdGVhbSBwaXBlXG4gICAgICB7IHg6IC0yMTcsIHc6IDQsIGNvbDogMHg3ODM1MGYsIGhpOiAweGQ5NzcwNiB9LCAvLyBMZWZ0IGNvcHBlciBwb3dlciBjYWJsZVxuICAgICAgeyB4OiAyMDIsIHc6IDYsIGNvbDogMHgzMzQxNTUsIGhpOiAweDY0NzQ4YiB9LCAgLy8gUmlnaHQgbWFpbiBjb29sYW50IHBpcGVcbiAgICAgIHsgeDogMjExLCB3OiAzLjUsIGNvbDogMHgxZTNhNWYsIGhpOiAweDM4YmRmOCB9LCAvLyBSaWdodCBoaWdoLXZvbHRhZ2UgY29uZHVpdFxuICAgIF07XG4gICAgZm9yIChjb25zdCBwciBvZiBwaXBlUnVucykge1xuICAgICAgZW52R2Z4LmZpbGxTdHlsZSgweDA1MDgwZCwgMC41NSk7XG4gICAgICBlbnZHZnguZmlsbFJlY3QocHIueCAtIHByLncgKiAwLjUgKyAyLCB0cmFja1RvcCArIDE0LCBwci53LCB0cmFja0ggLSAyOCk7XG4gICAgICBlbnZHZnguZmlsbFN0eWxlKHByLmNvbCwgMC45NCk7XG4gICAgICBlbnZHZnguZmlsbFJlY3QocHIueCAtIHByLncgKiAwLjUsIHRyYWNrVG9wICsgMTIsIHByLncsIHRyYWNrSCAtIDI0KTtcbiAgICAgIGVudkdmeC5maWxsU3R5bGUocHIuaGksIDAuMzIpO1xuICAgICAgZW52R2Z4LmZpbGxSZWN0KHByLnggLSBwci53ICogMC41ICsgMSwgdHJhY2tUb3AgKyAxMiwgTWF0aC5tYXgoMS41LCBwci53ICogMC4zNSksIHRyYWNrSCAtIDI0KTtcbiAgICB9XG5cbiAgICAvLyBQaXBlIGZsYW5nZSBjbGFtcHMgJiBqdW5jdGlvbiBib3hlcyBhbG9uZyB0aGUgcGlwZXNcbiAgICBmb3IgKGxldCBweSA9IDgwOyBweSA8PSBCT0FSRF9UT1RBTF9IIC0gNDA7IHB5ICs9IDE2NSkge1xuICAgICAgZm9yIChjb25zdCBweCBvZiBbLTIwNiwgMjAyXSkge1xuICAgICAgICBlbnZHZnguZmlsbFN0eWxlKDB4MWUyOTNiLCAwLjk2KTtcbiAgICAgICAgZW52R2Z4LmZpbGxSb3VuZGVkUmVjdChweCAtIDcsIHB5IC0gNCwgMTQsIDgsIDIpO1xuICAgICAgICBlbnZHZngubGluZVN0eWxlKDEsIDB4NjQ3NDhiLCAwLjc1KTtcbiAgICAgICAgZW52R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KHB4IC0gNywgcHkgLSA0LCAxNCwgOCwgMik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQnJhbmNoaW5nIGZlZWRlciBwaXBlcyAvIGNhYmxlcyBjb25uZWN0aW5nIHRoZSB0cmFjayBlbWJhbmttZW50IHRvIGZsYW5raW5nIG1hY2hpbmVyeVxuICAgIGNvbnN0IGZlZWRlcnM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICAgIFstMjE3LCB0aGlzLmdldENlbGxZKDApICsgMTIsIC0yOTUsIHRoaXMuZ2V0Q2VsbFkoMCkgKyAxMiwgMHhkOTc3MDZdLFxuICAgICAgWy0yMDYsIHRoaXMuZ2V0Q2VsbFkoNCksIC0yODAsIHRoaXMuZ2V0Q2VsbFkoNCksIDB4NjQ3NDhiXSxcbiAgICAgIFsyMDIsIHRoaXMuZ2V0Q2VsbFkoNyksIDI4MiwgdGhpcy5nZXRDZWxsWSg3KSwgMHg4NGNjMTZdLFxuICAgICAgWzIxMSwgdGhpcy5nZXRDZWxsWSgxMiksIDI4MCwgdGhpcy5nZXRDZWxsWSgxMiksIDB4MzhiZGY4XSxcbiAgICAgIFstMjE3LCB0aGlzLmdldENlbGxZKDE4KSArIDEyLCAtMzEwLCB0aGlzLmdldENlbGxZKDE4KSArIDEyLCAweDM4YmRmOF0sXG4gICAgICBbMjAyLCB0aGlzLmdldENlbGxZKDE3KSAtIDgsIDMyMCwgdGhpcy5nZXRDZWxsWSgxNykgLSA4LCAweDk0YTNiOF0sXG4gICAgICBbLTIwNiwgdGhpcy5nZXRDZWxsWSgyMCkgKyAxMCwgLTMyNSwgdGhpcy5nZXRDZWxsWSgyMCkgKyAxMCwgMHhmNTllMGJdLFxuICAgICAgWzIwMiwgdGhpcy5nZXRDZWxsWSgyMCkgKyAxMCwgMzI1LCB0aGlzLmdldENlbGxZKDIwKSArIDEwLCAweGY1OWUwYl0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFt4MSwgeTEsIHgyLCB5MiwgYWNjZW50XSBvZiBmZWVkZXJzKSB7XG4gICAgICBlbnZHZngubGluZVN0eWxlKDcsIDB4MDkwZDE0LCAwLjY1KTtcbiAgICAgIGVudkdmeC5saW5lQmV0d2Vlbih4MSwgeTEgKyAyLCB4MiwgeTIgKyAyKTtcbiAgICAgIGVudkdmeC5saW5lU3R5bGUoNC41LCAweDMzNDE1NSwgMC45NSk7XG4gICAgICBlbnZHZngubGluZUJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgICAgZW52R2Z4LmxpbmVTdHlsZSgxLjQsIGFjY2VudCwgMC41NSk7XG4gICAgICBlbnZHZngubGluZUJldHdlZW4oeDEsIHkxIC0gMSwgeDIsIHkyIC0gMSk7XG4gICAgfVxuXG4gICAgLy8gNi4gVHJhY2tzaWRlIGluZHVzdHJpYWwgc3RhbmNoaW9uIGxhbXBzIChtb3VudGVkIGFsb25nIGJvdGggc2lkZXMsIGFuaW1hdGVkIGluIHNpbVVwZGF0ZSlcbiAgICB0aGlzLndvcmxkTGFtcEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMy42KTtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8PSAyMDsgYyArPSAyKSB7XG4gICAgICBjb25zdCBjeSA9IHRoaXMuZ2V0Q2VsbFkoYyk7XG4gICAgICBjb25zdCBsYW1wQ29sID1cbiAgICAgICAgYyA9PT0gMjBcbiAgICAgICAgICA/IDB4ZjU5ZTBiIC8vIFNpbG8gbGF1bmNocGFkIGdvbGQgZmxvb2RsaWdodHNcbiAgICAgICAgICA6IGMgPj0gMTNcbiAgICAgICAgICA/IDB4MzhiZGY4IC8vIEZvdW5kcnkgY3lhbiBsYW1wc1xuICAgICAgICAgIDogYyA+PSA1XG4gICAgICAgICAgPyAweDg0Y2MxNiAvLyBDaGVtaWNhbCBzZWN0b3Igb2xpdmUtbGltZSBiZWFjb25zXG4gICAgICAgICAgOiBjID49IDFcbiAgICAgICAgICA/IDB4Zjk3MzE2IC8vIFF1YXJyeSBzb2RpdW0tb3JhbmdlIHdvcmsgbGFtcHNcbiAgICAgICAgICA6IDB4ZmJiZjI0OyAvLyBSZWFjdG9yIGFtYmVyIHdvcmsgbGlnaHRzXG4gICAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy0xLCAxXSkge1xuICAgICAgICBjb25zdCBseCA9IHNpZGUgPCAwID8gLTE5NCA6IDE5NDtcbiAgICAgICAgZW52R2Z4LmZpbGxTdHlsZSgweDBmMTcyYSwgMC45NSk7XG4gICAgICAgIGVudkdmeC5maWxsQ2lyY2xlKGx4LCBjeSwgNi41KTtcbiAgICAgICAgZW52R2Z4LmxpbmVTdHlsZSgxLjQsIDB4NjQ3NDhiLCAwLjg1KTtcbiAgICAgICAgZW52R2Z4LnN0cm9rZUNpcmNsZShseCwgY3ksIDYuNSk7XG4gICAgICAgIHRoaXMud29ybGRMYW1wcy5wdXNoKHtcbiAgICAgICAgICB4OiBseCxcbiAgICAgICAgICB5OiBjeSxcbiAgICAgICAgICBjb2xvcjogbGFtcENvbCxcbiAgICAgICAgICBwaGFzZTogYyAqIDAuNyArIChzaWRlID4gMCA/IDEuNSA6IDApLFxuICAgICAgICAgIHJhZGl1czogYyA9PT0gMjAgPyAzMCA6IDIyLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXb3JsZExhbXBzKHRpbWVTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy53b3JsZExhbXBHZngpIHJldHVybjtcbiAgICBjb25zdCBnID0gdGhpcy53b3JsZExhbXBHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgbGFtcCBvZiB0aGlzLndvcmxkTGFtcHMpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC41NSArIDAuNDUgKiBNYXRoLnNpbih0aW1lU2VjICogMi4yICsgbGFtcC5waGFzZSk7XG4gICAgICBnLmZpbGxTdHlsZShsYW1wLmNvbG9yLCAwLjA4ICsgMC4wNyAqIHB1bHNlKTtcbiAgICAgIGcuZmlsbENpcmNsZShsYW1wLngsIGxhbXAueSwgbGFtcC5yYWRpdXMgKyBwdWxzZSAqIDQpO1xuICAgICAgZy5maWxsU3R5bGUobGFtcC5jb2xvciwgMC4yMiArIDAuMTYgKiBwdWxzZSk7XG4gICAgICBnLmZpbGxDaXJjbGUobGFtcC54LCBsYW1wLnksIGxhbXAucmFkaXVzICogMC40NSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZlZjljMywgMC42NSArIDAuMyAqIHB1bHNlKTtcbiAgICAgIGcuZmlsbENpcmNsZShsYW1wLngsIGxhbXAueSwgMi44KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2VsbFkoY2VsbDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBpZiAoY2VsbCA+PSAyMCkge1xuICAgICAgcmV0dXJuIFNJTE9fSF9SQVcgKiAwLjUgKiBCT0FSRF9TQ0FMRTtcbiAgICB9XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KC0xLCBNYXRoLm1pbigxOSwgY2VsbCkpO1xuICAgIHJldHVybiAoU0lMT19IX1JBVyArICgxOSAtIGNsYW1wZWQgKyAwLjUpICogUk9XX0hfUkFXKSAqIEJPQVJEX1NDQUxFO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Qm9hcmRMYWJlbHMoKTogdm9pZCB7XG4gICAgY29uc3QgcmFpbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG4gICAgZm9yIChjb25zdCB6IG9mIEJJT01BU1NfWk9ORVMpIHtcbiAgICAgIGNvbnN0IHRvcFkgPSB6Lm1heENlbGwgPT09IDIwID8gMTIgOiB0aGlzLmdldENlbGxZKHoubWF4Q2VsbCkgLSA1MjtcbiAgICAgIGNvbnN0IGJvdFkgPSB6Lm1pbkNlbGwgPT09IDIwID8gU0lMT19IX1JBVyAqIEJPQVJEX1NDQUxFIC0gNiA6IHRoaXMuZ2V0Q2VsbFkoei5taW5DZWxsKSArIDUyO1xuICAgICAgY29uc3QgY29sID0gUGhhc2VyLkRpc3BsYXkuQ29sb3IuSGV4U3RyaW5nVG9Db2xvcih6LmNvbG9yKS5jb2xvcjtcbiAgICAgIHJhaWxHZnguZmlsbFN0eWxlKGNvbCwgMC44NSk7XG4gICAgICByYWlsR2Z4LmZpbGxSZWN0KC0xNjIsIHRvcFksIDYsIE1hdGgubWF4KDI0LCBib3RZIC0gdG9wWSkpO1xuICAgICAgcmFpbEdmeC5maWxsUmVjdCgxNTYsIHRvcFksIDYsIE1hdGgubWF4KDI0LCBib3RZIC0gdG9wWSkpO1xuXG4gICAgICBjb25zdCBtaWRZID0gKHRvcFkgKyBib3RZKSAqIDAuNTtcbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDIxOCwgbWlkWSwgYCske3ouYmlvSW5jb21lfSBcdTA0MTFcdTA0MzhcdTA0M0VgLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1N0ZWVsTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y4ZmFmYycsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzFlMWI0YmUwJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICB9XG5cbiAgICAvLyBUcmFjayBjb2x1bW4gaGVhZGVycyBhdCB0b3AgYW5kIGJvdHRvbVxuICAgIGZvciAoY29uc3QgeVBvcyBvZiBbU0lMT19IX1JBVyAqIEJPQVJEX1NDQUxFICsgNiwgdGhpcy5nZXRDZWxsWSgwKSArIDU2XSkge1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQoLUxBTkVfT0ZGU0VUX1gsIHlQb3MsICdcdTA0MUJcdTA0MTVcdTA0MTJcdTA0MTBcdTA0MkYgKFx1MDQxQiknLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1N0ZWVsRGlzcGxheSwgRGVqYVZ1IFNhbnMsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmRlNjhhJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGYxNzJhZDknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDUuMik7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChMQU5FX09GRlNFVF9YLCB5UG9zLCAnXHUwNDFGXHUwNDIwXHUwNDEwXHUwNDEyXHUwNDEwXHUwNDJGIChcdTA0MUYpJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTdGVlbERpc3BsYXksIERlamFWdSBTYW5zLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2JhZTZmZCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBmMTcyYWQ5JyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aCg1LjIpO1xuICAgIH1cblxuICAgIC8vIENlbGwgbnVtYmVycyAwLi4yMCBvbiByaWdodCByYWlsXG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPD0gMjA7IGMrKykge1xuICAgICAgY29uc3QgY3kgPSB0aGlzLmdldENlbGxZKGMpO1xuICAgICAgY29uc3QgeiA9IGdldFpvbmVCYW5kRm9yQ2VsbChjKTtcbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDE2OCwgY3ksIGMgPT09IDIwID8gJzIwIFx1MjYwNScgOiBgJHtjfWAsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3RlZWxNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICAgIGZvbnRTaXplOiBjID09PSAyMCB8fCBjID09PSAwID8gJzE0cHgnIDogJzEycHgnLFxuICAgICAgICAgIGNvbG9yOiBjID09PSAyMCA/ICcjZmNhNWE1JyA6IGMgPT09IDAgPyAnIzk0YTNiOCcgOiAnI2UyZThmMCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzBmMTcyYWNjJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IHg6IDQsIHk6IDEgfSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgICAgcmFpbEdmeC5saW5lU3R5bGUoMSwgUGhhc2VyLkRpc3BsYXkuQ29sb3IuSGV4U3RyaW5nVG9Db2xvcih6LmNvbG9yKS5jb2xvciwgMC4yNSk7XG4gICAgICByYWlsR2Z4LmxpbmVCZXR3ZWVuKC0xNTAsIGN5IC0gNTUsIDE1MCwgY3kgLSA1NSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGZvY3VzQ2VsbChjZWxsOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm92ZXJ2aWV3TW9kZSA9IGZhbHNlO1xuICAgIHRoaXMubWFudWFsRm9jdXNDZWxsID0gY2VsbDtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoZmFsc2UpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU92ZXJ2aWV3KCk6IGJvb2xlYW4ge1xuICAgIHRoaXMub3ZlcnZpZXdNb2RlID0gIXRoaXMub3ZlcnZpZXdNb2RlO1xuICAgIHRoaXMubWFudWFsRm9jdXNDZWxsID0gbnVsbDtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoZmFsc2UpO1xuICAgIHJldHVybiB0aGlzLm92ZXJ2aWV3TW9kZTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0T3BlbkNlbnRlclJlY3QoKTogeyBjeDogbnVtYmVyOyBjeTogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9IHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgaWYgKGggPD0gNTIwKSB7XG4gICAgICBjb25zdCBsZWZ0ID0gMjA0O1xuICAgICAgY29uc3QgcmlnaHQgPSB3IC0gMjA0O1xuICAgICAgY29uc3QgdG9wID0gNjY7XG4gICAgICBjb25zdCBib3QgPSBoIC0gMTIyO1xuICAgICAgcmV0dXJuIHsgY3g6IChsZWZ0ICsgcmlnaHQpIC8gMiwgY3k6ICh0b3AgKyBib3QpIC8gMiwgdzogTWF0aC5tYXgoMTgwLCByaWdodCAtIGxlZnQpLCBoOiBNYXRoLm1heCgxMjAsIGJvdCAtIHRvcCkgfTtcbiAgICB9XG4gICAgaWYgKHcgPiAxMDgwKSB7XG4gICAgICBjb25zdCBsZWZ0ID0gMjkyO1xuICAgICAgY29uc3QgcmlnaHQgPSB3IC0gMjkyO1xuICAgICAgY29uc3QgdG9wID0gODg7XG4gICAgICBjb25zdCBib3QgPSBoIC0gMTk2O1xuICAgICAgcmV0dXJuIHsgY3g6IChsZWZ0ICsgcmlnaHQpIC8gMiwgY3k6ICh0b3AgKyBib3QpIC8gMiwgdzogcmlnaHQgLSBsZWZ0LCBoOiBib3QgLSB0b3AgfTtcbiAgICB9XG4gICAgaWYgKHcgPiA3NjApIHtcbiAgICAgIGNvbnN0IGxlZnQgPSAyMzg7XG4gICAgICBjb25zdCByaWdodCA9IHcgLSAyMzg7XG4gICAgICBjb25zdCB0b3AgPSA4ODtcbiAgICAgIGNvbnN0IGJvdCA9IGggLSAxODg7XG4gICAgICByZXR1cm4geyBjeDogKGxlZnQgKyByaWdodCkgLyAyLCBjeTogKHRvcCArIGJvdCkgLyAyLCB3OiByaWdodCAtIGxlZnQsIGg6IGJvdCAtIHRvcCB9O1xuICAgIH1cbiAgICBjb25zdCB0b3AgPSAxOTg7XG4gICAgY29uc3QgYm90ID0gaCAtIDE4NjtcbiAgICByZXR1cm4geyBjeDogdyAvIDIsIGN5OiAodG9wICsgYm90KSAvIDIsIHc6IHcgLSAyMCwgaDogTWF0aC5tYXgoMTgwLCBib3QgLSB0b3ApIH07XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUZyYW1pbmcoaW1tZWRpYXRlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCBib3ggPSB0aGlzLmdldE9wZW5DZW50ZXJSZWN0KCk7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgaWYgKHRoaXMub3ZlcnZpZXdNb2RlKSB7XG4gICAgICBjb25zdCB6b29tSCA9IChib3guaCAtIDIwKSAvIEJPQVJEX1RPVEFMX0g7XG4gICAgICBjb25zdCB6b29tVyA9IChib3gudyAtIDQwKSAvIDUyMDtcbiAgICAgIHRoaXMudGFyZ2V0Wm9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHpvb21ILCB6b29tVyksIDAuMTgsIDAuOSk7XG4gICAgICBjb25zdCBib2FyZE1pZFkgPSBCT0FSRF9UT1RBTF9IICogMC41O1xuICAgICAgY29uc3Qgc2hpZnRYID0gKHcgLyAyIC0gYm94LmN4KSAvIHRoaXMudGFyZ2V0Wm9vbTtcbiAgICAgIGNvbnN0IHNoaWZ0WSA9IChoIC8gMiAtIGJveC5jeSkgLyB0aGlzLnRhcmdldFpvb207XG4gICAgICBjYW0uc2Nyb2xsWCA9IC13IC8gMiArIHNoaWZ0WDtcbiAgICAgIHRoaXMudGFyZ2V0U2Nyb2xsWSA9IGJvYXJkTWlkWSAtIGggLyAyICsgc2hpZnRZO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgICAgY29uc3QgaGFzQ2hhc21BaGVhZCA9IHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIGdldENoYXNtQWhlYWQoc3QpICE9PSBudWxsO1xuICAgICAgY29uc3QgYXV0b0NlbGwgPVxuICAgICAgICBzdC5zY3JlZW4gPT09ICd0aXRsZScgPyAyIDogTWF0aC5tYXgoMC44LCBzdC5iYXNlUG9zIC0gKGhhc0NoYXNtQWhlYWQgPyAwLjkgOiAxLjYpKTtcbiAgICAgIGNvbnN0IGZvY3VzWSA9IHRoaXMubWFudWFsRm9jdXNDZWxsICE9PSBudWxsID8gdGhpcy5nZXRDZWxsWSh0aGlzLm1hbnVhbEZvY3VzQ2VsbCkgOiB0aGlzLmdldENlbGxZKGF1dG9DZWxsKTtcblxuICAgICAgY29uc3QgaWRlYWxab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4oYm94LncgLyA1NDAsIGJveC5oIC8gNjgwKSwgMC40LCAwLjkyKTtcbiAgICAgIHRoaXMudGFyZ2V0Wm9vbSA9IGlkZWFsWm9vbTtcbiAgICAgIGNvbnN0IHNoaWZ0WCA9ICh3IC8gMiAtIGJveC5jeCkgLyBpZGVhbFpvb207XG4gICAgICBjb25zdCBzaGlmdFkgPSAoaCAvIDIgLSBib3guY3kpIC8gaWRlYWxab29tO1xuICAgICAgY2FtLnNjcm9sbFggPSAtdyAvIDIgKyBzaGlmdFg7XG4gICAgICB0aGlzLnRhcmdldFNjcm9sbFkgPSBQaGFzZXIuTWF0aC5DbGFtcChmb2N1c1kgLSBoIC8gMiArIHNoaWZ0WSwgLTE0MCwgQk9BUkRfVE9UQUxfSCAtIDEyMCk7XG4gICAgfVxuXG4gICAgaWYgKGltbWVkaWF0ZSkge1xuICAgICAgY2FtLnpvb20gPSB0aGlzLnRhcmdldFpvb207XG4gICAgICBjYW0uc2Nyb2xsWSA9IHRoaXMudGFyZ2V0U2Nyb2xsWTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3luY0Zyb21TdGF0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmFzZUNvbnRhaW5lcikgcmV0dXJuO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGU7XG5cbiAgICAvLyAxLiBNb3ZlIFNoYXJlZCBCYXNlIGNvbnRhaW5lciAoaWYgbm90IGFscmVhZHkgYW5pbWF0ZWQgYnkgYmFzZU1vdmUgLyBiYXNlUm9sbGJhY2sgdmlzdWFsIGV2ZW50KVxuICAgIGNvbnN0IGJhc2VZID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCBzdC5iYXNlUG9zKSk7XG4gICAgaWYgKHN0LmJhc2VQb3MgIT09IHRoaXMubGFzdFZpc3VhbEJhc2VQb3MpIHtcbiAgICAgIGlmICh0aGlzLmJhc2VNb3ZlVHdlZW4pIHtcbiAgICAgICAgdGhpcy5iYXNlTW92ZVR3ZWVuLnN0b3AoKTtcbiAgICAgICAgdGhpcy5iYXNlTW92ZVR3ZWVuID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgdGhpcy5iYXNlQ29udGFpbmVyLnkgPSBiYXNlWTtcbiAgICAgIHRoaXMuYmFzZVByZXZZID0gYmFzZVk7XG4gICAgICB0aGlzLmJhc2VDcmF3bGVyU3ByaXRlLnggPSAwO1xuICAgICAgdGhpcy5iYXNlQ3Jhd2xlclNwcml0ZS55ID0gMDtcbiAgICAgIHRoaXMuYmFzZU1vdmVEaXIgPSAwO1xuICAgICAgdGhpcy5sYXN0VmlzdWFsQmFzZVBvcyA9IHN0LmJhc2VQb3M7XG4gICAgfVxuXG4gICAgY29uc3Qgcm9sZVRhZyA9XG4gICAgICBzdC5hY3RpdmVSb2xlID09PSAnbG9naXN0J1xuICAgICAgICA/ICdcdTI2OTkgXHUwNDExXHUwNDEwXHUwNDE3XHUwNDEwIFx1MjAyMiBcdTA0MUJcdTA0MUVcdTA0MTNcdTA0MThcdTA0MjFcdTA0MjInXG4gICAgICAgIDogc3QuYWN0aXZlUm9sZSA9PT0gJ2RlZmVuZGVyJ1xuICAgICAgICA/ICdcdUQ4M0RcdURFRTEgXHUwNDExXHUwNDEwXHUwNDE3XHUwNDEwIFx1MjAyMiBcdTA0MTdcdTA0MTBcdTA0MjlcdTA0MThcdTA0MjJcdTA0MURcdTA0MThcdTA0MUEnXG4gICAgICAgIDogJ1x1MjY5OSBcdTA0MTFcdTA0MTBcdTA0MTdcdTA0MTAnO1xuICAgIHRoaXMuYmFzZUxhYmVsLnNldFRleHQoYCR7cm9sZVRhZ30gKFx1MDQzQVx1MDQzQi4gJHtzdC5iYXNlUG9zfSlgKTtcblxuICAgIC8vIFVwZGF0ZSB1cCB0byAzIFR1cnJldHMgbW91bnRlZCBvbiBCYXNlJ3MgMyBoYXJkcG9pbnQgc29ja2V0c1xuICAgIHRoaXMuYmFzZVR1cnJldENvbnRhaW5lci5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgdGhpcy50dXJyZXRTcHJpdGVzID0gW107XG4gICAgY29uc3Qgc29ja2V0WHMgPSBbLTQyLCAwLCA0Ml07XG4gICAgY29uc3QgYW5pbUlkeCA9IHRoaXMucGVuZGluZ1R1cnJldEFuaW1JZHg7XG4gICAgdGhpcy5wZW5kaW5nVHVycmV0QW5pbUlkeCA9IC0xO1xuICAgIGZvciAobGV0IHQgPSAwOyB0IDwgTWF0aC5taW4oTUFYX1RVUlJFVFMsIHN0LnR1cnJldHMpOyB0KyspIHtcbiAgICAgIGNvbnN0IHRzID0gdGhpcy5hZGQuaW1hZ2Uoc29ja2V0WHNbdF0gPz8gMCwgMCwgJ3R1cnJldF9tb3VudGVkJykuc2V0U2NhbGUoMC4xNTUpO1xuICAgICAgdGhpcy5iYXNlVHVycmV0Q29udGFpbmVyLmFkZCh0cyk7XG4gICAgICB0aGlzLnR1cnJldFNwcml0ZXMucHVzaCh0cyk7XG4gICAgICBpZiAodCA9PT0gYW5pbUlkeCkge1xuICAgICAgICB0cy5zZXRQb3NpdGlvbihzb2NrZXRYc1t0XSA/PyAwLCAtMzQpLnNldFNjYWxlKDAuMjgpLnNldEFscGhhKDAuNCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdHMsXG4gICAgICAgICAgeTogMCxcbiAgICAgICAgICBzY2FsZTogMC4xNTUsXG4gICAgICAgICAgYWxwaGE6IDEsXG4gICAgICAgICAgZHVyYXRpb246IDMwMCxcbiAgICAgICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICBpZiAoIXRzLmFjdGl2ZSkgcmV0dXJuO1xuICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgdGFyZ2V0czogdHMsXG4gICAgICAgICAgICAgIHJvdGF0aW9uOiAwLjU1LFxuICAgICAgICAgICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gUG9zaXRpb24gQmFzZSBab25lLCBTcGF3biBQb2ludCBiYWRnZXMgJiBTcG9yZSBOZXN0IHNwcml0ZXNcbiAgICBjb25zdCBiekNlbGxzID0gZ2V0QmFzZVpvbmVDZWxscyhzdC5iYXNlUG9zKTtcbiAgICBpZiAoYnpDZWxscy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBtaWRDZWxsID0gKGJ6Q2VsbHNbMF0gKyBiekNlbGxzW2J6Q2VsbHMubGVuZ3RoIC0gMV0pICogMC41O1xuICAgICAgdGhpcy5iYXNlWm9uZUJhZGdlLnNldFBvc2l0aW9uKC0xNjYsIHRoaXMuZ2V0Q2VsbFkobWlkQ2VsbCkpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmFzZVpvbmVCYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBjb25zdCBzcENlbGwgPSBnZXRTcGF3blBvaW50Q2VsbChzdC5iYXNlUG9zKTtcbiAgICBjb25zdCBzcFkgPSB0aGlzLmdldENlbGxZKHNwQ2VsbCk7XG4gICAgY29uc3Qgc3BCYWRnZVkgPSBzcFkgKyAoYnpDZWxscy5pbmNsdWRlcyhzcENlbGwpID8gMjYgOiAwKTtcbiAgICB0aGlzLnNwYXduUG9pbnRCYWRnZS5zZXRQb3NpdGlvbigtMTY2LCBzcEJhZGdlWSkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogW3RoaXMubmVzdExlZnQsIHRoaXMubmVzdFJpZ2h0XSxcbiAgICAgIHk6IHNwWSxcbiAgICAgIGR1cmF0aW9uOiAyODAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICAvLyAzLiBSb2NrZXQgRnVlbCBiYWRnZSBhdCBTaWxvIChjZWxsIDIwKVxuICAgIGlmICh0aGlzLnJvY2tldEZ1ZWxCYWRnZSkge1xuICAgICAgY29uc3QgZnVlbCA9IHN0LnJvY2tldEZ1ZWw7XG4gICAgICBjb25zdCBwYXVzZWRUeHQgPSBzdC5iYXNlUG9zID09PSAyMCAmJiBzdC5wb3dlciA8IDQgPyAnIChcdTA0MUZcdTA0MTBcdTA0MjNcdTA0MTdcdTA0MTA6IFx1MDQxQ1x1MDQxRVx1MDQyOVx1MDQxRC4gPCA0KScgOiAnJztcbiAgICAgIHRoaXMucm9ja2V0RnVlbEJhZGdlLnNldFRleHQoYFx1MjZGRCBcdTA0MTdcdTA0MTBcdTA0MUZcdTA0MjBcdTA0MTBcdTA0MTJcdTA0MUFcdTA0MTAgXHUwNDIwXHUwNDEwXHUwNDFBXHUwNDE1XHUwNDIyXHUwNDJCOiAke2Z1ZWx9LyR7Uk9DS0VUX0ZVRUxfVEFSR0VUfSR7cGF1c2VkVHh0fWApO1xuICAgICAgaWYgKGZ1ZWwgPj0gUk9DS0VUX0ZVRUxfVEFSR0VUKSB7XG4gICAgICAgIHRoaXMucm9ja2V0RnVlbEJhZGdlLnNldEJhY2tncm91bmRDb2xvcignIzE0NTMyZGYwJykuc2V0Q29sb3IoJyNiYmY3ZDAnKTtcbiAgICAgIH0gZWxzZSBpZiAoZnVlbCA+IDApIHtcbiAgICAgICAgdGhpcy5yb2NrZXRGdWVsQmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKCcjMDY1ZjQ2ZjAnKS5zZXRDb2xvcignIzZlZTdiNycpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5yb2NrZXRGdWVsQmFkZ2Uuc2V0QmFja2dyb3VuZENvbG9yKCcjMGYxNzJhZTYnKS5zZXRDb2xvcignI2ZkZTY4YScpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFN5bmMgQ2hhc20gc3ByaXRlcyAmIGJhZGdlcyAoYW5pbWF0ZWQgYnJpZGdlL2JlYWNvbnMgZHJhd24gaW4gc2ltVXBkYXRlKVxuICAgIHRoaXMuc3luY0NoYXNtU3ByaXRlcygpO1xuXG4gICAgLy8gNS4gU3luYyBNaW5lcyAod2l0aCBhbmltYXRlZCByYWRhciArIHB1bHNpbmcgaGF6YXJkIExFRClcbiAgICBjb25zdCBhY3RpdmVNaW5lSWRzID0gbmV3IFNldChzdC5taW5lcy5tYXAoKG0pID0+IG0uaWQpKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgbXZdIG9mIHRoaXMubWluZVBvb2wuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZU1pbmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBtdi5jb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLm1pbmVQb29sLmRlbGV0ZShpZCk7XG4gICAgICAgIHRoaXMuYW5pbWF0aW5nTWluZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBtIG9mIHN0Lm1pbmVzKSB7XG4gICAgICBjb25zdCBteCA9IG0ubGFuZSA9PT0gMCA/IC1MQU5FX09GRlNFVF9YIDogTEFORV9PRkZTRVRfWDtcbiAgICAgIGNvbnN0IG15ID0gdGhpcy5nZXRDZWxsWShtLnBvcyk7XG4gICAgICBsZXQgbXYgPSB0aGlzLm1pbmVQb29sLmdldChtLmlkKTtcbiAgICAgIGlmICghbXYpIHtcbiAgICAgICAgY29uc3QgY29udCA9IHRoaXMuYWRkLmNvbnRhaW5lcihteCwgbXkpLnNldERlcHRoKDcuOCk7XG4gICAgICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAzLCAyNSwgMHgwMjA2MTcsIDAuNTUpO1xuICAgICAgICBjb25zdCByYWRhciA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyNCwgMHhlZjQ0NDQsIDAuMTQpLnNldFN0cm9rZVN0eWxlKDEuOCwgMHhmNTllMGIsIDAuODUpO1xuICAgICAgICBjb25zdCBpbWcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWluZScpLnNldFNjYWxlKDAuMik7XG4gICAgICAgIGNvbnN0IGxlZEdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMTEsIDB4ZWY0NDQ0LCAwLjQ1KTtcbiAgICAgICAgY29uc3QgbGVkID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDQuNSwgMHhmZWYwOGEsIDAuOTUpO1xuICAgICAgICBjb250LmFkZChbc2hhZG93LCByYWRhciwgaW1nLCBsZWRHbG93LCBsZWRdKTtcbiAgICAgICAgaWYgKHRoaXMuYW5pbWF0aW5nTWluZXMuaGFzKG0uaWQpKSB7XG4gICAgICAgICAgLy8gSGlkZGVuIGJyaWVmbHkgd2hpbGUgcGFyYWJvbGljIG1pbmUgZHJvcCBwcm9qZWN0aWxlIGZsaWVzIGluXG4gICAgICAgICAgY29udC5zZXRTY2FsZSgwLjIpLnNldEFscGhhKDApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnQuc2V0U2NhbGUoMC4zNSk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udCwgc2NhbGU6IDEsIGR1cmF0aW9uOiAyMjAsIGVhc2U6ICdCYWNrLmVhc2VPdXQnIH0pO1xuICAgICAgICB9XG4gICAgICAgIG12ID0geyBjb250YWluZXI6IGNvbnQsIHJhZGFyLCBsZWQsIGxlZEdsb3csIGxhbmU6IG0ubGFuZSwgcG9zOiBtLnBvcyB9O1xuICAgICAgICB0aGlzLm1pbmVQb29sLnNldChtLmlkLCBtdik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtdi5sYW5lID0gbS5sYW5lO1xuICAgICAgICBtdi5wb3MgPSBtLnBvcztcbiAgICAgICAgaWYgKCF0aGlzLmFuaW1hdGluZ01pbmVzLmhhcyhtLmlkKSkge1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7IHRhcmdldHM6IG12LmNvbnRhaW5lciwgeDogbXgsIHk6IG15LCBkdXJhdGlvbjogMjYwLCBlYXNlOiAnQ3ViaWMuZWFzZU91dCcgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBTeW5jIFN3YXJtcyAoZ3JvdXBlZCBieSBsYW5lICsgcG9zIHNvIG11bHRpcGxlIGJ1Z3Mgb24gb25lIGNlbGwgZmFuIGNsZWFubHkpXG4gICAgY29uc3QgZ3JvdXBlZCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXJbXT4oKTtcbiAgICBmb3IgKGNvbnN0IHN3IG9mIHN0LnN3YXJtcykge1xuICAgICAgY29uc3Qga2V5ID0gYCR7c3cubGFuZX06JHtzdy5wb3N9YDtcbiAgICAgIGlmICghZ3JvdXBlZC5oYXMoa2V5KSkgZ3JvdXBlZC5zZXQoa2V5LCBbXSk7XG4gICAgICBncm91cGVkLmdldChrZXkpIS5wdXNoKHN3LmlkKTtcbiAgICB9XG5cbiAgICBjb25zdCBhY3RpdmVTd2FybUlkcyA9IG5ldyBTZXQoc3Quc3dhcm1zLm1hcCgocykgPT4gcy5pZCkpO1xuICAgIGZvciAoY29uc3QgW2lkLCBzdl0gb2YgdGhpcy5zd2FybVBvb2wuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZVN3YXJtSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3YuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zd2FybVBvb2wuZGVsZXRlKGlkKTtcbiAgICAgICAgdGhpcy5hbmltYXRpbmdTd2FybXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFssIGlkc10gb2YgZ3JvdXBlZC5lbnRyaWVzKCkpIHtcbiAgICAgIGlkcy5mb3JFYWNoKChpZCwgc3RhY2tJZHgpID0+IHtcbiAgICAgICAgY29uc3Qgc3cgPSBzdC5zd2FybXMuZmluZCgocykgPT4gcy5pZCA9PT0gaWQpITtcbiAgICAgICAgY29uc3QgbGFuZVggPSBzdy5sYW5lID09PSAwID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgICAgICBjb25zdCBzYW1lQXNCYXNlID0gc3QuYmFzZVBvcyA9PT0gc3cucG9zO1xuICAgICAgICBjb25zdCBzcHJlYWRYID0gaWRzLmxlbmd0aCA+IDEgPyAoKHN0YWNrSWR4ICUgMykgLSBNYXRoLm1pbigyLCBpZHMubGVuZ3RoIC0gMSkgKiAwLjUpICogMjQgOiAwO1xuICAgICAgICBjb25zdCBzcHJlYWRZID0gTWF0aC5mbG9vcihzdGFja0lkeCAvIDMpICogMTg7XG4gICAgICAgIGNvbnN0IG94ID0gbGFuZVggKyBzcHJlYWRYO1xuICAgICAgICBjb25zdCBveSA9IHRoaXMuZ2V0Q2VsbFkoc3cucG9zKSArIChzYW1lQXNCYXNlID8gNDIgOiA0KSArIHNwcmVhZFk7XG5cbiAgICAgICAgY29uc3QgdGV4S2V5ID1cbiAgICAgICAgICBzdy5raW5kID09PSAncGxldmFrYScgPyAnc3dhcm1fYWNpZCcgOiBzdy5raW5kID09PSAnYmVnZW1vdCcgPyAnc3dhcm1fYnJ1dGUnIDogJ3N3YXJtJztcbiAgICAgICAgY29uc3QgYmFzZVNjYWxlID0gc3cua2luZCA9PT0gJ2JlZ2Vtb3QnID8gMC4zMSA6IHN3LmtpbmQgPT09ICdwbGV2YWthJyA/IDAuMzAgOiAwLjE2O1xuICAgICAgICBjb25zdCBzcHJpdGVPZmZzZXRZID0gc3cua2luZCA9PT0gJ3BsZXZha2EnID8gLTggOiBzdy5raW5kID09PSAnYmVnZW1vdCcgPyAtNiA6IDA7XG5cbiAgICAgICAgbGV0IHN2ID0gdGhpcy5zd2FybVBvb2wuZ2V0KGlkKTtcbiAgICAgICAgaWYgKCFzdikge1xuICAgICAgICAgIGNvbnN0IGNvbnQgPSB0aGlzLmFkZC5jb250YWluZXIob3gsIG95ICsgMjApLnNldERlcHRoKDEwLjUpO1xuICAgICAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMjcsIDB4ZmJiZjI0LCAwKS5zZXRTdHJva2VTdHlsZSgyLjIsIDB4ZmJiZjI0LCAwLjkyKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKDAsIDE1LCA0MiwgMTcsIDB4MDIwNjE3LCAwLjU4KTtcbiAgICAgICAgICBsZXQgYWNpZEdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmMgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgaWYgKHN3LmtpbmQgPT09ICdwbGV2YWthJykge1xuICAgICAgICAgICAgYWNpZEdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMiwgMjIsIDB4ODRjYzE2LCAwLjIyKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UoMCwgc3ByaXRlT2Zmc2V0WSwgdGV4S2V5KS5zZXRTY2FsZShiYXNlU2NhbGUpO1xuICAgICAgICAgIGlmIChzdy5sYW5lID09PSAwKSBpbWcuc2V0RmxpcFgodHJ1ZSk7XG5cbiAgICAgICAgICBjb25zdCB0YWdCZyA9XG4gICAgICAgICAgICBzdy5raW5kID09PSAncGxldmFrYScgPyAnIzM2NTMxNGVlJyA6IHN3LmtpbmQgPT09ICdiZWdlbW90JyA/ICcjOWEzNDEyZWUnIDogJyM3ZjFkMWRlZSc7XG4gICAgICAgICAgY29uc3QgdGFnQ29sID1cbiAgICAgICAgICAgIHN3LmtpbmQgPT09ICdwbGV2YWthJyA/ICcjZDlmOTlkJyA6IHN3LmtpbmQgPT09ICdiZWdlbW90JyA/ICcjZmVkN2FhJyA6ICcjZmVjYWNhJztcbiAgICAgICAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgICAgICAudGV4dCgwLCAtMjgsICcnLCB7XG4gICAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTdGVlbE1vbm8sIG1vbm9zcGFjZScsXG4gICAgICAgICAgICAgIGZvbnRTaXplOiAnMTAuNXB4JyxcbiAgICAgICAgICAgICAgY29sb3I6IHRhZ0NvbCxcbiAgICAgICAgICAgICAgYmFja2dyb3VuZENvbG9yOiB0YWdCZyxcbiAgICAgICAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgICAgICAgY29uc3QgY2hpbGRyZW46IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10gPSBhY2lkR2xvd1xuICAgICAgICAgICAgPyBbcmluZywgc2hhZG93LCBhY2lkR2xvdywgaW1nLCBiYWRnZV1cbiAgICAgICAgICAgIDogW3JpbmcsIHNoYWRvdywgaW1nLCBiYWRnZV07XG4gICAgICAgICAgY29udC5hZGQoY2hpbGRyZW4pO1xuICAgICAgICAgIC8vIEJ1cnJvdyBlbWVyZ2VuY2Ugc3F1YXNoLWFuZC1zdHJldGNoIHBvcC11cFxuICAgICAgICAgIGNvbnQuc2V0U2NhbGUoMS4zLCAwLjIpLnNldEFscGhhKDAuMik7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGNvbnQsXG4gICAgICAgICAgICB5OiBveSxcbiAgICAgICAgICAgIHNjYWxlWDogMSxcbiAgICAgICAgICAgIHNjYWxlWTogMSxcbiAgICAgICAgICAgIGFscGhhOiAxLFxuICAgICAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgc3YgPSB7IGNvbnRhaW5lcjogY29udCwgcmluZywgYWNpZEdsb3csIHNoYWRvdywgc3ByaXRlOiBpbWcsIGJhZGdlLCBraW5kOiBzdy5raW5kIH07XG4gICAgICAgICAgdGhpcy5zd2FybVBvb2wuc2V0KGlkLCBzdik7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuYW5pbWF0aW5nU3dhcm1zLmhhcyhpZCkpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBzdi5jb250YWluZXIsIHg6IG94LCB5OiBveSwgZHVyYXRpb246IDI4MCwgZWFzZTogJ0N1YmljLmVhc2VPdXQnIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy51cGRhdGVTd2FybVZpc3VhbChzdiwgc3cua2luZCwgc3cuaHAsIHN3Lm1heEhwLCBzdy5tb3ZlZFRoaXNUdXJuKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMubWFudWFsRm9jdXNDZWxsID0gbnVsbDtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTd2FybVZpc3VhbChcbiAgICBzdjogU3dhcm1WaXN1YWwsXG4gICAga2luZDogU3dhcm1LaW5kLFxuICAgIGhwOiBudW1iZXIsXG4gICAgbWF4SHA6IG51bWJlcixcbiAgICBtb3ZlZDogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICBjb25zdCBocFN0ciA9IG1heEhwID4gMSA/IGAgJHsnXHUyNjY1Jy5yZXBlYXQoaHApfSR7J1x1MjY2MScucmVwZWF0KG1heEhwIC0gaHApfWAgOiAnJztcbiAgICBjb25zdCBzaG9ydFRhZyA9IGtpbmQgPT09ICdwbGV2YWthJyA/ICdcdTA0MUYnIDoga2luZCA9PT0gJ2JlZ2Vtb3QnID8gJ1x1MDQxMScgOiAnXHUwNDIwJztcbiAgICBzdi5iYWRnZS5zZXRUZXh0KGAke3Nob3J0VGFnfSR7aHBTdHJ9YCk7XG5cbiAgICBjb25zdCBzaG93TW92ZVJpbmcgPVxuICAgICAgdGhpcy5lbmdpbmUuc3RhdGUuYWN0aXZlUm9sZSA9PT0gJ292ZXJzZWVyJyAmJlxuICAgICAgdGhpcy5lbmdpbmUuc3RhdGUuc3ViUGhhc2UgPT09ICdvdmVyc2Vlcl9tb3ZlJyAmJlxuICAgICAgIW1vdmVkO1xuICAgIHN2LnJpbmcuc2V0VmlzaWJsZShzaG93TW92ZVJpbmcpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRPckNyZWF0ZUNoYXNtVmlzdWFsKGNoYXNtSWQ6IG51bWJlciwgaW5pdGlhbEludmVzdGVkOiBudW1iZXIpOiBDaGFzbVZpc3VhbFN0YXRlIHtcbiAgICBsZXQgdmlzID0gdGhpcy5jaGFzbVZpc3VhbHMuZ2V0KGNoYXNtSWQpO1xuICAgIGlmICghdmlzKSB7XG4gICAgICB2aXMgPSB7XG4gICAgICAgIGRpc3BsYXlJbnZlc3RlZDogaW5pdGlhbEludmVzdGVkLFxuICAgICAgICB3ZWxkRmxhc2g6IDAsXG4gICAgICAgIHdlbGRYOiAwLFxuICAgICAgICB3ZWxkWTogMCxcbiAgICAgICAgY29tcGxldGVGbGFzaDogMCxcbiAgICAgICAgbG9ja0FuaW06IDAsXG4gICAgICB9O1xuICAgICAgdGhpcy5jaGFzbVZpc3VhbHMuc2V0KGNoYXNtSWQsIHZpcyk7XG4gICAgfVxuICAgIHJldHVybiB2aXM7XG4gIH1cblxuICBwcml2YXRlIG9uQ2hhc21CZWFtTGFuZGVkKGI6IENoYXNtQnVpbGRCZWFtKTogdm9pZCB7XG4gICAgY29uc3QgdmlzID0gdGhpcy5nZXRPckNyZWF0ZUNoYXNtVmlzdWFsKGIuY2hhc21JZCwgYi5zZWdtZW50SW5kZXgpO1xuICAgIHZpcy5kaXNwbGF5SW52ZXN0ZWQgPSBNYXRoLm1heCh2aXMuZGlzcGxheUludmVzdGVkLCBiLnNlZ21lbnRJbmRleCArIDEpO1xuICAgIHZpcy53ZWxkRmxhc2ggPSAxLjA7XG4gICAgdmlzLndlbGRYID0gYi50YXJnZXRYO1xuICAgIHZpcy53ZWxkWSA9IGIudGFyZ2V0WTtcblxuICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRDZWxsWShiLmNlbGwpO1xuICAgIC8vIFdlbGRpbmcgc3BhcmtzICYgZWxlY3RyaWMgYXJjcyBhdCBsZWZ0IGFuZCByaWdodCByYWlsIGpvaW50c1xuICAgIHRoaXMuc3Bhd25FbGVjdHJpY0FyYygtMTI4LCBiLnRhcmdldFksIC1MQU5FX09GRlNFVF9YLCBiLnRhcmdldFksIDB4ZmVmMDhhLCAyLjYpO1xuICAgIHRoaXMuc3Bhd25FbGVjdHJpY0FyYyhMQU5FX09GRlNFVF9YLCBiLnRhcmdldFksIDEyOCwgYi50YXJnZXRZLCAweGZlZjA4YSwgMi42KTtcbiAgICBmb3IgKGNvbnN0IHd4IG9mIFstOTIsIDAsIDkyXSkge1xuICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIHd4LCBiLnRhcmdldFksIDksIHtcbiAgICAgICAgY29sb3I6IDB4ZmVmMDhhLFxuICAgICAgICBzcGVlZE1pbjogNTUsXG4gICAgICAgIHNwZWVkTWF4OiAxNjUsXG4gICAgICAgIHNpemVNaW46IDIuOCxcbiAgICAgICAgc2l6ZU1heDogNS4yLFxuICAgICAgICBsaWZlTWluOiAwLjIsXG4gICAgICAgIGxpZmVNYXg6IDAuNDUsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnZW1iZXInLCB3eCwgYi50YXJnZXRZLCA0LCB7XG4gICAgICAgIGNvbG9yOiAweGY5NzMxNixcbiAgICAgICAgc3BlZWRNaW46IDMwLFxuICAgICAgICBzcGVlZE1heDogOTUsXG4gICAgICAgIGxpZmVNaW46IDAuMjIsXG4gICAgICAgIGxpZmVNYXg6IDAuNDYsXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIDAsIGIudGFyZ2V0WSwgNSwge1xuICAgICAgY29sb3I6IDB4Y2JkNWUxLFxuICAgICAgc3BlZWRNaW46IDE2LFxuICAgICAgc3BlZWRNYXg6IDU1LFxuICAgICAgc2l6ZU1pbjogOCxcbiAgICAgIHNpemVNYXg6IDE1LFxuICAgICAgZ3JvdzogMTgsXG4gICAgICBhbHBoYTogMC4zOCxcbiAgICB9KTtcblxuICAgIGlmIChiLmlzRmluYWwpIHtcbiAgICAgIHZpcy5jb21wbGV0ZUZsYXNoID0gMS4wO1xuICAgICAgdmlzLmxvY2tBbmltID0gMC4wNTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X3Bvd2VyJywgMC44Mik7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxOTAsIDAuMDA3NSk7XG4gICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIGN5LCAweDIyYzU1ZSwgMTE4KTtcbiAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgY3ksIDB4ZmVmMDhhLCA3NCk7XG4gICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgLTEyNiwgY3ksIDE4LCB7IGNvbG9yOiAweDRhZGU4MCwgc3BlZWRNaW46IDYwLCBzcGVlZE1heDogMTgwIH0pO1xuICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIDEyNiwgY3ksIDE4LCB7IGNvbG9yOiAweGZiYmYyNCwgc3BlZWRNaW46IDYwLCBzcGVlZE1heDogMTgwIH0pO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBjeSAtIDUyLCAnXHUyNzA1IFx1MDQxQ1x1MDQxRVx1MDQyMVx1MDQyMiBcdTA0MTdcdTA0MTBcdTA0MUNcdTA0MUFcdTA0MURcdTA0MjNcdTA0MjIhIFx1MDQxMVx1MDQxMFx1MDQxN1x1MDQxMCBcdTA0MTVcdTA0MTRcdTA0MTVcdTA0MjIhJywgJyNiYmY3ZDAnLCAnIzE0NTMyZGYyJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC43KTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDY1LCAwLjAwMjgpO1xuICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSgwLCBiLnRhcmdldFksIDB4ZjU5ZTBiLCA0OCk7XG4gICAgfVxuICAgIHRoaXMuc3luY0NoYXNtU3ByaXRlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBhbmltYXRlQmFzZU1vdmUoXG4gICAgZnJvbTogbnVtYmVyLFxuICAgIHRvOiBudW1iZXIsXG4gICAgb3B0czogeyBib29zdD86IGJvb2xlYW47IHJvbGxiYWNrPzogYm9vbGVhbjsgZGVsYXk/OiBudW1iZXIgfSA9IHt9XG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5iYXNlQ29udGFpbmVyKSByZXR1cm47XG4gICAgY29uc3QgZnJvbUNsYW1wZWQgPSBNYXRoLm1heCgwLCBmcm9tKTtcbiAgICBjb25zdCB0b0NsYW1wZWQgPSBNYXRoLm1heCgwLCB0byk7XG4gICAgY29uc3QgdG9ZID0gdGhpcy5nZXRDZWxsWSh0b0NsYW1wZWQpO1xuICAgIGNvbnN0IGRpciA9IHRvQ2xhbXBlZCA+IGZyb21DbGFtcGVkID8gLTEgOiB0b0NsYW1wZWQgPCBmcm9tQ2xhbXBlZCA/IDEgOiAwOyAvLyAtMSA9IHVwLCArMSA9IGRvd25cbiAgICBjb25zdCBkaXN0Q2VsbHMgPSBNYXRoLmFicyh0b0NsYW1wZWQgLSBmcm9tQ2xhbXBlZCk7XG4gICAgY29uc3QgZGVsYXlNcyA9IG9wdHMuZGVsYXkgPz8gMDtcbiAgICBjb25zdCBkdXJhdGlvbiA9IG9wdHMuYm9vc3QgPyA3NjAgOiBvcHRzLnJvbGxiYWNrID8gNTQwIDogTWF0aC5tYXgoNDgwLCBkaXN0Q2VsbHMgKiA1MjApO1xuXG4gICAgdGhpcy5sYXN0VmlzdWFsQmFzZVBvcyA9IHRvO1xuICAgIHRoaXMuYmFzZU1vdmVEaXIgPSBkaXI7XG4gICAgdGhpcy5iYXNlTW92ZUlzQm9vc3QgPSAhIW9wdHMuYm9vc3Q7XG4gICAgdGhpcy5iYXNlTW92ZUlzUm9sbGJhY2sgPSAhIW9wdHMucm9sbGJhY2s7XG4gICAgdGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyID0gTWF0aC5tYXgodGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyLCAoZHVyYXRpb24gKyBkZWxheU1zKSAvIDEwMDAgKyAwLjIyKTtcbiAgICB0aGlzLmJhc2VFbmdpbmVHbG93ID0gMS4wO1xuXG4gICAgaWYgKHRoaXMuYmFzZU1vdmVUd2Vlbikge1xuICAgICAgdGhpcy5iYXNlTW92ZVR3ZWVuLnN0b3AoKTtcbiAgICAgIHRoaXMuYmFzZU1vdmVUd2VlbiA9IHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICBjb25zdCBzdGVwQ29sb3IgPSBvcHRzLnJvbGxiYWNrXG4gICAgICA/IDB4ZWY0NDQ0XG4gICAgICA6IG9wdHMuYm9vc3RcbiAgICAgID8gMHhmOTczMTZcbiAgICAgIDogZGlyID4gMFxuICAgICAgPyAweGZiYmYyNFxuICAgICAgOiAweDM4YmRmODtcbiAgICBsZXQgbWlkQ2VsbEZsYXNoZWQgPSBmYWxzZTtcbiAgICBjb25zdCBtaWRDZWxsID0gZGlzdENlbGxzID09PSAyID8gTWF0aC5yb3VuZCgoZnJvbUNsYW1wZWQgKyB0b0NsYW1wZWQpICogMC41KSA6IG51bGw7XG4gICAgY29uc3QgbWlkWSA9IG1pZENlbGwgIT09IG51bGwgPyB0aGlzLmdldENlbGxZKG1pZENlbGwpIDogMDtcblxuICAgIHRoaXMuYmFzZU1vdmVUd2VlbiA9IHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmJhc2VDb250YWluZXIsXG4gICAgICB5OiB0b1ksXG4gICAgICBkdXJhdGlvbixcbiAgICAgIGRlbGF5OiBkZWxheU1zLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbk91dCcsXG4gICAgICBvblN0YXJ0OiAoKSA9PiB7XG4gICAgICAgIHRoaXMuYmFzZUVuZ2luZUdsb3cgPSAxLjA7XG4gICAgICAgIHRoaXMuY2VsbFN0ZXBGbGFzaGVzLnB1c2goe1xuICAgICAgICAgIGNlbGw6IGZyb21DbGFtcGVkLFxuICAgICAgICAgIGNvbG9yOiBzdGVwQ29sb3IsXG4gICAgICAgICAgbGlmZTogMC43NSxcbiAgICAgICAgICBtYXhMaWZlOiAwLjc1LFxuICAgICAgICAgIGRpcixcbiAgICAgICAgfSk7XG4gICAgICAgIC8vIFdlaWdodHkgZ2Vhci1lbmdhZ2UgcmVjb2lsIGtpY2tcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB0aGlzLmJhc2VDcmF3bGVyU3ByaXRlLFxuICAgICAgICAgIHNjYWxlWTogMC41MzUsXG4gICAgICAgICAgZHVyYXRpb246IDk1LFxuICAgICAgICAgIHlveW86IHRydWUsXG4gICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgIH0pO1xuICAgICAgICAvLyBJbml0aWFsIGV4aGF1c3QgJiB0cmVhZCBncmlwIGJ1cnN0XG4gICAgICAgIGNvbnN0IGN1clkgPSB0aGlzLmJhc2VDb250YWluZXIueTtcbiAgICAgICAgZm9yIChjb25zdCB0eCBvZiBbLTEyMCwgMTIwXSkge1xuICAgICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BhcmsnLCB0eCwgY3VyWSAtIGRpciAqIDQ4LCBvcHRzLmJvb3N0ID8gMTIgOiA3LCB7XG4gICAgICAgICAgICBjb2xvcjogb3B0cy5yb2xsYmFjayA/IDB4ZWY0NDQ0IDogb3B0cy5ib29zdCA/IDB4ZmJiZjI0IDogMHg3ZGQzZmMsXG4gICAgICAgICAgICBzcGVlZE1pbjogNDUsXG4gICAgICAgICAgICBzcGVlZE1heDogMTM1LFxuICAgICAgICAgICAgbGlmZU1pbjogMC4yLFxuICAgICAgICAgICAgbGlmZU1heDogMC40MixcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBmb3IgKGNvbnN0IGV4IG9mIFstOTQsIDk0XSkge1xuICAgICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCBleCwgY3VyWSArIDU0LCBvcHRzLmJvb3N0ID8gNyA6IDQsIHtcbiAgICAgICAgICAgIGNvbG9yOiBvcHRzLmJvb3N0ID8gMHhmZGJhNzQgOiAweDk0YTNiOCxcbiAgICAgICAgICAgIHNwZWVkTWluOiAyMixcbiAgICAgICAgICAgIHNwZWVkTWF4OiA2OCxcbiAgICAgICAgICAgIHNpemVNaW46IDgsXG4gICAgICAgICAgICBzaXplTWF4OiAxNSxcbiAgICAgICAgICAgIGdyb3c6IDIwLFxuICAgICAgICAgICAgbGlmZU1pbjogMC40NSxcbiAgICAgICAgICAgIGxpZmVNYXg6IDAuODUsXG4gICAgICAgICAgICBhbHBoYTogMC41MixcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uVXBkYXRlOiAoKSA9PiB7XG4gICAgICAgIC8vIFN1YnRsZSBjaGFzc2lzIG1lY2hhbmljYWwgcnVtYmxlIHdoaWxlIHRyYWNrcyBncmluZFxuICAgICAgICBjb25zdCB2aWIgPSBvcHRzLmJvb3N0IHx8IG9wdHMucm9sbGJhY2sgPyAyLjIgOiAxLjE7XG4gICAgICAgIHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUueCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHZpYjtcbiAgICAgICAgLy8gTWlkLWNlbGwgZmxhc2ggd2hlbiBhZHZhbmNpbmcgKzIgY2VsbHNcbiAgICAgICAgaWYgKG1pZENlbGwgIT09IG51bGwgJiYgIW1pZENlbGxGbGFzaGVkKSB7XG4gICAgICAgICAgY29uc3QgY3Jvc3NlZCA9IGRpciA8IDAgPyB0aGlzLmJhc2VDb250YWluZXIueSA8PSBtaWRZICsgMTIgOiB0aGlzLmJhc2VDb250YWluZXIueSA+PSBtaWRZIC0gMTI7XG4gICAgICAgICAgaWYgKGNyb3NzZWQpIHtcbiAgICAgICAgICAgIG1pZENlbGxGbGFzaGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuY2VsbFN0ZXBGbGFzaGVzLnB1c2goe1xuICAgICAgICAgICAgICBjZWxsOiBtaWRDZWxsLFxuICAgICAgICAgICAgICBjb2xvcjogc3RlcENvbG9yLFxuICAgICAgICAgICAgICBsaWZlOiAwLjksXG4gICAgICAgICAgICAgIG1heExpZmU6IDAuOSxcbiAgICAgICAgICAgICAgZGlyLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIG1pZFksIHN0ZXBDb2xvciwgNTgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5iYXNlQ3Jhd2xlclNwcml0ZS54ID0gMDtcbiAgICAgICAgdGhpcy5iYXNlTW92ZURpciA9IDA7XG4gICAgICAgIHRoaXMuYmFzZU1vdmVUd2VlbiA9IHVuZGVmaW5lZDtcbiAgICAgICAgLy8gQXJyaXZhbCBjZWxsIGxvY2staW4gZmxhc2ggJiBoeWRyYXVsaWMgYnJha2Ugc2V0dGxlXG4gICAgICAgIHRoaXMuY2VsbFN0ZXBGbGFzaGVzLnB1c2goe1xuICAgICAgICAgIGNlbGw6IHRvQ2xhbXBlZCxcbiAgICAgICAgICBjb2xvcjogc3RlcENvbG9yLFxuICAgICAgICAgIGxpZmU6IDEuMDUsXG4gICAgICAgICAgbWF4TGlmZTogMS4wNSxcbiAgICAgICAgICBkaXIsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUsXG4gICAgICAgICAgeTogZGlyICogMy41LFxuICAgICAgICAgIGR1cmF0aW9uOiA3NSxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLmJhc2VDcmF3bGVyU3ByaXRlKSB0aGlzLmJhc2VDcmF3bGVyU3ByaXRlLnkgPSAwO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0NoYXNtU3ByaXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgIGZvciAoY29uc3QgY2ggb2Ygc3QuY2hhc21zKSB7XG4gICAgICBjb25zdCBjeSA9IHRoaXMuZ2V0Q2VsbFkoY2guY2VsbCk7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmdldE9yQ3JlYXRlQ2hhc21WaXN1YWwoY2guaWQsIGNoLmludmVzdGVkKTtcbiAgICAgIC8vIE9ubHkgc25hcCBkaXNwbGF5SW52ZXN0ZWQgdXB3YXJkIHdoZW4gbm8gYmVhbXMgYXJlIGluIGZsaWdodCBmb3IgdGhpcyBjaGFzbVxuICAgICAgY29uc3QgaGFzQWN0aXZlQmVhbXMgPSB0aGlzLmNoYXNtQnVpbGRCZWFtcy5zb21lKChiKSA9PiBiLmNoYXNtSWQgPT09IGNoLmlkKTtcbiAgICAgIGlmICghaGFzQWN0aXZlQmVhbXMpIHtcbiAgICAgICAgdmlzLmRpc3BsYXlJbnZlc3RlZCA9IGNoLmNsZWFyZWQgPyBjaC5jb3N0IDogY2guaW52ZXN0ZWQ7XG4gICAgICAgIGlmIChjaC5jbGVhcmVkICYmIHZpcy5sb2NrQW5pbSA8IDEpIHZpcy5sb2NrQW5pbSA9IDE7XG4gICAgICB9XG5cbiAgICAgIGxldCBzcHJpdGUgPSB0aGlzLmNoYXNtU3ByaXRlcy5nZXQoY2guaWQpO1xuICAgICAgaWYgKCFzcHJpdGUpIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoMCwgY3ksICdjaGFzbV9yYXZpbmUnKVxuICAgICAgICAgIC5zZXREaXNwbGF5U2l6ZSgzMjQsIDEwOClcbiAgICAgICAgICAuc2V0RGVwdGgoNi4xKTtcbiAgICAgICAgdGhpcy5jaGFzbVNwcml0ZXMuc2V0KGNoLmlkLCBzcHJpdGUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKDAsIGN5KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHZpc3VhbGx5Q2xlYXJlZCA9IGNoLmNsZWFyZWQgJiYgdmlzLmRpc3BsYXlJbnZlc3RlZCA+PSBjaC5jb3N0O1xuICAgICAgc3ByaXRlLnNldEFscGhhKHZpc3VhbGx5Q2xlYXJlZCA/IDAuNTggOiAwLjk2KTtcblxuICAgICAgbGV0IGJhZGdlID0gdGhpcy5jaGFzbUJhZGdlcy5nZXQoY2guaWQpO1xuICAgICAgaWYgKHZpc3VhbGx5Q2xlYXJlZCkge1xuICAgICAgICBpZiAoYmFkZ2UpIGJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qgc2hvd25JbnYgPSBNYXRoLm1pbihjaC5jb3N0LCBNYXRoLmZsb29yKHZpcy5kaXNwbGF5SW52ZXN0ZWQpKTtcbiAgICAgICAgY29uc3QgbGFiZWxUZXh0ID0gYFx1MjZENCBcdTA0MUVcdTA0MTFcdTA0MjBcdTA0MkJcdTA0MTIgXHUyMDIyICR7c2hvd25JbnZ9LyR7Y2guY29zdH0gXHUwNDE0LmA7XG4gICAgICAgIGlmICghYmFkZ2UpIHtcbiAgICAgICAgICBiYWRnZSA9IHRoaXMuYWRkXG4gICAgICAgICAgICAudGV4dCgwLCBjeSAtIDM2LCBsYWJlbFRleHQsIHtcbiAgICAgICAgICAgICAgZm9udEZhbWlseTogJ1N0ZWVsRGlzcGxheSwgRGVqYVZ1IFNhbnMsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgICAgICBjb2xvcjogJyNmZmVkZDUnLFxuICAgICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjN2MyZDEyZjInLFxuICAgICAgICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDIgfSxcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAgIC5zZXREZXB0aCgxMS4yKTtcbiAgICAgICAgICB0aGlzLmNoYXNtQmFkZ2VzLnNldChjaC5pZCwgYmFkZ2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGJhZGdlLnNldFRleHQobGFiZWxUZXh0KS5zZXRQb3NpdGlvbigwLCBjeSAtIDM2KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2hhc21PdmVybGF5cyh0aW1lU2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2hhc21HZnggfHwgIXRoaXMuY2hhc21VbmRlckdmeCkgcmV0dXJuO1xuICAgIHRoaXMuY2hhc21VbmRlckdmeC5jbGVhcigpO1xuICAgIHRoaXMuY2hhc21HZnguY2xlYXIoKTtcbiAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgIGNvbnN0IGJlYWNvblB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGltZVNlYyAqIDYuNSk7XG4gICAgY29uc3Qgc2xvd1B1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGltZVNlYyAqIDIuNCk7XG4gICAgY29uc3QgaGFsZlcgPSAxNTY7XG4gICAgY29uc3QgaGFsZkggPSA0NjtcblxuICAgIGZvciAoY29uc3QgY2ggb2Ygc3QuY2hhc21zKSB7XG4gICAgICBjb25zdCBjeSA9IHRoaXMuZ2V0Q2VsbFkoY2guY2VsbCk7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLmdldE9yQ3JlYXRlQ2hhc21WaXN1YWwoY2guaWQsIGNoLmludmVzdGVkKTtcbiAgICAgIGNvbnN0IHNob3duSW52ID0gTWF0aC5taW4oY2guY29zdCwgdmlzLmRpc3BsYXlJbnZlc3RlZCk7XG4gICAgICBjb25zdCB2aXN1YWxseUNsZWFyZWQgPSBjaC5jbGVhcmVkICYmIHNob3duSW52ID49IGNoLmNvc3Q7XG5cbiAgICAgIC8vID09PSBMQVlFUiBBIChjaGFzbVVuZGVyR2Z4LCBkZXB0aCA1LjkpOiBEZWVwIEFieXNzYWwgUmlmdCBjdXR0aW5nIEJPVEggdHJhY2tzID09PVxuICAgICAgLy8gUGl0Y2gtZGFyayBhYnlzc2FsIHRyZW5jaCBjb21wbGV0ZWx5IHNldmVyaW5nIHRoZSB1bmRlcmx5aW5nIGJvYXJkIHJhaWxzXG4gICAgICB0aGlzLmNoYXNtVW5kZXJHZnguZmlsbFN0eWxlKDB4MDMwNTA4LCAwLjk3KTtcbiAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsUmVjdCgtaGFsZlcgLSAyLCBjeSAtIGhhbGZILCAoaGFsZlcgKyAyKSAqIDIsIGhhbGZIICogMik7XG5cbiAgICAgIC8vIFN0ZXBwZWQgcmVjZWRpbmcgY2xpZmYgZGVwdGggbGVkZ2VzIGluc2lkZSB0aGUgcGl0XG4gICAgICB0aGlzLmNoYXNtVW5kZXJHZnguZmlsbFN0eWxlKDB4MTExODI3LCAwLjg1KTtcbiAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsUmVjdCgtaGFsZlcgKyA0LCBjeSAtIGhhbGZIICsgMywgKGhhbGZXIC0gNCkgKiAyLCAxMSk7XG4gICAgICB0aGlzLmNoYXNtVW5kZXJHZnguZmlsbFJlY3QoLWhhbGZXICsgNCwgY3kgKyBoYWxmSCAtIDE0LCAoaGFsZlcgLSA0KSAqIDIsIDExKTtcbiAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsU3R5bGUoMHgwNzBhMGYsIDAuOTYpO1xuICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxFbGxpcHNlKDAsIGN5ICsgMiwgMjYwLCA2Mik7XG5cbiAgICAgIC8vIEdsb3dpbmcgdG94aWMgLyBpbmR1c3RyaWFsIGdlb3RoZXJtYWwgZmlzc3VyZSBkZWVwIGluIHRoZSBhYnlzc1xuICAgICAgY29uc3QgYWJ5c3NBbHBoYSA9IHZpc3VhbGx5Q2xlYXJlZCA/IDAuMDUgOiAwLjE0ICsgMC4xICogc2xvd1B1bHNlO1xuICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxTdHlsZSgweDY1YTMwZCwgYWJ5c3NBbHBoYSAqIDAuODUpO1xuICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxFbGxpcHNlKC00NCwgY3kgKyA0LCAxMzAsIDM0KTtcbiAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsU3R5bGUoMHhlYTU4MGMsIGFieXNzQWxwaGEpO1xuICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxFbGxpcHNlKDM0LCBjeSAtIDIsIDE0NSwgMzYpO1xuXG4gICAgICAvLyBTZXZlcmVkIHRyYWNrIHJhaWxzICYgamFnZ2VkIGJyb2tlbiBjb25jcmV0ZSBsaXBzIGF0IHRvcCAmIGJvdHRvbSBvZiByaWZ0XG4gICAgICBmb3IgKGNvbnN0IGVkZ2VEaXIgb2YgWy0xLCAxXSkge1xuICAgICAgICBjb25zdCBlZGdlWSA9IGN5ICsgZWRnZURpciAqIGhhbGZIO1xuICAgICAgICAvLyBDb25jcmV0ZSBwYXJhcGV0IGxpcFxuICAgICAgICB0aGlzLmNoYXNtVW5kZXJHZnguZmlsbFN0eWxlKDB4MzM0MTU1LCAwLjk2KTtcbiAgICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxSZWN0KC1oYWxmVywgZWRnZVkgLSA1LCBoYWxmVyAqIDIsIDEwKTtcbiAgICAgICAgLy8gRGlhZ29uYWwgeWVsbG93LWJsYWNrIGluZHVzdHJpYWwgaGF6YXJkIHN0cmlwZXMgYWxvbmcgYm90aCBjaGFzbSBsaXBzXG4gICAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsU3R5bGUoMHhmNTllMGIsIHZpc3VhbGx5Q2xlYXJlZCA/IDAuMzIgOiAwLjg4KTtcbiAgICAgICAgZm9yIChsZXQgc3ggPSAtaGFsZlcgKyA2OyBzeCA8IGhhbGZXIC0gMTQ7IHN4ICs9IDIyKSB7XG4gICAgICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmZpbGxSZWN0KHN4LCBlZGdlWSAtIDQsIDExLCA4KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBTZXZlcmVkIG1ldGFsIHRyYWNrIHJhaWxzIGp1dHRpbmcgb3V0IGludG8gdGhlIGFieXNzIG9uIExlZnQgJiBSaWdodCB0cmFja3NcbiAgICAgICAgaWYgKCF2aXN1YWxseUNsZWFyZWQpIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IGx4IG9mIFstTEFORV9PRkZTRVRfWCwgTEFORV9PRkZTRVRfWF0pIHtcbiAgICAgICAgICAgIGZvciAoY29uc3QgcmFpbE9mZiBvZiBbLTI0LCAyMF0pIHtcbiAgICAgICAgICAgICAgY29uc3QgcnggPSBseCArIHJhaWxPZmY7XG4gICAgICAgICAgICAgIHRoaXMuY2hhc21VbmRlckdmeC5maWxsU3R5bGUoMHg2NDc0OGIsIDAuOTUpO1xuICAgICAgICAgICAgICB0aGlzLmNoYXNtVW5kZXJHZnguZmlsbFJlY3QocngsIGVkZ2VZIC0gZWRnZURpciAqIDEyLCA1LCAxNCk7XG4gICAgICAgICAgICAgIC8vIEJlbnQgdHdpc3RlZCByZWJhciB0aXAgb3ZlcmhhbmdpbmcgdGhlIHZvaWRcbiAgICAgICAgICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmxpbmVTdHlsZSgyLCAweDk0YTNiOCwgMC45KTtcbiAgICAgICAgICAgICAgdGhpcy5jaGFzbVVuZGVyR2Z4LmxpbmVCZXR3ZWVuKFxuICAgICAgICAgICAgICAgIHJ4ICsgMixcbiAgICAgICAgICAgICAgICBlZGdlWSAtIGVkZ2VEaXIgKiAxMCxcbiAgICAgICAgICAgICAgICByeCArIChyYWlsT2ZmIDwgMCA/IC00IDogNiksXG4gICAgICAgICAgICAgICAgZWRnZVkgLSBlZGdlRGlyICogMjBcbiAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gPT09IExBWUVSIEIgKGNoYXNtR2Z4LCBkZXB0aCA2LjYpOiBQcm9ncmVzc2l2ZSBCcmlkZ2UgRGVjayBCYXlzLCBXZWxkaW5nICYgQmVhY29ucyA9PT1cbiAgICAgIGNvbnN0IHNlZ0NvdW50ID0gTWF0aC5tYXgoMSwgY2guY29zdCk7XG4gICAgICBjb25zdCBicmlkZ2VUb3AgPSBjeSAtIDQyO1xuICAgICAgY29uc3QgYnJpZGdlQm90ID0gY3kgKyA0MjtcbiAgICAgIGNvbnN0IHNlZ0ggPSAoYnJpZGdlQm90IC0gYnJpZGdlVG9wKSAvIHNlZ0NvdW50O1xuXG4gICAgICBpZiAodmlzdWFsbHlDbGVhcmVkKSB7XG4gICAgICAgIC8vIENvbXBsZXRlZCBoZWF2eSByZWluZm9yY2VkIHN0ZWVsIGJyaWRnZSBzcGFubmluZyBib3RoIHRyYWNrc1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweDFlMjkzYiwgMC45KTtcbiAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsUm91bmRlZFJlY3QoLTE0NCwgYnJpZGdlVG9wLCAyODgsIGJyaWRnZUJvdCAtIGJyaWRnZVRvcCwgNCk7XG5cbiAgICAgICAgLy8gUmVzdG9yZWQgY29udGludW91cyB0d2luIHN0ZWVsIHRyYWNrIHJhaWxzIGFjcm9zcyBib3RoIGxhbmVzXG4gICAgICAgIGZvciAoY29uc3QgbHggb2YgWy1MQU5FX09GRlNFVF9YLCBMQU5FX09GRlNFVF9YXSkge1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFN0eWxlKDB4MzM0MTU1LCAwLjk1KTtcbiAgICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxSZWN0KGx4IC0gMzIsIGJyaWRnZVRvcCwgNjQsIGJyaWRnZUJvdCAtIGJyaWRnZVRvcCk7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsU3R5bGUoMHg5NGEzYjgsIDAuOTUpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJlY3QobHggLSAyNiwgYnJpZGdlVG9wLCA2LCBicmlkZ2VCb3QgLSBicmlkZ2VUb3ApO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJlY3QobHggKyAyMCwgYnJpZGdlVG9wLCA2LCBicmlkZ2VCb3QgLSBicmlkZ2VUb3ApO1xuICAgICAgICAgIC8vIENyb3NzLXRpZXMgYWxvbmcgdHJhY2sgZGVja1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZVN0eWxlKDIsIDB4NDc1NTY5LCAwLjg1KTtcbiAgICAgICAgICBmb3IgKGxldCB0eSA9IGJyaWRnZVRvcCArIDg7IHR5IDwgYnJpZGdlQm90IC0gNDsgdHkgKz0gMTIpIHtcbiAgICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4obHggLSAyNCwgdHksIGx4ICsgMjQsIHR5KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBPdXRlciBzdHJ1Y3R1cmFsIHN0ZWVsIHNpZGUtZ2lyZGVycyAmIGNyb3NzLWJyYWNpbmcgdHJ1c3Nlc1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweDQ3NTU2OSwgMC45NSk7XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJlY3QoLTE0NCwgYnJpZGdlVG9wLCAxNCwgYnJpZGdlQm90IC0gYnJpZGdlVG9wKTtcbiAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsUmVjdCgxMzAsIGJyaWRnZVRvcCwgMTQsIGJyaWRnZUJvdCAtIGJyaWRnZVRvcCk7XG4gICAgICAgIHRoaXMuY2hhc21HZngubGluZVN0eWxlKDIsIDB4OTRhM2I4LCAwLjY1KTtcbiAgICAgICAgZm9yIChsZXQgdHkgPSBicmlkZ2VUb3AgKyA0OyB0eSA8IGJyaWRnZUJvdCAtIDEyOyB0eSArPSAxOCkge1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4oLTE0MiwgdHksIC0xMzIsIHR5ICsgMTQpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4oLTEzMiwgdHksIC0xNDIsIHR5ICsgMTQpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4oMTMyLCB0eSwgMTQyLCB0eSArIDE0KTtcbiAgICAgICAgICB0aGlzLmNoYXNtR2Z4LmxpbmVCZXR3ZWVuKDE0MiwgdHksIDEzMiwgdHkgKyAxNCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBIeWRyYXVsaWMgcHlsb24gbG9jayBjbGFtcHMgb24gNCBjb3JuZXJzXG4gICAgICAgIGNvbnN0IGxvY2tTbGlkZSA9IDEgLSB2aXMubG9ja0FuaW07XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFN0eWxlKDB4MjJjNTVlLCAwLjg1KTtcbiAgICAgICAgZm9yIChjb25zdCBzeCBvZiBbLTEsIDFdKSB7XG4gICAgICAgICAgZm9yIChjb25zdCBzeSBvZiBbLTEsIDFdKSB7XG4gICAgICAgICAgICBjb25zdCBjeCA9IHN4ICogKDE0MiArIGxvY2tTbGlkZSAqIDE0KTtcbiAgICAgICAgICAgIGNvbnN0IHB5ID0gY3kgKyBzeSAqIDM2O1xuICAgICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsUm91bmRlZFJlY3QoY3ggLSA4LCBweSAtIDUsIDE2LCAxMCwgMik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ29tcGxldGlvbiBsb2NrLWluIGVuZXJneSBmbGFzaCBhY3Jvc3MgdGhlIGVudGlyZSBicmlkZ2VcbiAgICAgICAgaWYgKHZpcy5jb21wbGV0ZUZsYXNoID4gMCkge1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFN0eWxlKDB4NGFkZTgwLCAwLjM4ICogdmlzLmNvbXBsZXRlRmxhc2gpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJvdW5kZWRSZWN0KC0xNDYsIGJyaWRnZVRvcCAtIDIsIDI5MiwgYnJpZGdlQm90IC0gYnJpZGdlVG9wICsgNCwgNSk7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5saW5lU3R5bGUoMy41LCAweGJiZjdkMCwgMC45NSAqIHZpcy5jb21wbGV0ZUZsYXNoKTtcbiAgICAgICAgICB0aGlzLmNoYXNtR2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xNDYsIGJyaWRnZVRvcCAtIDIsIDI5MiwgYnJpZGdlQm90IC0gYnJpZGdlVG9wICsgNCwgNSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBHcmVlbiBjbGVhcmFuY2UgZnJhbWUgJiBzdGVhZHkgcHVsc2luZyBlbWVyYWxkIGJlYWNvbnNcbiAgICAgICAgdGhpcy5jaGFzbUdmeC5saW5lU3R5bGUoMiwgMHgyMmM1NWUsIDAuNyk7XG4gICAgICAgIHRoaXMuY2hhc21HZnguc3Ryb2tlUm91bmRlZFJlY3QoLTE0NCwgYnJpZGdlVG9wLCAyODgsIGJyaWRnZUJvdCAtIGJyaWRnZVRvcCwgNCk7XG4gICAgICAgIGZvciAoY29uc3QgYnggb2YgWy0xNDgsIDE0OF0pIHtcbiAgICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweDIyYzU1ZSwgMC4zMiArIDAuMzUgKiBiZWFjb25QdWxzZSk7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsQ2lyY2xlKGJ4LCBjeSwgOSk7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsU3R5bGUoMHhiYmY3ZDAsIDAuOTUpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbENpcmNsZShieCwgY3ksIDMuNSk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFVuY2xlYXJlZCBjaGFzbTogZHJhdyBwcm9ncmVzc2l2ZSBicmlkZ2UgYmF5cyBmcm9tIHNvdXRoIGxpcCAoQmFzZSBzaWRlKSBub3J0aHdhcmRcbiAgICAgIGZvciAobGV0IHNlZyA9IDA7IHNlZyA8IHNlZ0NvdW50OyBzZWcrKykge1xuICAgICAgICBjb25zdCBiYXlCb3QgPSBicmlkZ2VCb3QgLSBzZWcgKiBzZWdIO1xuICAgICAgICBjb25zdCBiYXlUb3AgPSBiYXlCb3QgLSBzZWdIO1xuICAgICAgICBjb25zdCBidWlsdCA9IHNlZyA8IHNob3duSW52O1xuXG4gICAgICAgIGlmIChidWlsdCkge1xuICAgICAgICAgIC8vIFNvbGlkIHJpdmV0ZWQgc3RlZWwgYnJpZGdlIGRlY2sgYmF5XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsU3R5bGUoMHgzMzQxNTUsIDAuOTQpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJlY3QoLTEzOCwgYmF5VG9wICsgMSwgMjc2LCBzZWdIIC0gMik7XG4gICAgICAgICAgLy8gV2FybSBmcmVzaGx5LXdlbGRlZCBhbWJlciBzdGVlbCBnaXJkZXJzICYgcml2ZXRzXG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5saW5lU3R5bGUoMiwgMHhmYmJmMjQsIDAuOSk7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5zdHJva2VSZWN0KC0xMzgsIGJheVRvcCArIDEsIDI3Niwgc2VnSCAtIDIpO1xuICAgICAgICAgIC8vIFJlc3RvcmVkIHRyYWNrIHJhaWxzIGluc2lkZSB0aGlzIGNvbXBsZXRlZCBiYXlcbiAgICAgICAgICBmb3IgKGNvbnN0IGx4IG9mIFstTEFORV9PRkZTRVRfWCwgTEFORV9PRkZTRVRfWF0pIHtcbiAgICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFN0eWxlKDB4OTRhM2I4LCAwLjk1KTtcbiAgICAgICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFJlY3QobHggLSAyNiwgYmF5VG9wICsgMSwgNiwgc2VnSCAtIDIpO1xuICAgICAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsUmVjdChseCArIDIwLCBiYXlUb3AgKyAxLCA2LCBzZWdIIC0gMik7XG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIENyb3NzLWJyYWNpbmcgc3RydXRzXG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5saW5lU3R5bGUoMS42LCAweGY1OWUwYiwgMC43Mik7XG4gICAgICAgICAgdGhpcy5jaGFzbUdmeC5saW5lQmV0d2VlbigtMTM0LCBiYXlUb3AgKyAzLCAtOTYsIGJheUJvdCAtIDMpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4oLTk2LCBiYXlUb3AgKyAzLCAtMTM0LCBiYXlCb3QgLSAzKTtcbiAgICAgICAgICB0aGlzLmNoYXNtR2Z4LmxpbmVCZXR3ZWVuKDk2LCBiYXlUb3AgKyAzLCAxMzQsIGJheUJvdCAtIDMpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZUJldHdlZW4oMTM0LCBiYXlUb3AgKyAzLCA5NiwgYmF5Qm90IC0gMyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gVW5idWlsdCBibHVlcHJpbnQgc2xvdCBndWlkZXMgc28gcGxheWVyIHNlZXMgcmVtYWluaW5nIGJheXMgY2xlYXJseVxuICAgICAgICAgIHRoaXMuY2hhc21HZngubGluZVN0eWxlKDEuMiwgMHhmOTczMTYsIDAuMjggKyAwLjE0ICogYmVhY29uUHVsc2UpO1xuICAgICAgICAgIHRoaXMuY2hhc21HZnguc3Ryb2tlUmVjdCgtMTM0LCBiYXlUb3AgKyAyLCAyNjgsIHNlZ0ggLSA0KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBBY3RpdmUgd2VsZGluZyBhcmMgc3RhcmJ1cnN0IHdoZW4gYSBicmlkZ2UgYmVhbSBqdXN0IHNsYW1tZWQgaW5cbiAgICAgIGlmICh2aXMud2VsZEZsYXNoID4gMCkge1xuICAgICAgICBjb25zdCB3ZiA9IHZpcy53ZWxkRmxhc2g7XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbFN0eWxlKDB4ZmVmMDhhLCAwLjU1ICogd2YpO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxFbGxpcHNlKDAsIHZpcy53ZWxkWSwgMjYwICogd2YsIDE4ICogd2YpO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweGZmZmZmZiwgMC45ICogd2YpO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxDaXJjbGUoLUxBTkVfT0ZGU0VUX1gsIHZpcy53ZWxkWSwgMTAgKiB3Zik7XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbENpcmNsZShMQU5FX09GRlNFVF9YLCB2aXMud2VsZFksIDEwICogd2YpO1xuICAgICAgfVxuXG4gICAgICAvLyBPdXRlciBoYXphcmQgd2FybmluZyBib3JkZXJcbiAgICAgIHRoaXMuY2hhc21HZngubGluZVN0eWxlKDIuOCwgMHhmOTczMTYsIDAuNzIgKyAwLjI1ICogYmVhY29uUHVsc2UpO1xuICAgICAgdGhpcy5jaGFzbUdmeC5zdHJva2VSb3VuZGVkUmVjdCgtaGFsZlcsIGN5IC0gaGFsZkgsIGhhbGZXICogMiwgaGFsZkggKiAyLCA1KTtcblxuICAgICAgLy8gTGVmdCAmIHJpZ2h0IGFsdGVybmF0aW5nIGluZHVzdHJpYWwgcmVkL2FtYmVyIHN0cm9iZSBiZWFjb25zXG4gICAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy0xLCAxXSkge1xuICAgICAgICBjb25zdCBieCA9IHNpZGUgKiAoaGFsZlcgLSAyKTtcbiAgICAgICAgY29uc3QgYWx0UHVsc2UgPSBzaWRlIDwgMCA/IGJlYWNvblB1bHNlIDogMSAtIGJlYWNvblB1bHNlO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweDFjMTkxNywgMC45Nik7XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbENpcmNsZShieCwgY3ksIDkpO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxTdHlsZSgweGVmNDQ0NCwgMC4yNSArIDAuNTggKiBhbHRQdWxzZSk7XG4gICAgICAgIHRoaXMuY2hhc21HZnguZmlsbENpcmNsZShieCwgY3ksIDE1ICsgYWx0UHVsc2UgKiA2KTtcbiAgICAgICAgdGhpcy5jaGFzbUdmeC5maWxsU3R5bGUoMHhmZWYwOGEsIDAuNTUgKyAwLjQ1ICogYWx0UHVsc2UpO1xuICAgICAgICB0aGlzLmNoYXNtR2Z4LmZpbGxDaXJjbGUoYngsIGN5LCA0LjIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1JvY2tldFNpbG9WZngodGltZVNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbG9WZnhHZngpIHJldHVybjtcbiAgICBjb25zdCBnID0gdGhpcy5zaWxvVmZ4R2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGU7XG4gICAgY29uc3Qgc2lsb1kgPSB0aGlzLmdldENlbGxZKDIwKTtcbiAgICBjb25zdCBmdWVsID0gc3Qucm9ja2V0RnVlbDtcbiAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRpbWVTZWMgKiA0LjIpO1xuICAgIGNvbnN0IGZhc3RQdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRpbWVTZWMgKiA5KTtcbiAgICBjb25zdCBwb3dlclBhdXNlZCA9IHN0LmJhc2VQb3MgPT09IDIwICYmIHN0LnBvd2VyIDwgNDtcblxuICAgIC8vIDQgRnVlbGluZyB1bWJpbGljYWwgcGlwZXMgZmVlZGluZyBpbnRvIHRoZSBTaWxvIHBpdCAodG9wLWxlZnQsIHRvcC1yaWdodCwgYm90dG9tLWxlZnQsIGJvdHRvbS1yaWdodClcbiAgICBjb25zdCBwaXBlQW5jaG9yczogW251bWJlciwgbnVtYmVyXVtdID0gW1xuICAgICAgWy0xMjgsIHNpbG9ZIC0gNDZdLFxuICAgICAgWzEyOCwgc2lsb1kgLSA0Nl0sXG4gICAgICBbLTEyOCwgc2lsb1kgKyA0OF0sXG4gICAgICBbMTI4LCBzaWxvWSArIDQ4XSxcbiAgICBdO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBST0NLRVRfRlVFTF9UQVJHRVQ7IGkrKykge1xuICAgICAgY29uc3QgW3B4LCBweV0gPSBwaXBlQW5jaG9yc1tpXTtcbiAgICAgIGNvbnN0IGxpdCA9IGkgPCBmdWVsO1xuICAgICAgY29uc3QgbWlkWCA9IHB4ICogMC40NTtcbiAgICAgIGNvbnN0IG1pZFkgPSBzaWxvWSArIChweSAtIHNpbG9ZKSAqIDAuNDU7XG5cbiAgICAgIC8vIFBpcGUgY2FzaW5nXG4gICAgICBnLmxpbmVTdHlsZSg3LCAweDFlMjkzYiwgMC44OCk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHB4LCBweSwgbWlkWCwgbWlkWSk7XG4gICAgICBnLmxpbmVTdHlsZSgzLjUsIGxpdCA/IDB4MjJjNTVlIDogMHg0NzU1NjksIGxpdCA/IDAuOSA6IDAuNik7XG4gICAgICBnLmxpbmVCZXR3ZWVuKHB4LCBweSwgbWlkWCwgbWlkWSk7XG5cbiAgICAgIC8vIEFuaW1hdGVkIGZsb3dpbmcgZnVlbCBwdWxzZSB0cmF2ZWxpbmcgYWxvbmcgbGl0IGNvbmR1aXQgaW50byB0aGUgc2lsb1xuICAgICAgaWYgKGxpdCkge1xuICAgICAgICBjb25zdCBmbG93VCA9ICh0aW1lU2VjICogMS4xICsgaSAqIDAuMjUpICUgMTtcbiAgICAgICAgY29uc3QgZnggPSBQaGFzZXIuTWF0aC5MaW5lYXIocHgsIG1pZFgsIGZsb3dUKTtcbiAgICAgICAgY29uc3QgZnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocHksIG1pZFksIGZsb3dUKTtcbiAgICAgICAgZy5maWxsU3R5bGUoMHg0YWRlODAsIDAuOSk7XG4gICAgICAgIGcuZmlsbENpcmNsZShmeCwgZnksIDQuNSk7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4YmJmN2QwLCAwLjk1KTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKGZ4LCBmeSwgMi4yKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ29uZHVpdCBtYW5pZm9sZCBub2RlXG4gICAgICBnLmZpbGxTdHlsZSgweDBmMTcyYSwgMC45NSk7XG4gICAgICBnLmZpbGxDaXJjbGUocHgsIHB5LCA4KTtcbiAgICAgIGcuZmlsbFN0eWxlKGxpdCA/IDB4MjJjNTVlIDogMHg2NDc0OGIsIGxpdCA/IDAuODUgKyAwLjE1ICogcHVsc2UgOiAwLjU1KTtcbiAgICAgIGcuZmlsbENpcmNsZShweCwgcHksIDQuNSk7XG4gICAgfVxuXG4gICAgLy8gQ2VudHJhbCBTaWxvIEZ1ZWwgQ2hhcmdlIFJpbmcgKDQgcXVhZHJhbnRzIGxpZ2h0aW5nIHVwIGFzIGZ1ZWwgcHJvZ3Jlc3NlcyAwLzQgLT4gNC80KVxuICAgIGNvbnN0IHJpbmdSID0gNTQ7XG4gICAgZy5saW5lU3R5bGUoNSwgMHgxZTI5M2IsIDAuNzIpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKDAsIHNpbG9ZLCByaW5nUik7XG5cbiAgICBmb3IgKGxldCBzZWcgPSAwOyBzZWcgPCBST0NLRVRfRlVFTF9UQVJHRVQ7IHNlZysrKSB7XG4gICAgICBjb25zdCBzdGFydEEgPSAtTWF0aC5QSSAqIDAuNSArIHNlZyAqIChNYXRoLlBJICogMC41KSArIDAuMTI7XG4gICAgICBjb25zdCBlbmRBID0gc3RhcnRBICsgTWF0aC5QSSAqIDAuNSAtIDAuMjQ7XG4gICAgICBjb25zdCBsaXQgPSBzZWcgPCBmdWVsO1xuICAgICAgaWYgKGxpdCkge1xuICAgICAgICBjb25zdCBpc0ZyZXNoID0gc2VnID09PSB0aGlzLnNpbG9MYXN0RnVlbGVkSWR4ICYmIHRoaXMuc2lsb0Z1ZWxGbGFzaFRpbWVyID4gMDtcbiAgICAgICAgY29uc3QgZnJlc2hSYXRpbyA9IGlzRnJlc2ggPyB0aGlzLnNpbG9GdWVsRmxhc2hUaW1lciAvIDAuODUgOiAwO1xuICAgICAgICBjb25zdCBzZWdDb2wgPSBmdWVsID49IFJPQ0tFVF9GVUVMX1RBUkdFVCA/IDB4ZmJiZjI0IDogMHgyMmM1NWU7XG4gICAgICAgIGcubGluZVN0eWxlKDggKyBmcmVzaFJhdGlvICogMTAsIGlzRnJlc2ggPyAweGZlZjA4YSA6IHNlZ0NvbCwgMC4yOCArIDAuMTggKiBwdWxzZSArIGZyZXNoUmF0aW8gKiAwLjQ1KTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5hcmMoMCwgc2lsb1ksIHJpbmdSICsgZnJlc2hSYXRpbyAqIDQsIHN0YXJ0QSwgZW5kQSwgZmFsc2UpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgICBnLmxpbmVTdHlsZSg0ICsgZnJlc2hSYXRpbyAqIDMsIGlzRnJlc2ggPyAweGZmZmZmZiA6IGZ1ZWwgPj0gUk9DS0VUX0ZVRUxfVEFSR0VUID8gMHhmZWYwOGEgOiAweDRhZGU4MCwgMC45NSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcuYXJjKDAsIHNpbG9ZLCByaW5nUiwgc3RhcnRBLCBlbmRBLCBmYWxzZSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNpbG8gY29yZSBnbG93ICYgaWduaXRpb24gcmVhZGluZXNzIGF1cmFcbiAgICBpZiAoZnVlbCA+IDApIHtcbiAgICAgIGNvbnN0IHJlYWR5ID0gZnVlbCA+PSBST0NLRVRfRlVFTF9UQVJHRVQgJiYgc3QucG93ZXIgPj0gNDtcbiAgICAgIGNvbnN0IGdsb3dDb2wgPSByZWFkeSA/IDB4ZjU5ZTBiIDogMHgyMmM1NWU7XG4gICAgICBjb25zdCBnbG93QWxwaGEgPSAoMC4xMiArIDAuMDggKiBmdWVsKSAqICgwLjc1ICsgMC4yNSAqIHB1bHNlKTtcbiAgICAgIGcuZmlsbFN0eWxlKGdsb3dDb2wsIGdsb3dBbHBoYSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMCwgc2lsb1ksIDMyICsgZnVlbCAqIDYpO1xuICAgICAgaWYgKHJlYWR5KSB7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNSwgMHhmZWYwOGEsIDAuNjUgKyAwLjM1ICogZmFzdFB1bHNlKTtcbiAgICAgICAgZy5zdHJva2VDaXJjbGUoMCwgc2lsb1ksIDY0ICsgZmFzdFB1bHNlICogNik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUG93ZXItbG93IHBhdXNlIHdhcm5pbmcgc3Ryb2JlcyB3aGVuIEJhc2UgaXMgYXQgU2lsbyB3aXRoIFBvd2VyIDwgNFxuICAgIGlmIChwb3dlclBhdXNlZCkge1xuICAgICAgZy5saW5lU3R5bGUoMywgMHhmOTczMTYsIDAuNSArIDAuNDUgKiBmYXN0UHVsc2UpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoMCwgc2lsb1ksIDY4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVtaXRQYXJ0aWNsZXMoXG4gICAga2luZDogVmZ4UGFydGljbGVbJ2tpbmQnXSxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGNvdW50OiBudW1iZXIsXG4gICAgb3B0czoge1xuICAgICAgY29sb3I6IG51bWJlcjtcbiAgICAgIHNwZWVkTWluPzogbnVtYmVyO1xuICAgICAgc3BlZWRNYXg/OiBudW1iZXI7XG4gICAgICBzaXplTWluPzogbnVtYmVyO1xuICAgICAgc2l6ZU1heD86IG51bWJlcjtcbiAgICAgIGdyb3c/OiBudW1iZXI7XG4gICAgICBsaWZlTWluPzogbnVtYmVyO1xuICAgICAgbGlmZU1heD86IG51bWJlcjtcbiAgICAgIGFuZ2xlTWluPzogbnVtYmVyO1xuICAgICAgYW5nbGVNYXg/OiBudW1iZXI7XG4gICAgICBkcmFnPzogbnVtYmVyO1xuICAgICAgYWxwaGE/OiBudW1iZXI7XG4gICAgfVxuICApOiB2b2lkIHtcbiAgICBjb25zdCBzcGVlZE1pbiA9IG9wdHMuc3BlZWRNaW4gPz8gMzA7XG4gICAgY29uc3Qgc3BlZWRNYXggPSBvcHRzLnNwZWVkTWF4ID8/IDExMDtcbiAgICBjb25zdCBzaXplTWluID0gb3B0cy5zaXplTWluID8/IDM7XG4gICAgY29uc3Qgc2l6ZU1heCA9IG9wdHMuc2l6ZU1heCA/PyA3O1xuICAgIGNvbnN0IGxpZmVNaW4gPSBvcHRzLmxpZmVNaW4gPz8gMC4zO1xuICAgIGNvbnN0IGxpZmVNYXggPSBvcHRzLmxpZmVNYXggPz8gMC42NTtcbiAgICBjb25zdCBhbmdsZU1pbiA9IG9wdHMuYW5nbGVNaW4gPz8gMDtcbiAgICBjb25zdCBhbmdsZU1heCA9IG9wdHMuYW5nbGVNYXggPz8gTWF0aC5QSSAqIDI7XG4gICAgY29uc3QgZ3JvdyA9IG9wdHMuZ3JvdyA/PyAwO1xuICAgIGNvbnN0IGRyYWcgPSBvcHRzLmRyYWcgPz8gMC45MjtcbiAgICBjb25zdCBhbHBoYSA9IG9wdHMuYWxwaGEgPz8gMC45O1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBpZiAodGhpcy5wYXJ0aWNsZXMubGVuZ3RoID4gMjYwKSB0aGlzLnBhcnRpY2xlcy5zaGlmdCgpO1xuICAgICAgY29uc3QgYW5nbGUgPSBhbmdsZU1pbiArIE1hdGgucmFuZG9tKCkgKiAoYW5nbGVNYXggLSBhbmdsZU1pbik7XG4gICAgICBjb25zdCBzcGVlZCA9IHNwZWVkTWluICsgTWF0aC5yYW5kb20oKSAqIChzcGVlZE1heCAtIHNwZWVkTWluKTtcbiAgICAgIGNvbnN0IG1heExpZmUgPSBsaWZlTWluICsgTWF0aC5yYW5kb20oKSAqIChsaWZlTWF4IC0gbGlmZU1pbik7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAga2luZCxcbiAgICAgICAgeDogeCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDgsXG4gICAgICAgIHk6IHkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA4LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nbGUpICogc3BlZWQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmdsZSkgKiBzcGVlZCxcbiAgICAgICAgc2l6ZTogc2l6ZU1pbiArIE1hdGgucmFuZG9tKCkgKiAoc2l6ZU1heCAtIHNpemVNaW4pLFxuICAgICAgICBncm93LFxuICAgICAgICBjb2xvcjogb3B0cy5jb2xvcixcbiAgICAgICAgYWxwaGEsXG4gICAgICAgIGxpZmU6IG1heExpZmUsXG4gICAgICAgIG1heExpZmUsXG4gICAgICAgIGRyYWcsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRWxlY3RyaWNBcmMoeDE6IG51bWJlciwgeTE6IG51bWJlciwgeDI6IG51bWJlciwgeTI6IG51bWJlciwgY29sb3I6IG51bWJlciwgd2lkdGggPSAyLjQpOiB2b2lkIHtcbiAgICBjb25zdCBzZWdzID0gNjtcbiAgICBjb25zdCBwdHM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdID0gW3sgeDogeDEsIHk6IHkxIH1dO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgc2VnczsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIHNlZ3M7XG4gICAgICBjb25zdCBqaXR0ZXIgPSAxNDtcbiAgICAgIHB0cy5wdXNoKHtcbiAgICAgICAgeDogUGhhc2VyLk1hdGguTGluZWFyKHgxLCB4MiwgdCkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiBqaXR0ZXIsXG4gICAgICAgIHk6IFBoYXNlci5NYXRoLkxpbmVhcih5MSwgeTIsIHQpICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogaml0dGVyLFxuICAgICAgfSk7XG4gICAgfVxuICAgIHB0cy5wdXNoKHsgeDogeDIsIHk6IHkyIH0pO1xuICAgIHRoaXMuYXJjcy5wdXNoKHsgcG9pbnRzOiBwdHMsIGNvbG9yLCB3aWR0aCwgbGlmZTogMC4yNCwgbWF4TGlmZTogMC4yNCB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25EZWNhbChraW5kOiAnc2NvcmNoJyB8ICdhY2lkJywgeDogbnVtYmVyLCB5OiBudW1iZXIsIHJhZGl1czogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZGVjYWxzLmxlbmd0aCA+IDE4KSB0aGlzLmRlY2Fscy5zaGlmdCgpO1xuICAgIHRoaXMuZGVjYWxzLnB1c2goeyBraW5kLCB4LCB5LCByYWRpdXMsIGxpZmU6IDUuNSwgbWF4TGlmZTogNS41IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmbGFzaEJhc2VEYW1hZ2UoKTogdm9pZCB7XG4gICAgdGhpcy5iYXNlSGl0Rmxhc2hUaW1lciA9IDAuMjI7XG4gICAgdGhpcy5iYXNlQ3Jhd2xlclNwcml0ZS5zZXRUaW50KDB4ZmY2YjZiKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLmJhc2VDb250YWluZXIsXG4gICAgICB4OiA3LFxuICAgICAgZHVyYXRpb246IDQ1LFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIHJlcGVhdDogMixcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuYmFzZUNvbnRhaW5lcikgdGhpcy5iYXNlQ29udGFpbmVyLnggPSAwO1xuICAgICAgfSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25BY2lkUHJvamVjdGlsZSh4MTogbnVtYmVyLCB5MTogbnVtYmVyLCB4MjogbnVtYmVyLCB5MjogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gTXV6emxlIGFjaWQgYnVyc3QgYXQgXHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDNBXHUwNDMwIHBvc2l0aW9uXG4gICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIHgxLCB5MSwgOCwge1xuICAgICAgY29sb3I6IDB4YmVmMjY0LFxuICAgICAgc3BlZWRNaW46IDIyLFxuICAgICAgc3BlZWRNYXg6IDc1LFxuICAgICAgc2l6ZU1pbjogMi41LFxuICAgICAgc2l6ZU1heDogNS41LFxuICAgICAgbGlmZU1pbjogMC4xNixcbiAgICAgIGxpZmVNYXg6IDAuMyxcbiAgICB9KTtcblxuICAgIGNvbnN0IGdsb2IgPSB0aGlzLmFkZC5jb250YWluZXIoeDEsIHkxKS5zZXREZXB0aCgxNyk7XG4gICAgY29uc3QgaGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxNiwgMHg2NWEzMGQsIDAuMzUpO1xuICAgIGNvbnN0IG91dGVyID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDEwLCAweDg0Y2MxNiwgMC43OCk7XG4gICAgY29uc3QgaW5uZXIgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgNS41LCAweGVjZmNjYiwgMC45OCk7XG4gICAgZ2xvYi5hZGQoW2hhbG8sIG91dGVyLCBpbm5lcl0pO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGdsb2IsXG4gICAgICB4OiB4MixcbiAgICAgIHk6IHkyLFxuICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VJbicsXG4gICAgICBvblVwZGF0ZTogKCkgPT4ge1xuICAgICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IDAuNzUpIHtcbiAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Nwb3JlJywgZ2xvYi54LCBnbG9iLnksIDEsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGEzZTYzNSxcbiAgICAgICAgICAgIHNwZWVkTWluOiAxMCxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAzMixcbiAgICAgICAgICAgIHNpemVNaW46IDMsXG4gICAgICAgICAgICBzaXplTWF4OiA2LFxuICAgICAgICAgICAgbGlmZU1pbjogMC4xOCxcbiAgICAgICAgICAgIGxpZmVNYXg6IDAuMzIsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIGdsb2IuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKHgyLCB5MiwgMHg4NGNjMTYsIDUyKTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIHgyLCB5MiwgMTYsIHtcbiAgICAgICAgICBjb2xvcjogMHhhM2U2MzUsXG4gICAgICAgICAgc3BlZWRNaW46IDQwLFxuICAgICAgICAgIHNwZWVkTWF4OiAxMzUsXG4gICAgICAgICAgc2l6ZU1pbjogMy41LFxuICAgICAgICAgIHNpemVNYXg6IDcuNSxcbiAgICAgICAgICBsaWZlTWluOiAwLjI1LFxuICAgICAgICAgIGxpZmVNYXg6IDAuNTUsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNwYXduRGVjYWwoJ2FjaWQnLCB4MiwgeTIsIDI0KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmx5aW5nUGFydFRva2VucyhcbiAgICBmcm9tWDogbnVtYmVyLFxuICAgIGZyb21ZOiBudW1iZXIsXG4gICAgY291bnQ6IG51bWJlcixcbiAgICBtb2RlOiAnZGljZScgfCAnZGlzbWFudGxlJyB8ICdjaGFzbScsXG4gICAgdGFyZ2V0WD86IG51bWJlcixcbiAgICB0YXJnZXRZPzogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG4gPSBNYXRoLm1heCgxLCBNYXRoLm1pbig0LCBjb3VudCkpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbjsgaSsrKSB7XG4gICAgICBjb25zdCBkZWxheSA9IGkgKiA5MDtcbiAgICAgIGNvbnN0IHNwcmVhZCA9IChpIC0gKG4gLSAxKSAqIDAuNSkgKiAzNDtcbiAgICAgIGNvbnN0IHN4ID0gZnJvbVggKyAobW9kZSA9PT0gJ2Rpc21hbnRsZScgPyAoaSAlIDIgPT09IDAgPyAtNzggOiA3OCkgOiBzcHJlYWQgKiAwLjQpO1xuICAgICAgY29uc3Qgc3kgPSBmcm9tWSArIChtb2RlID09PSAnZGlzbWFudGxlJyA/IC02IDogLTE0KTtcblxuICAgICAgY29uc3QgdG9rID0gdGhpcy5hZGQuaW1hZ2Uoc3gsIHN5LCAncGFydF90b2tlbicpLnNldFNjYWxlKDAuMDgpLnNldERlcHRoKDIwLjUpLnNldEFscGhhKDApO1xuICAgICAgY29uc3QgZGVzdFggPVxuICAgICAgICB0YXJnZXRYICE9PSB1bmRlZmluZWRcbiAgICAgICAgICA/IHRhcmdldFggKyBzcHJlYWQgKiAwLjVcbiAgICAgICAgICA6IG1vZGUgPT09ICdkaXNtYW50bGUnXG4gICAgICAgICAgPyBzeCArIChpICUgMiA9PT0gMCA/IC01NSA6IDU1KVxuICAgICAgICAgIDogZnJvbVggLSAxODUgKyBzcHJlYWQgKiAwLjM1O1xuICAgICAgY29uc3QgZGVzdFkgPVxuICAgICAgICB0YXJnZXRZICE9PSB1bmRlZmluZWRcbiAgICAgICAgICA/IHRhcmdldFlcbiAgICAgICAgICA6IG1vZGUgPT09ICdkaXNtYW50bGUnXG4gICAgICAgICAgPyBzeSAtIDgyXG4gICAgICAgICAgOiBzeSAtIDExNTtcblxuICAgICAgY29uc3QgY3RybFggPSAoc3ggKyBkZXN0WCkgKiAwLjUgKyAobW9kZSA9PT0gJ2Rpc21hbnRsZScgPyAoaSAlIDIgPT09IDAgPyAtNDIgOiA0MikgOiAtMzUpO1xuICAgICAgY29uc3QgY3RybFkgPSBNYXRoLm1pbihzeSwgZGVzdFkpIC0gKG1vZGUgPT09ICdkaXNtYW50bGUnID8gNTQgOiA0Nik7XG4gICAgICBjb25zdCBwcm9nID0geyB0OiAwIH07XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHByb2csXG4gICAgICAgIHQ6IDEsXG4gICAgICAgIGR1cmF0aW9uOiBtb2RlID09PSAnY2hhc20nID8gMzIwIDogNTIwLFxuICAgICAgICBkZWxheSxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbk91dCcsXG4gICAgICAgIG9uU3RhcnQ6ICgpID0+IHtcbiAgICAgICAgICBpZiAoIXRvay5hY3RpdmUpIHJldHVybjtcbiAgICAgICAgICB0b2suc2V0QWxwaGEoMSkuc2V0U2NhbGUoMC4zMik7XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIHN4LCBzeSwgNSwge1xuICAgICAgICAgICAgY29sb3I6IDB4ZmVmMDhhLFxuICAgICAgICAgICAgc3BlZWRNaW46IDM1LFxuICAgICAgICAgICAgc3BlZWRNYXg6IDk1LFxuICAgICAgICAgICAgc2l6ZU1pbjogMi41LFxuICAgICAgICAgICAgc2l6ZU1heDogNC41LFxuICAgICAgICAgICAgbGlmZU1pbjogMC4xNixcbiAgICAgICAgICAgIGxpZmVNYXg6IDAuMzIsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uVXBkYXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKCF0b2suYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgY29uc3QgdCA9IHByb2cudDtcbiAgICAgICAgICBjb25zdCBpbnYgPSAxIC0gdDtcbiAgICAgICAgICB0b2sueCA9IGludiAqIGludiAqIHN4ICsgMiAqIGludiAqIHQgKiBjdHJsWCArIHQgKiB0ICogZGVzdFg7XG4gICAgICAgICAgdG9rLnkgPSBpbnYgKiBpbnYgKiBzeSArIDIgKiBpbnYgKiB0ICogY3RybFkgKyB0ICogdCAqIGRlc3RZO1xuICAgICAgICAgIHRvay5yb3RhdGlvbiA9IHQgKiBNYXRoLlBJICogKG1vZGUgPT09ICdkaXNtYW50bGUnID8gMy41IDogMi4yKTtcbiAgICAgICAgICBjb25zdCBzYyA9IDAuMjggKyBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiAwLjE0O1xuICAgICAgICAgIHRvay5zZXRTY2FsZShzYyk7XG4gICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSB7XG4gICAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgdG9rLngsIHRvay55LCAxLCB7XG4gICAgICAgICAgICAgIGNvbG9yOiAweGZiYmYyNCxcbiAgICAgICAgICAgICAgc3BlZWRNaW46IDgsXG4gICAgICAgICAgICAgIHNwZWVkTWF4OiAyOCxcbiAgICAgICAgICAgICAgc2l6ZU1pbjogMixcbiAgICAgICAgICAgICAgc2l6ZU1heDogMy41LFxuICAgICAgICAgICAgICBsaWZlTWluOiAwLjE0LFxuICAgICAgICAgICAgICBsaWZlTWF4OiAwLjI2LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKCF0b2suYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSh0b2sueCwgdG9rLnksIDB4ZmJiZjI0LCAyNCk7XG4gICAgICAgICAgdG9rLmRlc3Ryb3koKTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CaW9tYXNzT3Jicyhmcm9tWTogbnVtYmVyLCBhbW91bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9yYkNvdW50ID0gTWF0aC5tYXgoMiwgTWF0aC5taW4oNiwgYW1vdW50KSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBvcmJDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBzdGFydFggPSAoaSAlIDIgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1gpICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjY7XG4gICAgICBjb25zdCBzdGFydFkgPSBmcm9tWSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE4O1xuICAgICAgY29uc3QgZGVzdFggPSAyMjU7XG4gICAgICBjb25zdCBkZXN0WSA9IGZyb21ZIC0gMTIwIC0gaSAqIDEyO1xuICAgICAgY29uc3QgY3RybFggPSBzdGFydFggKyAxMjA7XG4gICAgICBjb25zdCBjdHJsWSA9IHN0YXJ0WSAtIDk1O1xuXG4gICAgICBjb25zdCBvcmIgPSB0aGlzLmFkZC5jb250YWluZXIoc3RhcnRYLCBzdGFydFkpLnNldERlcHRoKDE5LjUpLnNldEFscGhhKDApO1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxMSwgMHhhODU1ZjcsIDAuMzgpO1xuICAgICAgY29uc3QgY29yZSA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA1LjUsIDB4ZjBhYmZjLCAwLjk2KTtcbiAgICAgIG9yYi5hZGQoW2dsb3csIGNvcmVdKTtcblxuICAgICAgY29uc3QgcHJvZyA9IHsgdDogMCB9O1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcHJvZyxcbiAgICAgICAgdDogMSxcbiAgICAgICAgZHVyYXRpb246IDU0MCxcbiAgICAgICAgZGVsYXk6IGkgKiA2NSxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbk91dCcsXG4gICAgICAgIG9uU3RhcnQ6ICgpID0+IHtcbiAgICAgICAgICBpZiAob3JiLmFjdGl2ZSkgb3JiLnNldEFscGhhKDEpO1xuICAgICAgICB9LFxuICAgICAgICBvblVwZGF0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICghb3JiLmFjdGl2ZSkgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IHQgPSBwcm9nLnQ7XG4gICAgICAgICAgY29uc3QgaW52ID0gMSAtIHQ7XG4gICAgICAgICAgb3JiLnggPSBpbnYgKiBpbnYgKiBzdGFydFggKyAyICogaW52ICogdCAqIGN0cmxYICsgdCAqIHQgKiBkZXN0WDtcbiAgICAgICAgICBvcmIueSA9IGludiAqIGludiAqIHN0YXJ0WSArIDIgKiBpbnYgKiB0ICogY3RybFkgKyB0ICogdCAqIGRlc3RZO1xuICAgICAgICAgIG9yYi5zZXRTY2FsZSgwLjg1ICsgTWF0aC5zaW4odCAqIE1hdGguUEkpICogMC40NSk7XG4gICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjU1KSB7XG4gICAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Nwb3JlJywgb3JiLngsIG9yYi55LCAxLCB7XG4gICAgICAgICAgICAgIGNvbG9yOiAweGMwODRmYyxcbiAgICAgICAgICAgICAgc3BlZWRNaW46IDgsXG4gICAgICAgICAgICAgIHNwZWVkTWF4OiAyNixcbiAgICAgICAgICAgICAgc2l6ZU1pbjogMi41LFxuICAgICAgICAgICAgICBzaXplTWF4OiA1LFxuICAgICAgICAgICAgICBsaWZlTWluOiAwLjE2LFxuICAgICAgICAgICAgICBsaWZlTWF4OiAwLjMyLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKCFvcmIuYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShvcmIueCwgb3JiLnksIDB4YzA4NGZjLCAyMik7XG4gICAgICAgICAgb3JiLmRlc3Ryb3koKTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GdWVsQ2VsbFN1cmdlKGZ1ZWxJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc2lsb1kgPSB0aGlzLmdldENlbGxZKDIwKTtcbiAgICBjb25zdCBwaXBlQW5jaG9yczogW251bWJlciwgbnVtYmVyXVtdID0gW1xuICAgICAgWy0xMjgsIHNpbG9ZIC0gNDZdLFxuICAgICAgWzEyOCwgc2lsb1kgLSA0Nl0sXG4gICAgICBbLTEyOCwgc2lsb1kgKyA0OF0sXG4gICAgICBbMTI4LCBzaWxvWSArIDQ4XSxcbiAgICBdO1xuICAgIGNvbnN0IFtweCwgcHldID0gcGlwZUFuY2hvcnNbTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgZnVlbEluZGV4KSldID8/IFstMTI4LCBzaWxvWSArIDQ4XTtcbiAgICBjb25zdCBzdGFydFkgPSB0aGlzLmJhc2VDb250YWluZXIgPyB0aGlzLmJhc2VDb250YWluZXIueSAtIDE2IDogc2lsb1kgKyAzNDtcblxuICAgIGNvbnN0IGNlbGwgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgc3RhcnRZKS5zZXREZXB0aCgxOC41KTtcbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE2LCAweDIyYzU1ZSwgMC4zOCk7XG4gICAgY29uc3QgYm9keSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAxMiwgMjAsIDB4NGFkZTgwLCAwLjk2KS5zZXRTdHJva2VTdHlsZSgyLCAweGZlZjA4YSwgMC45NSk7XG4gICAgY2VsbC5hZGQoW2hhbG8sIGJvZHldKTtcblxuICAgIC8vIFN0YWdlIDE6IEJhc2UgcmVhY3RvciAtPiBVbWJpbGljYWwgbWFuaWZvbGQgbm9kZVxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjZWxsLFxuICAgICAgeDogcHgsXG4gICAgICB5OiBweSxcbiAgICAgIGR1cmF0aW9uOiAyMTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uVXBkYXRlOiAoKSA9PiB7XG4gICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC43KSB7XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIGNlbGwueCwgY2VsbC55LCAxLCB7XG4gICAgICAgICAgICBjb2xvcjogMHg0YWRlODAsXG4gICAgICAgICAgICBzcGVlZE1pbjogMTUsXG4gICAgICAgICAgICBzcGVlZE1heDogNDUsXG4gICAgICAgICAgICBzaXplTWluOiAyLjUsXG4gICAgICAgICAgICBzaXplTWF4OiA0LjUsXG4gICAgICAgICAgICBsaWZlTWluOiAwLjE0LFxuICAgICAgICAgICAgbGlmZU1heDogMC4yOCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKCFjZWxsLmFjdGl2ZSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKHB4LCBweSwgMHg0YWRlODAsIDMyKTtcbiAgICAgICAgLy8gU3RhZ2UgMjogVW1iaWxpY2FsIHBpcGUgLT4gU2lsbyBjb3JlXG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogY2VsbCxcbiAgICAgICAgICB4OiAwLFxuICAgICAgICAgIHk6IHNpbG9ZLFxuICAgICAgICAgIHNjYWxlOiAwLjU1LFxuICAgICAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICAgICAgb25VcGRhdGU6ICgpID0+IHtcbiAgICAgICAgICAgIGlmIChNYXRoLnJhbmRvbSgpIDwgMC43NSkge1xuICAgICAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgY2VsbC54LCBjZWxsLnksIDEsIHtcbiAgICAgICAgICAgICAgICBjb2xvcjogMHhmZWYwOGEsXG4gICAgICAgICAgICAgICAgc3BlZWRNaW46IDIwLFxuICAgICAgICAgICAgICAgIHNwZWVkTWF4OiA2MCxcbiAgICAgICAgICAgICAgICBzaXplTWluOiAyLjUsXG4gICAgICAgICAgICAgICAgc2l6ZU1heDogNSxcbiAgICAgICAgICAgICAgICBsaWZlTWluOiAwLjE1LFxuICAgICAgICAgICAgICAgIGxpZmVNYXg6IDAuMyxcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICBpZiAoIWNlbGwuYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgICBjZWxsLmRlc3Ryb3koKTtcbiAgICAgICAgICAgIHRoaXMuc2lsb0xhc3RGdWVsZWRJZHggPSBmdWVsSW5kZXg7XG4gICAgICAgICAgICB0aGlzLnNpbG9GdWVsRmxhc2hUaW1lciA9IDAuODU7XG4gICAgICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIHNpbG9ZLCAweDIyYzU1ZSwgOTgpO1xuICAgICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSgwLCBzaWxvWSwgMHhmZWYwOGEsIDU4KTtcbiAgICAgICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BhcmsnLCAwLCBzaWxvWSwgMjIsIHsgY29sb3I6IDB4NGFkZTgwLCBzcGVlZE1pbjogNTAsIHNwZWVkTWF4OiAxNjUgfSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bk1pbmVEcm9wT3JSZWxvY2F0ZShcbiAgICBtaW5lSWQ6IG51bWJlciB8IHVuZGVmaW5lZCxcbiAgICB0b0xhbmU6IExhbmVJZCxcbiAgICB0b1BvczogbnVtYmVyLFxuICAgIHJlbG9jYXRlZDogYm9vbGVhbixcbiAgICBmcm9tTGFuZT86IExhbmVJZCxcbiAgICBmcm9tUG9zPzogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHR4ID0gdG9MYW5lID09PSAwID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgIGNvbnN0IHR5ID0gdGhpcy5nZXRDZWxsWSh0b1Bvcyk7XG4gICAgY29uc3Qgc3ggPVxuICAgICAgcmVsb2NhdGVkICYmIGZyb21MYW5lICE9PSB1bmRlZmluZWRcbiAgICAgICAgPyBmcm9tTGFuZSA9PT0gMFxuICAgICAgICAgID8gLUxBTkVfT0ZGU0VUX1hcbiAgICAgICAgICA6IExBTkVfT0ZGU0VUX1hcbiAgICAgICAgOiA3NjtcbiAgICBjb25zdCBzeSA9XG4gICAgICByZWxvY2F0ZWQgJiYgZnJvbVBvcyAhPT0gdW5kZWZpbmVkXG4gICAgICAgID8gdGhpcy5nZXRDZWxsWShmcm9tUG9zKVxuICAgICAgICA6IHRoaXMuYmFzZUNvbnRhaW5lclxuICAgICAgICA/IHRoaXMuYmFzZUNvbnRhaW5lci55ICsgOFxuICAgICAgICA6IHRoaXMuZ2V0Q2VsbFkodGhpcy5lbmdpbmUuc3RhdGUuYmFzZVBvcykgKyA4O1xuXG4gICAgaWYgKG1pbmVJZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICB0aGlzLmFuaW1hdGluZ01pbmVzLmFkZChtaW5lSWQpO1xuICAgIH1cblxuICAgIGlmIChyZWxvY2F0ZWQpIHtcbiAgICAgIC8vIExpZnQtb2ZmIHB1bHNlIGF0IG9sZCB0aWxlICsgbWFnbmV0aWMgcmVsb2NhdGlvbiBhcmNcbiAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoc3gsIHN5LCAweDM4YmRmOCwgMzYpO1xuICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIHN4LCBzeSwgOCwgeyBjb2xvcjogMHgzOGJkZjgsIHNwZWVkTWluOiAyNSwgc3BlZWRNYXg6IDc1IH0pO1xuICAgICAgdGhpcy5kcmF3VHJhaWxCZWFtKHN4LCBzeSwgdHgsIHR5LCAweGY1OWUwYiwgNCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmRlZmVuZGVyU3ByaXRlKSB7XG4gICAgICAvLyBEZWZlbmRlciB0b3NzIGJvdW5jZVxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5kZWZlbmRlclNwcml0ZSxcbiAgICAgICAgc2NhbGVYOiAwLjUsXG4gICAgICAgIHNjYWxlWTogMC40LFxuICAgICAgICBkdXJhdGlvbjogMTAwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IGZseVNoYWRvdyA9IHRoaXMuYWRkLmNpcmNsZShzeCwgc3kgKyA2LCAxMiwgMHgwMjA2MTcsIDAuNDIpLnNldERlcHRoKDE0LjUpO1xuICAgIGNvbnN0IGZseU1pbmUgPSB0aGlzLmFkZC5pbWFnZShzeCwgc3ksICdtaW5lJykuc2V0U2NhbGUoMC4yNCkuc2V0RGVwdGgoMTcuNSk7XG4gICAgY29uc3QgY3RybFggPSAoc3ggKyB0eCkgKiAwLjUgKyAodHggPj0gc3ggPyAyNCA6IC0yNCk7XG4gICAgY29uc3QgY3RybFkgPSBNYXRoLm1pbihzeSwgdHkpIC0gNDg7XG4gICAgY29uc3QgcHJvZyA9IHsgdDogMCB9O1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHByb2csXG4gICAgICB0OiAxLFxuICAgICAgZHVyYXRpb246IHJlbG9jYXRlZCA/IDM0MCA6IDMwMCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VJbk91dCcsXG4gICAgICBvblVwZGF0ZTogKCkgPT4ge1xuICAgICAgICBpZiAoIWZseU1pbmUuYWN0aXZlKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHQgPSBwcm9nLnQ7XG4gICAgICAgIGNvbnN0IGludiA9IDEgLSB0O1xuICAgICAgICBjb25zdCBhcmNYID0gaW52ICogaW52ICogc3ggKyAyICogaW52ICogdCAqIGN0cmxYICsgdCAqIHQgKiB0eDtcbiAgICAgICAgY29uc3QgYXJjWSA9IGludiAqIGludiAqIHN5ICsgMiAqIGludiAqIHQgKiBjdHJsWSArIHQgKiB0ICogdHk7XG4gICAgICAgIGZseU1pbmUuc2V0UG9zaXRpb24oYXJjWCwgYXJjWSk7XG4gICAgICAgIGZseU1pbmUucm90YXRpb24gPSB0ICogTWF0aC5QSSAqIDI7XG4gICAgICAgIGZseU1pbmUuc2V0U2NhbGUoMC4yICsgTWF0aC5zaW4odCAqIE1hdGguUEkpICogMC4xMSk7XG4gICAgICAgIGZseVNoYWRvdy5zZXRQb3NpdGlvbihQaGFzZXIuTWF0aC5MaW5lYXIoc3gsIHR4LCB0KSwgUGhhc2VyLk1hdGguTGluZWFyKHN5LCB0eSwgdCkgKyA1KTtcbiAgICAgICAgZmx5U2hhZG93LnNldFNjYWxlKDAuNzUgKyAwLjQ1ICogdCk7XG4gICAgICB9LFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBmbHlNaW5lLmRlc3Ryb3koKTtcbiAgICAgICAgZmx5U2hhZG93LmRlc3Ryb3koKTtcbiAgICAgICAgaWYgKG1pbmVJZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgdGhpcy5hbmltYXRpbmdNaW5lcy5kZWxldGUobWluZUlkKTtcbiAgICAgICAgICBjb25zdCBtdiA9IHRoaXMubWluZVBvb2wuZ2V0KG1pbmVJZCk7XG4gICAgICAgICAgaWYgKG12ICYmIG12LmNvbnRhaW5lci5hY3RpdmUpIHtcbiAgICAgICAgICAgIG12LmNvbnRhaW5lci5zZXRQb3NpdGlvbih0eCwgdHkpLnNldEFscGhhKDEpLnNldFNjYWxlKDEuMjUpO1xuICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgdGFyZ2V0czogbXYuY29udGFpbmVyLFxuICAgICAgICAgICAgICBzY2FsZTogMSxcbiAgICAgICAgICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLy8gSGVhdnkgdGh1ZCBkdXN0ICsgZG91YmxlIGFybWluZyBwdWxzZVxuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKHR4LCB0eSwgMHhmNTllMGIsIDQ4KTtcbiAgICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDkwLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSh0eCwgdHksIDB4ZWY0NDQ0LCAzNCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgdHgsIHR5LCAxMiwgeyBjb2xvcjogMHhmYmJmMjQsIHNwZWVkTWluOiAzNSwgc3BlZWRNYXg6IDEwNSB9KTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIHR4LCB0eSwgNSwge1xuICAgICAgICAgIGNvbG9yOiAweDk0YTNiOCxcbiAgICAgICAgICBzcGVlZE1pbjogMTQsXG4gICAgICAgICAgc3BlZWRNYXg6IDQyLFxuICAgICAgICAgIHNpemVNaW46IDUsXG4gICAgICAgICAgc2l6ZU1heDogMTAsXG4gICAgICAgICAgZ3JvdzogMTIsXG4gICAgICAgICAgYWxwaGE6IDAuNCxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkRlZmVuZGVyQnVsbGV0KFxuICAgIGJ4OiBudW1iZXIsXG4gICAgYnk6IG51bWJlcixcbiAgICB0eDogbnVtYmVyLFxuICAgIHR5OiBudW1iZXIsXG4gICAgc3dhcm1JZDogbnVtYmVyLFxuICAgIGtpbmQ6IFN3YXJtS2luZCxcbiAgICBraWxsZWQ6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgLy8gRGVmZW5kZXIgcmVjb2lsIGFuaW1hdGlvblxuICAgIGlmICh0aGlzLmRlZmVuZGVyU3ByaXRlKSB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLmRlZmVuZGVyU3ByaXRlLFxuICAgICAgICBzY2FsZVg6IDAuNDksXG4gICAgICAgIHNjYWxlWTogMC4zOSxcbiAgICAgICAgZHVyYXRpb246IDg1LFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIE11enpsZSBmbGFzaCBjb25lIHRvd2FyZCB0YXJnZXRcbiAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIodHkgLSBieSwgdHggLSBieCk7XG4gICAgY29uc3QgbXV6emxlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNy41KTtcbiAgICBtdXp6bGUuZmlsbFN0eWxlKDB4ZmVmMDhhLCAwLjk1KTtcbiAgICBtdXp6bGUuZmlsbENpcmNsZShieCwgYnksIDEwKTtcbiAgICBtdXp6bGUuZmlsbFN0eWxlKDB4MzhiZGY4LCAwLjcyKTtcbiAgICBtdXp6bGUuZmlsbFRyaWFuZ2xlKFxuICAgICAgYnggKyBNYXRoLmNvcyhhbmdsZSArIDAuNSkgKiA3LFxuICAgICAgYnkgKyBNYXRoLnNpbihhbmdsZSArIDAuNSkgKiA3LFxuICAgICAgYnggKyBNYXRoLmNvcyhhbmdsZSAtIDAuNSkgKiA3LFxuICAgICAgYnkgKyBNYXRoLnNpbihhbmdsZSAtIDAuNSkgKiA3LFxuICAgICAgYnggKyBNYXRoLmNvcyhhbmdsZSkgKiAzMixcbiAgICAgIGJ5ICsgTWF0aC5zaW4oYW5nbGUpICogMzJcbiAgICApO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBtdXp6bGUsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNTAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBtdXp6bGUuZGVzdHJveSgpLFxuICAgIH0pO1xuXG4gICAgLy8gSGlnaC1zcGVlZCBwbGFzbWEgYm9sdCArIGxhc2VyIHRyYWlsXG4gICAgY29uc3QgYm9sdCA9IHRoaXMuYWRkLmNvbnRhaW5lcihieCwgYnkpLnNldERlcHRoKDE4KTtcbiAgICBjb25zdCBib2x0SGFsbyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxMCwgMHgzOGJkZjgsIDAuNDgpO1xuICAgIGNvbnN0IGJvbHRDb3JlID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDE4LCA1LCAweGZmZmZmZiwgMC45OCkuc2V0Um90YXRpb24oYW5nbGUpO1xuICAgIGJvbHQuYWRkKFtib2x0SGFsbywgYm9sdENvcmVdKTtcbiAgICB0aGlzLmRyYXdMYXNlclRyYWNlcihieCwgYnksIHR4LCB0eSwgMHgzOGJkZjgpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGJvbHQsXG4gICAgICB4OiB0eCxcbiAgICAgIHk6IHR5LFxuICAgICAgZHVyYXRpb246IDEzMCxcbiAgICAgIGVhc2U6ICdMaW5lYXInLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICBib2x0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2Uoa2lsbGVkID8gMTIwIDogNzUsIGtpbGxlZCA/IDAuMDA1IDogMC4wMDMpO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKHR4LCB0eSwgMHgzOGJkZjgsIGtpbGxlZCA/IDU4IDogNDIpO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgdHgsIHR5LCBraWxsZWQgPyAyMiA6IDEyLCB7XG4gICAgICAgICAgY29sb3I6IGtpbGxlZCA/IDB4ZmJiZjI0IDogMHg3ZGQzZmMsXG4gICAgICAgICAgc3BlZWRNaW46IDU1LFxuICAgICAgICAgIHNwZWVkTWF4OiAxODUsXG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoa2lsbGVkKSB7XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIHR4LCB0eSwgMTQsIHtcbiAgICAgICAgICAgIGNvbG9yOiBraW5kID09PSAncGxldmFrYScgPyAweDg0Y2MxNiA6IGtpbmQgPT09ICdiZWdlbW90JyA/IDB4Zjk3MzE2IDogMHhhODU1ZjcsXG4gICAgICAgICAgICBzcGVlZE1pbjogNDAsXG4gICAgICAgICAgICBzcGVlZE1heDogMTQwLFxuICAgICAgICAgICAgc2l6ZU1pbjogNCxcbiAgICAgICAgICAgIHNpemVNYXg6IDksXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5zcGF3bkRlY2FsKGtpbmQgPT09ICdwbGV2YWthJyA/ICdhY2lkJyA6ICdzY29yY2gnLCB0eCwgdHksIDIwKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBTdXJ2aXZpbmcgQmVnZW1vdCBoaXQtZmxhc2ggJiByZWNvaWxcbiAgICAgICAgICBjb25zdCBzdiA9IHRoaXMuc3dhcm1Qb29sLmdldChzd2FybUlkKTtcbiAgICAgICAgICBpZiAoc3YgJiYgc3Yuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICAgICAgc3Yuc3ByaXRlLnNldFRpbnQoMHhmZjZiNmIpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMTgwLCAoKSA9PiB7XG4gICAgICAgICAgICAgIGlmIChzdi5zcHJpdGUgJiYgc3Yuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICAgICAgICAgIHN2LnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiBzdi5jb250YWluZXIsXG4gICAgICAgICAgICAgIHk6IHN2LmNvbnRhaW5lci55ICsgMTAsXG4gICAgICAgICAgICAgIGR1cmF0aW9uOiA3NSxcbiAgICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFuaW1hdGVTd2FybVN0ZXBCeVN0ZXAoXG4gICAgc3dhcm1JZDogbnVtYmVyLFxuICAgIGxhbmU6IExhbmVJZCxcbiAgICBmcm9tOiBudW1iZXIsXG4gICAgdG86IG51bWJlcixcbiAgICBraW5kOiBTd2FybUtpbmQsXG4gICAgaXNSdXNoOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHN2ID0gdGhpcy5zd2FybVBvb2wuZ2V0KHN3YXJtSWQpO1xuICAgIGlmICghc3YgfHwgIXN2LmNvbnRhaW5lci5hY3RpdmUgfHwgdG8gPD0gZnJvbSkgcmV0dXJuO1xuXG4gICAgdGhpcy5hbmltYXRpbmdTd2FybXMuYWRkKHN3YXJtSWQpO1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihzdi5jb250YWluZXIpO1xuXG4gICAgY29uc3Qgc3RlcHMgPSB0byAtIGZyb207XG4gICAgY29uc3Qgc3RlcE1zID0gaXNSdXNoID8gMTM1IDogMTc1O1xuICAgIGNvbnN0IGxhbmVYID0gbGFuZSA9PT0gMCA/IC1MQU5FX09GRlNFVF9YIDogTEFORV9PRkZTRVRfWDtcbiAgICBjb25zdCBzcG9yZUNvbCA9IGlzUnVzaCA/IDB4ZjU5ZTBiIDoga2luZCA9PT0gJ3BsZXZha2EnID8gMHg4NGNjMTYgOiBraW5kID09PSAnYmVnZW1vdCcgPyAweGY5NzMxNiA6IDB4YzA4NGZjO1xuXG4gICAgY29uc3QgZG9TdGVwID0gKHN0ZXBJZHg6IG51bWJlcik6IHZvaWQgPT4ge1xuICAgICAgaWYgKCFzdi5jb250YWluZXIuYWN0aXZlIHx8ICF0aGlzLnN3YXJtUG9vbC5oYXMoc3dhcm1JZCkpIHtcbiAgICAgICAgdGhpcy5hbmltYXRpbmdTd2FybXMuZGVsZXRlKHN3YXJtSWQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoc3RlcElkeCA+PSBzdGVwcykge1xuICAgICAgICB0aGlzLmFuaW1hdGluZ1N3YXJtcy5kZWxldGUoc3dhcm1JZCk7XG4gICAgICAgIC8vIFNldHRsZSBjbGVhbmx5IGludG8gZmluYWwgc3RhY2tlZCBwb3NpdGlvblxuICAgICAgICB0aGlzLnN5bmNGcm9tU3RhdGUoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjZWxsID0gZnJvbSArIHN0ZXBJZHggKyAxO1xuICAgICAgY29uc3Qgc2FtZUFzQmFzZSA9IHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3MgPT09IGNlbGw7XG4gICAgICBjb25zdCB0YXJnZXRZID0gdGhpcy5nZXRDZWxsWShjZWxsKSArIChzYW1lQXNCYXNlID8gNDIgOiA0KTtcbiAgICAgIGNvbnN0IHdpZ2dsZURpciA9IHN0ZXBJZHggJSAyID09PSAwID8gMSA6IC0xO1xuXG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBzdi5jb250YWluZXIsXG4gICAgICAgIHg6IGxhbmVYLFxuICAgICAgICB5OiB0YXJnZXRZLFxuICAgICAgICBkdXJhdGlvbjogc3RlcE1zLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlSW5PdXQnLFxuICAgICAgICBvblN0YXJ0OiAoKSA9PiB7XG4gICAgICAgICAgaWYgKCFzdi5zcHJpdGUuYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgLy8gU3F1YXNoLWFuZC1zdHJldGNoIGhvcCArIHNsaWdodCBjcmF3bCB3aWdnbGVcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogc3Yuc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGVYOiBzdi5zcHJpdGUuc2NhbGVYICogMC44NixcbiAgICAgICAgICAgIHNjYWxlWTogc3Yuc3ByaXRlLnNjYWxlWSAqIDEuMTgsXG4gICAgICAgICAgICBhbmdsZTogd2lnZ2xlRGlyICogOCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiBzdGVwTXMgKiAwLjUsXG4gICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICAgIGlmIChzdi5zcHJpdGUuYWN0aXZlKSBzdi5zcHJpdGUuc2V0QW5nbGUoMCk7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKCFzdi5jb250YWluZXIuYWN0aXZlKSByZXR1cm47XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIHN2LmNvbnRhaW5lci54LCBzdi5jb250YWluZXIueSArIDEyLCBpc1J1c2ggPyA1IDogMywge1xuICAgICAgICAgICAgY29sb3I6IHNwb3JlQ29sLFxuICAgICAgICAgICAgc3BlZWRNaW46IDE0LFxuICAgICAgICAgICAgc3BlZWRNYXg6IDQ4LFxuICAgICAgICAgICAgc2l6ZU1pbjogMyxcbiAgICAgICAgICAgIHNpemVNYXg6IDYsXG4gICAgICAgICAgICBsaWZlTWluOiAwLjE2LFxuICAgICAgICAgICAgbGlmZU1heDogMC4zNCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBkb1N0ZXAoc3RlcElkeCArIDEpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfTtcblxuICAgIGRvU3RlcCgwKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25NZWxlZUx1bmdlKGxhbmU6IExhbmVJZCwgcG9zOiBudW1iZXIsIGtpbmQ6IFN3YXJtS2luZCk6IHZvaWQge1xuICAgIGNvbnN0IGx4ID0gbGFuZSA9PT0gMCA/IC1MQU5FX09GRlNFVF9YIDogTEFORV9PRkZTRVRfWDtcbiAgICBjb25zdCBiYXNlWSA9IHRoaXMuZ2V0Q2VsbFkoTWF0aC5tYXgoMCwgcG9zKSk7XG4gICAgY29uc3Qgc3RhcnRZID0gYmFzZVkgKyA1NDtcbiAgICBjb25zdCBpbXBhY3RZID0gYmFzZVkgKyAxMjtcbiAgICBjb25zdCBpc0JydXRlID0ga2luZCA9PT0gJ2JlZ2Vtb3QnO1xuICAgIGNvbnN0IHRleEtleSA9IGlzQnJ1dGUgPyAnc3dhcm1fYnJ1dGUnIDogJ3N3YXJtJztcbiAgICBjb25zdCBiYXNlU2NhbGUgPSBpc0JydXRlID8gMC4zNCA6IDAuMTk7XG5cbiAgICBjb25zdCBwaGFudG9tID0gdGhpcy5hZGQuaW1hZ2UobHgsIHN0YXJ0WSwgdGV4S2V5KS5zZXRTY2FsZShiYXNlU2NhbGUpLnNldERlcHRoKDE3LjIpO1xuICAgIGlmIChsYW5lID09PSAwKSBwaGFudG9tLnNldEZsaXBYKHRydWUpO1xuXG4gICAgLy8gUmVhciBiYWNrIHRoZW4gbHVuZ2UgdmlvbGVudGx5IGludG8gQmFzZSBodWxsXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHBoYW50b20sXG4gICAgICB5OiBzdGFydFkgKyAxNCxcbiAgICAgIHNjYWxlWDogYmFzZVNjYWxlICogMS4yLFxuICAgICAgc2NhbGVZOiBiYXNlU2NhbGUgKiAwLjgsXG4gICAgICBkdXJhdGlvbjogODUsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgaWYgKCFwaGFudG9tLmFjdGl2ZSkgcmV0dXJuO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHBoYW50b20sXG4gICAgICAgICAgeTogaW1wYWN0WSxcbiAgICAgICAgICBzY2FsZVg6IGJhc2VTY2FsZSAqIDAuODUsXG4gICAgICAgICAgc2NhbGVZOiBiYXNlU2NhbGUgKiAxLjMyLFxuICAgICAgICAgIGR1cmF0aW9uOiAxMTUsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgICAgaWYgKCFwaGFudG9tLmFjdGl2ZSkgcmV0dXJuO1xuICAgICAgICAgICAgcGhhbnRvbS5zZXRUaW50KDB4ZmZmZmZmKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgdGFyZ2V0czogcGhhbnRvbSxcbiAgICAgICAgICAgICAgc2NhbGVYOiBiYXNlU2NhbGUgKiAxLjUsXG4gICAgICAgICAgICAgIHNjYWxlWTogYmFzZVNjYWxlICogMS41LFxuICAgICAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICAgICAgZHVyYXRpb246IDE0MCxcbiAgICAgICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcGhhbnRvbS5kZXN0cm95KCksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVZpc3VhbEV2ZW50ID0gKGV2OiBWaXN1YWxFdmVudCk6IHZvaWQgPT4ge1xuICAgIHN3aXRjaCAoZXYudHlwZSkge1xuICAgICAgY2FzZSAnZGljZSc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfZGljZScsIDAuNjUpO1xuICAgICAgICB0aGlzLnNob3dMYW5kZWRCb2FyZERpZShldi5yb2xsLCBldi5ib251c1BhcnQsIGV2LnRvdGFsUGFydHMpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2Jhc2VNb3ZlJzoge1xuICAgICAgICBjb25zdCBkZWxheU1zID0gdGhpcy5wZW5kaW5nQmFzZU1vdmVEZWxheTtcbiAgICAgICAgdGhpcy5wZW5kaW5nQmFzZU1vdmVEZWxheSA9IDA7XG4gICAgICAgIGNvbnN0IGZyb21ZID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCBldi5mcm9tKSk7XG4gICAgICAgIGNvbnN0IHRvWSA9IHRoaXMuZ2V0Q2VsbFkoTWF0aC5tYXgoMCwgZXYudG8pKTtcbiAgICAgICAgY29uc3QgY29sID0gZXYucm9sbGJhY2sgPyAweGVmNDQ0NCA6IGV2LmJvb3N0ID8gMHhmOTczMTYgOiBldi50byA8IGV2LmZyb20gPyAweGZiYmYyNCA6IDB4MzhiZGY4O1xuICAgICAgICB0aGlzLmFuaW1hdGVCYXNlTW92ZShldi5mcm9tLCBldi50bywge1xuICAgICAgICAgIGJvb3N0OiBldi5ib29zdCxcbiAgICAgICAgICByb2xsYmFjazogZXYucm9sbGJhY2ssXG4gICAgICAgICAgZGVsYXk6IGRlbGF5TXMsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IHRyaWdnZXJUcmFpbEFuZExhYmVsID0gKCk6IHZvaWQgPT4ge1xuICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X21vdmUnLCBldi5ib29zdCA/IDAuNzIgOiAwLjYpO1xuICAgICAgICAgIHRoaXMuZHJhd1RyYWlsQmVhbSgtTEFORV9PRkZTRVRfWCwgZnJvbVksIC1MQU5FX09GRlNFVF9YLCB0b1ksIGNvbCwgZXYuYm9vc3QgPyAxMiA6IDcpO1xuICAgICAgICAgIHRoaXMuZHJhd1RyYWlsQmVhbShMQU5FX09GRlNFVF9YLCBmcm9tWSwgTEFORV9PRkZTRVRfWCwgdG9ZLCBjb2wsIGV2LmJvb3N0ID8gMTIgOiA3KTtcbiAgICAgICAgICBpZiAodGhpcy5sb2dpc3RTcHJpdGUgJiYgIWV2LnJvbGxiYWNrKSB7XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiB0aGlzLmxvZ2lzdFNwcml0ZSxcbiAgICAgICAgICAgICAgc2NhbGVZOiAwLjUsXG4gICAgICAgICAgICAgIGR1cmF0aW9uOiAxMTAsXG4gICAgICAgICAgICAgIHlveW86IHRydWUsXG4gICAgICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChldi5ib29zdCkge1xuICAgICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTcwLCAwLjAwNik7XG4gICAgICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIGZyb21ZICsgNDIsIDB4Zjk3MzE2LCA5Mik7XG4gICAgICAgICAgICB0aGlzLnNwYXduRWxlY3RyaWNBcmMoLTEyMiwgZnJvbVkgLSAyMCwgLTEyMiwgdG9ZICsgMjAsIDB4ZmVmMDhhLCAzKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25FbGVjdHJpY0FyYygxMjIsIGZyb21ZIC0gMjAsIDEyMiwgdG9ZICsgMjAsIDB4ZmVmMDhhLCAzKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgZGlmZiA9IGV2LnRvIC0gZXYuZnJvbTtcbiAgICAgICAgICBpZiAoZGlmZiA9PT0gMikge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCB0b1kgLSA3OCwgJ1x1RDgzRFx1REQyNSBcdTA0MjRcdTA0MUVcdTA0MjBcdTA0MjFcdTA0MTBcdTA0MTYgKzIgXHUwNDFBXHUwNDFCXHUwNDE1XHUwNDIyXHUwNDFBXHUwNDE4IScsICcjZmVkN2FhJywgJyM5YTM0MTJlZScpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoZGlmZiA9PT0gMSkge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCB0b1kgLSA3OCwgJ1x1MjVCNiBcdTA0MTFcdTA0MTBcdTA0MTdcdTA0MTAgKzEgXHUwNDFBXHUwNDFCXHUwNDE1XHUwNDIyXHUwNDFBXHUwNDEwJywgJyNiYWU2ZmQnLCAnIzBjNGE2ZWVlJyk7XG4gICAgICAgICAgfSBlbHNlIGlmIChkaWZmIDwgMCAmJiAhZXYucm9sbGJhY2spIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoMCwgdG9ZIC0gNzgsICdcdUQ4M0RcdUREMjcgXHUwNDIxXHUwNDFGXHUwNDIzXHUwNDIxXHUwNDFBIC0xICgrMiBcdTA0MTRcdTA0MTVcdTA0MjIuKScsICcjZmRlNjhhJywgJyM3ODM1MGZlZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoZGVsYXlNcyA+IDApIHtcbiAgICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoZGVsYXlNcywgdHJpZ2dlclRyYWlsQW5kTGFiZWwpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRyaWdnZXJUcmFpbEFuZExhYmVsKCk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdwYXJ0R2Fpbic6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfcGFydCcsIDAuNTgpO1xuICAgICAgICBjb25zdCBweSA9IHRoaXMuZ2V0Q2VsbFkodGhpcy5lbmdpbmUuc3RhdGUuYmFzZVBvcyk7XG4gICAgICAgIGlmIChldi5zb3VyY2UgPT09ICdkaXNtYW50bGUnKSB7XG4gICAgICAgICAgLy8gTWVjaGFuaWNhbCBkaXNtYW50bGluZyBzaHVkZGVyICsgZmxhbmsgY3V0dGluZyBzcGFya3MgKyBwb3BwaW5nIHBhcnRzXG4gICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTEwLCAwLjAwNCk7XG4gICAgICAgICAgaWYgKHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUpIHtcbiAgICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICAgIHRhcmdldHM6IHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUsXG4gICAgICAgICAgICAgIHg6IDUsXG4gICAgICAgICAgICAgIGR1cmF0aW9uOiA0NSxcbiAgICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgICAgcmVwZWF0OiAzLFxuICAgICAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUpIHRoaXMuYmFzZUNyYXdsZXJTcHJpdGUueCA9IDA7XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSgwLCBweSwgMHhmNTllMGIsIDY0KTtcbiAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgLTkyLCBweSwgMTQsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGZlZjA4YSxcbiAgICAgICAgICAgIHNwZWVkTWluOiA2MCxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAxNjUsXG4gICAgICAgICAgICBhbmdsZU1pbjogTWF0aC5QSSAqIDAuNjUsXG4gICAgICAgICAgICBhbmdsZU1heDogTWF0aC5QSSAqIDEuMzUsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIDkyLCBweSwgMTQsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGZlZjA4YSxcbiAgICAgICAgICAgIHNwZWVkTWluOiA2MCxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAxNjUsXG4gICAgICAgICAgICBhbmdsZU1pbjogLU1hdGguUEkgKiAwLjM1LFxuICAgICAgICAgICAgYW5nbGVNYXg6IE1hdGguUEkgKiAwLjM1LFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbHlpbmdQYXJ0VG9rZW5zKDAsIHB5LCBldi5hbW91bnQsICdkaXNtYW50bGUnKTtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KDAsIHB5IC0gOTQsIGBcdUQ4M0RcdUREMjcgXHUwNDIwXHUwNDEwXHUwNDE3XHUwNDExXHUwNDFFXHUwNDIwXHUwNDFBXHUwNDEwOiArJHtldi5hbW91bnR9IFx1MDQxNFx1MDQxNVx1MDQyMi5gLCAnI2ZlZjA4YScsICcjNzgzNTBmZWUnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBEaWNlIGluY29tZTogcGFydF90b2tlbiBnZWFycyBmbHkgb3V0IG9mIHRoZSBsYW5kZWQgZGllL3JlYWN0b3IgdG93YXJkIEhVRCBjb3VudGVyXG4gICAgICAgICAgdGhpcy5zcGF3bkZseWluZ1BhcnRUb2tlbnMoLTExMCwgcHkgLSAxOCwgZXYuYW1vdW50LCAnZGljZScpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoMCwgcHkgLSA5NCwgYFx1MjY5OSArJHtldi5hbW91bnR9IFx1MDQxNFx1MDQxNVx1MDQyMi5gLCAnI2ZlZjA4YScsICcjNzEzZjEyZWUnKTtcbiAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgLTExMCwgcHkgLSAxOCwgMTIsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGZiYmYyNCxcbiAgICAgICAgICAgIHNwZWVkTWluOiA0NSxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAxMjAsXG4gICAgICAgICAgICBzaXplTWluOiAzLFxuICAgICAgICAgICAgc2l6ZU1heDogNixcbiAgICAgICAgICAgIGxpZmVNaW46IDAuMjgsXG4gICAgICAgICAgICBsaWZlTWF4OiAwLjU1LFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAncG93ZXJVcCc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfcG93ZXInLCAwLjY1KTtcbiAgICAgICAgdGhpcy5iYXNlUG93ZXJTdXJnZVRpbWVyID0gMC42NTtcbiAgICAgICAgY29uc3QgcHkgPSB0aGlzLmdldENlbGxZKHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3MpO1xuICAgICAgICBpZiAodGhpcy5sb2dpc3RTcHJpdGUpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogdGhpcy5sb2dpc3RTcHJpdGUsXG4gICAgICAgICAgICBzY2FsZVg6IDAuNTIsXG4gICAgICAgICAgICBzY2FsZVk6IDAuNTIsXG4gICAgICAgICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgcHkgLSA0LCAweDIyZDNlZSwgODgpO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIHB5IC0gNCwgMHhmZWYwOGEsIDU0KTtcbiAgICAgICAgdGhpcy5zcGF3bkVsZWN0cmljQXJjKC05NiwgcHkgLSA4LCAwLCBweSAtIDQsIDB4MzhiZGY4LCAyLjgpO1xuICAgICAgICB0aGlzLnNwYXduRWxlY3RyaWNBcmMoOTYsIHB5IC0gOCwgMCwgcHkgLSA0LCAweDM4YmRmOCwgMi44KTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIDAsIHB5IC0gNCwgMjAsIHtcbiAgICAgICAgICBjb2xvcjogMHg2N2U4ZjksXG4gICAgICAgICAgc3BlZWRNaW46IDU1LFxuICAgICAgICAgIHNwZWVkTWF4OiAxNTUsXG4gICAgICAgICAgc2l6ZU1pbjogMyxcbiAgICAgICAgICBzaXplTWF4OiA2LFxuICAgICAgICAgIGxpZmVNaW46IDAuMyxcbiAgICAgICAgICBsaWZlTWF4OiAwLjYsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgLTc2LCBweSAtIDgsIDEwLCB7XG4gICAgICAgICAgY29sb3I6IDB4ZmVmMDhhLFxuICAgICAgICAgIHNwZWVkTWluOiA0MCxcbiAgICAgICAgICBzcGVlZE1heDogMTEwLFxuICAgICAgICAgIGxpZmVNaW46IDAuMjIsXG4gICAgICAgICAgbGlmZU1heDogMC40MixcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCAtOTIsIHB5ICsgNDgsIDYsIHtcbiAgICAgICAgICBjb2xvcjogMHhlMGYyZmUsXG4gICAgICAgICAgc3BlZWRNaW46IDIwLFxuICAgICAgICAgIHNwZWVkTWF4OiA2MCxcbiAgICAgICAgICBzaXplTWluOiA3LFxuICAgICAgICAgIHNpemVNYXg6IDE0LFxuICAgICAgICAgIGdyb3c6IDIwLFxuICAgICAgICAgIGxpZmVNaW46IDAuNDUsXG4gICAgICAgICAgbGlmZU1heDogMC44NSxcbiAgICAgICAgICBhbHBoYTogMC40NSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCA5MiwgcHkgKyA0OCwgNiwge1xuICAgICAgICAgIGNvbG9yOiAweGUwZjJmZSxcbiAgICAgICAgICBzcGVlZE1pbjogMjAsXG4gICAgICAgICAgc3BlZWRNYXg6IDYwLFxuICAgICAgICAgIHNpemVNaW46IDcsXG4gICAgICAgICAgc2l6ZU1heDogMTQsXG4gICAgICAgICAgZ3JvdzogMjAsXG4gICAgICAgICAgbGlmZU1pbjogMC40NSxcbiAgICAgICAgICBsaWZlTWF4OiAwLjg1LFxuICAgICAgICAgIGFscGhhOiAwLjQ1LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBweSAtIDg0LCBgXHVEODNEXHVERDBCIFx1MDQxQ1x1MDQxRVx1MDQyOVx1MDQxRFx1MDQxRVx1MDQyMVx1MDQyMlx1MDQyQyAke2V2LnBvd2VyfS82YCwgJyNiYWU2ZmQnLCAnIzA3NTk4NWVlJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnY2hhc21JbnZlc3QnOiB7XG4gICAgICAgIGNvbnN0IGNoID0gdGhpcy5lbmdpbmUuc3RhdGUuY2hhc21zLmZpbmQoKGMpID0+IGMuY2VsbCA9PT0gZXYuY2VsbCk7XG4gICAgICAgIGNvbnN0IGNoYXNtSWQgPSBjaCA/IGNoLmlkIDogZXYuY2VsbDtcbiAgICAgICAgY29uc3QgY3kgPSB0aGlzLmdldENlbGxZKGV2LmNlbGwpO1xuICAgICAgICBjb25zdCBzdGFydFNlZyA9IE1hdGgubWF4KDAsIGV2LmludmVzdGVkIC0gZXYuYW1vdW50KTtcbiAgICAgICAgY29uc3QgdmlzID0gdGhpcy5nZXRPckNyZWF0ZUNoYXNtVmlzdWFsKGNoYXNtSWQsIHN0YXJ0U2VnKTtcbiAgICAgICAgLy8gSG9sZCB2aXN1YWwgcHJvZ3Jlc3MgYXQgcHJlLWludmVzdG1lbnQgY291bnQgdW50aWwgZmx5aW5nIGJyaWRnZSBiZWFtcyBzbGFtIGluXG4gICAgICAgIHZpcy5kaXNwbGF5SW52ZXN0ZWQgPSBNYXRoLm1pbih2aXMuZGlzcGxheUludmVzdGVkLCBzdGFydFNlZyk7XG5cbiAgICAgICAgY29uc3QgYmFzZURlY2tZID0gdGhpcy5iYXNlQ29udGFpbmVyID8gdGhpcy5iYXNlQ29udGFpbmVyLnkgLSAzNCA6IHRoaXMuZ2V0Q2VsbFkoZXYuY2VsbCAtIDEpIC0gMzQ7XG4gICAgICAgIGNvbnN0IHNlZ0ggPSA4NCAvIE1hdGgubWF4KDEsIGV2LmNvc3QpO1xuICAgICAgICBjb25zdCBzdGFnZ2VyU2VjID0gMC4xMTtcbiAgICAgICAgY29uc3QgYmVhbUR1clNlYyA9IDAuMztcblxuICAgICAgICAvLyBWaXNpYmxlIHBhcnQgdG9rZW5zIGxhdW5jaGluZyBmcm9tIEJhc2UgaW50byB0aGUgY2hhc20gYWxvbmdzaWRlIHRoZSBicmlkZ2Ugc2VnbWVudHNcbiAgICAgICAgdGhpcy5zcGF3bkZseWluZ1BhcnRUb2tlbnMoMCwgYmFzZURlY2tZICsgMTIsIGV2LmFtb3VudCwgJ2NoYXNtJywgMCwgY3kpO1xuXG4gICAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgZXYuYW1vdW50OyBrKyspIHtcbiAgICAgICAgICBjb25zdCBzZWdJZHggPSBzdGFydFNlZyArIGs7XG4gICAgICAgICAgLy8gQnVpbGQgYnJpZGdlIGJheXMgcHJvZ3Jlc3NpdmVseSBmcm9tIHNvdXRoIGxpcCAoQmFzZSBzaWRlKSBub3J0aHdhcmQgYWNyb3NzIHRoZSBjaGFzbVxuICAgICAgICAgIGNvbnN0IHRhcmdldFkgPSBjeSArIDQyIC0gKHNlZ0lkeCArIDAuNSkgKiBzZWdIO1xuICAgICAgICAgIGNvbnN0IGlzRmluYWwgPSBldi5jbGVhcmVkICYmIGsgPT09IGV2LmFtb3VudCAtIDE7XG4gICAgICAgICAgdGhpcy5jaGFzbUJ1aWxkQmVhbXMucHVzaCh7XG4gICAgICAgICAgICBjaGFzbUlkLFxuICAgICAgICAgICAgY2VsbDogZXYuY2VsbCxcbiAgICAgICAgICAgIHNlZ21lbnRJbmRleDogc2VnSWR4LFxuICAgICAgICAgICAgdG90YWxTZWdtZW50czogZXYuY29zdCxcbiAgICAgICAgICAgIHN0YXJ0WDogKGsgJSAyID09PSAwID8gLTEgOiAxKSAqIDMyLFxuICAgICAgICAgICAgc3RhcnRZOiBiYXNlRGVja1ksXG4gICAgICAgICAgICB0YXJnZXRYOiAwLFxuICAgICAgICAgICAgdGFyZ2V0WSxcbiAgICAgICAgICAgIGVsYXBzZWQ6IDAsXG4gICAgICAgICAgICBkZWxheTogayAqIHN0YWdnZXJTZWMsXG4gICAgICAgICAgICBkdXJhdGlvbjogYmVhbUR1clNlYyxcbiAgICAgICAgICAgIGxhbmRlZDogZmFsc2UsXG4gICAgICAgICAgICBpc0ZpbmFsLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gTGF1bmNoIHNwYXJrcyBmcm9tIEJhc2UgY3JhbmUgZGVja1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9wYXJ0JywgMC41OCk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BhcmsnLCAwLCBiYXNlRGVja1ksIDEwLCB7XG4gICAgICAgICAgY29sb3I6IDB4ZmJiZjI0LFxuICAgICAgICAgIHNwZWVkTWluOiAzNSxcbiAgICAgICAgICBzcGVlZE1heDogMTAwLFxuICAgICAgICAgIGFuZ2xlTWluOiAtTWF0aC5QSSAqIDAuODUsXG4gICAgICAgICAgYW5nbGVNYXg6IC1NYXRoLlBJICogMC4xNSxcbiAgICAgICAgICBsaWZlTWluOiAwLjE4LFxuICAgICAgICAgIGxpZmVNYXg6IDAuMzYsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChldi5jbGVhcmVkKSB7XG4gICAgICAgICAgLy8gRGVsYXkgQmFzZSByb2xsLW9uIHNsaWdodGx5IHNvIHRoZSBmaW5hbCBicmlkZ2UgYmVhbSBsb2NrcyBpbnRvIHBsYWNlIGZpcnN0IVxuICAgICAgICAgIGNvbnN0IHRvdGFsQnVpbGRNcyA9IE1hdGgucm91bmQoKChldi5hbW91bnQgLSAxKSAqIHN0YWdnZXJTZWMgKyBiZWFtRHVyU2VjICsgMC4xNCkgKiAxMDAwKTtcbiAgICAgICAgICB0aGlzLnBlbmRpbmdCYXNlTW92ZURlbGF5ID0gdG90YWxCdWlsZE1zO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoMCwgY3kgLSA0OCwgYFx1RDgzRVx1RERGMSBcdTA0MUNcdTA0MUVcdTA0MjFcdTA0MjI6ICR7ZXYuaW52ZXN0ZWR9LyR7ZXYuY29zdH0gXHUwNDE0LmAsICcjZmVkN2FhJywgJyM3YzJkMTJmMicpO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAncm9ja2V0RnVlbCc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfcG93ZXInLCAwLjc4KTtcbiAgICAgICAgY29uc3Qgc3kgPSB0aGlzLmdldENlbGxZKDIwKTtcbiAgICAgICAgdGhpcy5zcGF3bkZ1ZWxDZWxsU3VyZ2UoTWF0aC5tYXgoMCwgZXYuZnVlbCAtIDEpKTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIC01OCwgc3kgKyAxMCwgNiwge1xuICAgICAgICAgIGNvbG9yOiAweGUyZThmMCxcbiAgICAgICAgICBzcGVlZE1pbjogMjAsXG4gICAgICAgICAgc3BlZWRNYXg6IDYwLFxuICAgICAgICAgIHNpemVNaW46IDgsXG4gICAgICAgICAgc2l6ZU1heDogMTYsXG4gICAgICAgICAgZ3JvdzogMjIsXG4gICAgICAgICAgYWxwaGE6IDAuNDgsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Ntb2tlJywgNTgsIHN5ICsgMTAsIDYsIHtcbiAgICAgICAgICBjb2xvcjogMHhlMmU4ZjAsXG4gICAgICAgICAgc3BlZWRNaW46IDIwLFxuICAgICAgICAgIHNwZWVkTWF4OiA2MCxcbiAgICAgICAgICBzaXplTWluOiA4LFxuICAgICAgICAgIHNpemVNYXg6IDE2LFxuICAgICAgICAgIGdyb3c6IDIyLFxuICAgICAgICAgIGFscGhhOiAwLjQ4LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBzeSAtIDQ2LCBgXHVEODNEXHVERTgwIFx1MDQxN1x1MDQxMFx1MDQxRlx1MDQyMFx1MDQxMFx1MDQxMlx1MDQxQVx1MDQxMDogJHtldi5mdWVsfS8ke1JPQ0tFVF9GVUVMX1RBUkdFVH0hYCwgJyNiYmY3ZDAnLCAnIzA2NWY0NmYyJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAndHVycmV0QnVpbHQnOiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X3R1cnJldCcsIDAuNjIpO1xuICAgICAgICB0aGlzLnBlbmRpbmdUdXJyZXRBbmltSWR4ID0gTWF0aC5tYXgoMCwgZXYudHVycmV0cyAtIDEpO1xuICAgICAgICBjb25zdCBzb2NrZXRYcyA9IFstNDIsIDAsIDQyXTtcbiAgICAgICAgY29uc3Qgc3ggPSBzb2NrZXRYc1t0aGlzLnBlbmRpbmdUdXJyZXRBbmltSWR4XSA/PyAwO1xuICAgICAgICBjb25zdCBweSA9IHRoaXMuZ2V0Q2VsbFkodGhpcy5lbmdpbmUuc3RhdGUuYmFzZVBvcykgKyAzNDtcbiAgICAgICAgaWYgKHRoaXMuZGVmZW5kZXJTcHJpdGUpIHtcbiAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgdGFyZ2V0czogdGhpcy5kZWZlbmRlclNwcml0ZSxcbiAgICAgICAgICAgIHNjYWxlWDogMC41MixcbiAgICAgICAgICAgIHNjYWxlWTogMC41MixcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxMzAsXG4gICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShzeCwgcHksIDB4MjJjNTVlLCA1OCk7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoc3gsIHB5LCAweGZlZjA4YSwgMzIpO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgc3gsIHB5LCAxOCwgeyBjb2xvcjogMHg0YWRlODAsIHNwZWVkTWluOiA0NSwgc3BlZWRNYXg6IDE0MCB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBweSAtIDkyLCBgXHVEODNEXHVERUUxICsxIFx1MDQyMlx1MDQyM1x1MDQyMFx1MDQxNVx1MDQxQlx1MDQyQyAoJHtldi50dXJyZXRzfS8ke01BWF9UVVJSRVRTfSlgLCAnI2JiZjdkMCcsICcjMTQ1MzJkZWUnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdtaW5lUGxhY2VkJzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9jbGljaycsIDAuNjUpO1xuICAgICAgICBjb25zdCBteCA9IGV2LmxhbmUgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1g7XG4gICAgICAgIGNvbnN0IG15ID0gdGhpcy5nZXRDZWxsWShldi5wb3MpO1xuICAgICAgICB0aGlzLnNwYXduTWluZURyb3BPclJlbG9jYXRlKGV2Lm1pbmVJZCwgZXYubGFuZSwgZXYucG9zLCAhIWV2LnJlbG9jYXRlZCwgZXYuZnJvbUxhbmUsIGV2LmZyb21Qb3MpO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgICAgIG14LFxuICAgICAgICAgIG15IC0gMzYsXG4gICAgICAgICAgZXYucmVsb2NhdGVkID8gJ1x1RDgzRFx1REQyNyBcdTA0MUNcdTA0MThcdTA0MURcdTA0MTAgXHUwNDFGXHUwNDE1XHUwNDIwXHUwNDE1XHUwNDIxXHUwNDIyXHUwNDEwXHUwNDEyXHUwNDFCXHUwNDE1XHUwNDFEXHUwNDEwJyA6ICdcdUQ4M0RcdURDQTMgXHUwNDFDXHUwNDE4XHUwNDFEXHUwNDEwIFx1MDQyM1x1MDQyMVx1MDQyMlx1MDQxMFx1MDQxRFx1MDQxRVx1MDQxMlx1MDQxQlx1MDQxNVx1MDQxRFx1MDQxMCcsXG4gICAgICAgICAgJyNmZGU2OGEnLFxuICAgICAgICAgICcjNzgzNTBmZWUnXG4gICAgICAgICk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbWluZUV4cGxvZGUnOiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2V4cGxvc2lvbicsIDAuNzgpO1xuICAgICAgICBjb25zdCBteCA9IGV2LmxhbmUgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1g7XG4gICAgICAgIGNvbnN0IG15ID0gdGhpcy5nZXRDZWxsWShldi5wb3MpO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxOTAsIDAuMDA5KTtcbiAgICAgICAgdGhpcy5zcGF3bkRlY2FsKCdzY29yY2gnLCBteCwgbXksIDMyKTtcbiAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShteCwgbXksIDB4ZmVmMDhhLCA0Nik7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUobXgsIG15LCAweGY5NzMxNiwgODYpO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ2VtYmVyJywgbXgsIG15LCAyMCwge1xuICAgICAgICAgIGNvbG9yOiAweGY5NzMxNixcbiAgICAgICAgICBzcGVlZE1pbjogNDUsXG4gICAgICAgICAgc3BlZWRNYXg6IDE3NSxcbiAgICAgICAgICBzaXplTWluOiA1LFxuICAgICAgICAgIHNpemVNYXg6IDExLFxuICAgICAgICAgIGxpZmVNaW46IDAuMjUsXG4gICAgICAgICAgbGlmZU1heDogMC41NSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BhcmsnLCBteCwgbXksIDE4LCB7XG4gICAgICAgICAgY29sb3I6IDB4ZmVmMDhhLFxuICAgICAgICAgIHNwZWVkTWluOiA4MCxcbiAgICAgICAgICBzcGVlZE1heDogMjIwLFxuICAgICAgICAgIHNpemVNaW46IDMsXG4gICAgICAgICAgc2l6ZU1heDogNixcbiAgICAgICAgICBsaWZlTWluOiAwLjIsXG4gICAgICAgICAgbGlmZU1heDogMC40OCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCBteCwgbXksIDEwLCB7XG4gICAgICAgICAgY29sb3I6IDB4MzM0MTU1LFxuICAgICAgICAgIHNwZWVkTWluOiAxNSxcbiAgICAgICAgICBzcGVlZE1heDogNjUsXG4gICAgICAgICAgc2l6ZU1pbjogMTIsXG4gICAgICAgICAgc2l6ZU1heDogMjIsXG4gICAgICAgICAgZ3JvdzogMjYsXG4gICAgICAgICAgbGlmZU1pbjogMC41LFxuICAgICAgICAgIGxpZmVNYXg6IDAuOTUsXG4gICAgICAgICAgYWxwaGE6IDAuNTgsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG14LCBteSAtIDQwLCAnXHVEODNEXHVEQ0E1IFx1MDQxMlx1MDQxN1x1MDQyMFx1MDQyQlx1MDQxMiBcdTA0MUNcdTA0MThcdTA0MURcdTA0MkIgKFx1MjIxMjEgSFApIScsICcjZmVmMDhhJywgJyM5YTM0MTJmMicpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2RlZmVuZGVyU2hvdCc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfdHVycmV0JywgMC43OCk7XG4gICAgICAgIGNvbnN0IGJ4ID0gNzY7XG4gICAgICAgIGNvbnN0IGJ5ID0gdGhpcy5nZXRDZWxsWSh0aGlzLmVuZ2luZS5zdGF0ZS5iYXNlUG9zKSArIDEyO1xuICAgICAgICBjb25zdCB0eCA9IGV2LmxhbmUgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1g7XG4gICAgICAgIGNvbnN0IHR5ID0gdGhpcy5nZXRDZWxsWShldi5wb3MpO1xuICAgICAgICB0aGlzLnNwYXduRGVmZW5kZXJCdWxsZXQoYngsIGJ5LCB0eCwgdHksIGV2LnN3YXJtSWQsIGV2LmtpbmQsIGV2LmtpbGxlZCk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgICAgdHgsXG4gICAgICAgICAgdHkgLSAzNixcbiAgICAgICAgICBldi5raWxsZWQgPyBgXHVEODNDXHVERkFGICR7U1dBUk1fVU5JVFNbZXYua2luZF0ubmFtZX0gXHUwNDIzXHUwNDFEXHUwNDE4XHUwNDI3XHUwNDIyXHUwNDFFXHUwNDE2XHUwNDE1XHUwNDFEIWAgOiAnXHVEODNDXHVERkFGIFx1MDQxMlx1MDQyQlx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxNVx1MDQxQiAoXHUyMjEyMSBIUCknLFxuICAgICAgICAgICcjYmFlNmZkJyxcbiAgICAgICAgICAnIzBjNGE2ZWYyJ1xuICAgICAgICApO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2Jpb21hc3NHYWluJzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9zd2FybScsIDAuNDgpO1xuICAgICAgICBjb25zdCBzeSA9IHRoaXMuZ2V0Q2VsbFkoZ2V0U3Bhd25Qb2ludENlbGwodGhpcy5lbmdpbmUuc3RhdGUuYmFzZVBvcykpO1xuICAgICAgICAvLyBPcmdhbmljIHB1bHNlIG9uIGJvdGggU3BvcmUgTmVzdHMgKyBhYnNvcmJpbmcgYmlvbWFzcyBvcmJzXG4gICAgICAgIGlmICh0aGlzLm5lc3RMZWZ0ICYmIHRoaXMubmVzdFJpZ2h0KSB7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IFt0aGlzLm5lc3RMZWZ0LCB0aGlzLm5lc3RSaWdodF0sXG4gICAgICAgICAgICBzY2FsZTogMC40NCxcbiAgICAgICAgICAgIGR1cmF0aW9uOiAxNzAsXG4gICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSgtTEFORV9PRkZTRVRfWCwgc3ksIDB4YTg1NWY3LCA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoTEFORV9PRkZTRVRfWCwgc3ksIDB4YTg1NWY3LCA1Mik7XG4gICAgICAgIHRoaXMuc3Bhd25CaW9tYXNzT3JicyhzeSwgZXYuYW1vdW50KTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIC1MQU5FX09GRlNFVF9YLCBzeSwgMTAsIHtcbiAgICAgICAgICBjb2xvcjogMHhjMDg0ZmMsXG4gICAgICAgICAgc3BlZWRNaW46IDI1LFxuICAgICAgICAgIHNwZWVkTWF4OiA4MCxcbiAgICAgICAgICBzaXplTWluOiA0LFxuICAgICAgICAgIHNpemVNYXg6IDgsXG4gICAgICAgICAgbGlmZU1pbjogMC40LFxuICAgICAgICAgIGxpZmVNYXg6IDAuOCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BvcmUnLCBMQU5FX09GRlNFVF9YLCBzeSwgMTAsIHtcbiAgICAgICAgICBjb2xvcjogMHhjMDg0ZmMsXG4gICAgICAgICAgc3BlZWRNaW46IDI1LFxuICAgICAgICAgIHNwZWVkTWF4OiA4MCxcbiAgICAgICAgICBzaXplTWluOiA0LFxuICAgICAgICAgIHNpemVNYXg6IDgsXG4gICAgICAgICAgbGlmZU1pbjogMC40LFxuICAgICAgICAgIGxpZmVNYXg6IDAuOCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoMCwgc3kgLSA0NiwgYFx1RDgzRVx1RERFQyArJHtldi5hbW91bnR9IFx1MDQxMVx1MDQxOFx1MDQxRVx1MDQxQ1x1MDQxMFx1MDQyMVx1MDQyMVx1MDQyQiAoJHtldi50b3RhbH0vOSlgLCAnI2U5ZDVmZicsICcjNTgxYzg3ZWUnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzd2FybVNwYXduJzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9zd2FybScsIDAuNik7XG4gICAgICAgIGNvbnN0IGx4ID0gZXYubGFuZSA9PT0gMCA/IC1MQU5FX09GRlNFVF9YIDogTEFORV9PRkZTRVRfWDtcbiAgICAgICAgY29uc3Qgc3kgPSB0aGlzLmdldENlbGxZKGV2LnBvcyk7XG4gICAgICAgIGNvbnN0IG5lc3QgPSBldi5sYW5lID09PSAwID8gdGhpcy5uZXN0TGVmdCA6IHRoaXMubmVzdFJpZ2h0O1xuICAgICAgICBpZiAobmVzdCkge1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICB0YXJnZXRzOiBuZXN0LFxuICAgICAgICAgICAgc2NhbGU6IDAuNDYsXG4gICAgICAgICAgICBkdXJhdGlvbjogMTYwLFxuICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIC8vIEJ1cnJvdyBwb3J0YWwgdm9ydGV4IHJpbmdzICsgZXJ1cHRpbmcgZGlydCAmIHNwb3Jlc1xuICAgICAgICBjb25zdCBwb3J0YWxDb2wgPSBldi5raW5kID09PSAncGxldmFrYScgPyAweDg0Y2MxNiA6IGV2LmtpbmQgPT09ICdiZWdlbW90JyA/IDB4Zjk3MzE2IDogMHhhODU1Zjc7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUobHgsIHN5LCBwb3J0YWxDb2wsIDY0KTtcbiAgICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDkwLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShseCwgc3ksIDB4ZjBhYmZjLCA0MCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Nwb3JlJywgbHgsIHN5LCAxOCwge1xuICAgICAgICAgIGNvbG9yOiBwb3J0YWxDb2wsXG4gICAgICAgICAgc3BlZWRNaW46IDQwLFxuICAgICAgICAgIHNwZWVkTWF4OiAxMzUsXG4gICAgICAgICAgc2l6ZU1pbjogNCxcbiAgICAgICAgICBzaXplTWF4OiA4LjUsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Ntb2tlJywgbHgsIHN5ICsgOCwgNywge1xuICAgICAgICAgIGNvbG9yOiAweDNmM2Y0NixcbiAgICAgICAgICBzcGVlZE1pbjogMTgsXG4gICAgICAgICAgc3BlZWRNYXg6IDU4LFxuICAgICAgICAgIHNpemVNaW46IDYsXG4gICAgICAgICAgc2l6ZU1heDogMTIsXG4gICAgICAgICAgZ3JvdzogMTQsXG4gICAgICAgICAgYWxwaGE6IDAuNDgsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGx4LCBzeSAtIDQwLCBgXHVEODNFXHVERDVBICske1NXQVJNX1VOSVRTW2V2LmtpbmRdLm5hbWUudG9VcHBlckNhc2UoKX1gLCAnI2YzZThmZicsICcjNTgxYzg3ZWUnKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzd2FybU1vdmUnOiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X3N3YXJtJywgMC40KTtcbiAgICAgICAgY29uc3QgbHggPSBldi5sYW5lID09PSAwID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgICAgICBjb25zdCBmcm9tWSA9IHRoaXMuZ2V0Q2VsbFkoZXYuZnJvbSk7XG4gICAgICAgIGNvbnN0IHRvWSA9IHRoaXMuZ2V0Q2VsbFkoZXYudG8pO1xuICAgICAgICBjb25zdCBjb2wgPSBldi5pc1J1c2ggPyAweGY1OWUwYiA6IGV2LmtpbmQgPT09ICdwbGV2YWthJyA/IDB4ODRjYzE2IDogMHhlZjQ0NDQ7XG4gICAgICAgIHRoaXMuZHJhd1RyYWlsQmVhbShseCwgZnJvbVksIGx4LCB0b1ksIGNvbCwgZXYuaXNSdXNoID8gOCA6IDUpO1xuICAgICAgICB0aGlzLmFuaW1hdGVTd2FybVN0ZXBCeVN0ZXAoZXYuc3dhcm1JZCwgZXYubGFuZSwgZXYuZnJvbSwgZXYudG8sIGV2LmtpbmQsICEhZXYuaXNSdXNoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdzd2FybVJ1c2gnOiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2FsYXJtJywgMC42OCk7XG4gICAgICAgIHRoaXMuc3dhcm1SdXNoTGluZXNUaW1lciA9IDAuNzI7XG4gICAgICAgIGNvbnN0IHB5ID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCB0aGlzLmVuZ2luZS5zdGF0ZS5iYXNlUG9zIC0gMikpO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxODAsIDAuMDA3NSk7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgcHksIDB4ZWY0NDQ0LCAxNTApO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIHB5LCAweGE4NTVmNywgMTA1KTtcbiAgICAgICAgLy8gRmxhc2ggY3JpbXNvbi1wdXJwbGUgc3VyZ2UgYXVyYSBvbiBldmVyeSBhY3RpdmUgYnVnXG4gICAgICAgIGZvciAoY29uc3Qgc3Ygb2YgdGhpcy5zd2FybVBvb2wudmFsdWVzKCkpIHtcbiAgICAgICAgICBpZiAoIXN2LmNvbnRhaW5lci5hY3RpdmUpIGNvbnRpbnVlO1xuICAgICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoc3YuY29udGFpbmVyLngsIHN2LmNvbnRhaW5lci55LCAweGQ5NDZlZiwgNDIpO1xuICAgICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnZW1iZXInLCBzdi5jb250YWluZXIueCwgc3YuY29udGFpbmVyLnksIDgsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGY0M2Y1ZSxcbiAgICAgICAgICAgIHNwZWVkTWluOiA0NSxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAxMzAsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdlbWJlcicsIDAsIHB5LCAyNCwgeyBjb2xvcjogMHhmNTllMGIsIHNwZWVkTWluOiA2MCwgc3BlZWRNYXg6IDE4NSB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBweSAtIDQ4LCAnXHUyNkExIFx1MDQyMFx1MDQyQlx1MDQxMlx1MDQxRVx1MDQxQSBcdTA0MjBcdTA0MUVcdTA0MkYgKCsxIFx1MDQyOFx1MDQxMFx1MDQxMyBcdTA0MTJcdTA0MjFcdTA0MTVcdTA0MUMpIScsICcjZmVmMDhhJywgJyM5OTFiMWJmMicpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgJ2FjaWRTaG90Jzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9zd2FybScsIDAuNjUpO1xuICAgICAgICBjb25zdCBzeCA9IGV2LmxhbmUgPT09IDAgPyAtTEFORV9PRkZTRVRfWCA6IExBTkVfT0ZGU0VUX1g7XG4gICAgICAgIGNvbnN0IHN5ID0gdGhpcy5nZXRDZWxsWShldi5mcm9tUG9zKTtcbiAgICAgICAgY29uc3QgdHkgPSB0aGlzLmdldENlbGxZKE1hdGgubWF4KDAsIGV2LnRvUG9zKSkgKyAxNjtcbiAgICAgICAgLy8gQnJpZWYgc3BpdCBsdW5nZSBhbmltYXRpb24gb24gdGhlIGZpcmluZyBcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzBcbiAgICAgICAgZm9yIChjb25zdCBzdyBvZiB0aGlzLmVuZ2luZS5zdGF0ZS5zd2FybXMpIHtcbiAgICAgICAgICBpZiAoc3cua2luZCA9PT0gJ3BsZXZha2EnICYmIHN3LmxhbmUgPT09IGV2LmxhbmUgJiYgc3cucG9zID09PSBldi5mcm9tUG9zKSB7XG4gICAgICAgICAgICBjb25zdCBzdiA9IHRoaXMuc3dhcm1Qb29sLmdldChzdy5pZCk7XG4gICAgICAgICAgICBpZiAoc3YpIHtcbiAgICAgICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgICAgICB0YXJnZXRzOiBzdi5zcHJpdGUsXG4gICAgICAgICAgICAgICAgc2NhbGVYOiAwLjM3LFxuICAgICAgICAgICAgICAgIHNjYWxlWTogMC4zNyxcbiAgICAgICAgICAgICAgICB5OiAtMTYsXG4gICAgICAgICAgICAgICAgZHVyYXRpb246IDExNSxcbiAgICAgICAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zcGF3bkFjaWRQcm9qZWN0aWxlKHN4LCBzeSAtIDEwLCBzeCAqIDAuNDUsIHR5KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdtZWxlZUF0dGFjayc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfc3dhcm0nLCAwLjc0KTtcbiAgICAgICAgY29uc3QgbHggPSBldi5sYW5lID09PSAwID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgICAgICBjb25zdCBweSA9IHRoaXMuZ2V0Q2VsbFkoTWF0aC5tYXgoMCwgZXYucG9zKSkgKyAyMDtcbiAgICAgICAgY29uc3QgaXNCcnV0ZSA9IGV2LmtpbmQgPT09ICdiZWdlbW90JztcbiAgICAgICAgdGhpcy5zcGF3bk1lbGVlTHVuZ2UoZXYubGFuZSwgZXYucG9zLCBldi5raW5kKTtcbiAgICAgICAgaWYgKGlzQnJ1dGUpIHtcbiAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxOTAsIDAuMDA5NSk7XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShseCwgcHksIDB4Zjk3MzE2LCA4MCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZShseCwgcHksIDB4ZWY0NDQ0LCA1Mik7XG4gICAgICAgIH1cbiAgICAgICAgLy8gQ2xhdyBpbXBhY3Qgc2xhc2ggYXJjXG4gICAgICAgIGNvbnN0IHNsYXNoID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNy41KTtcbiAgICAgICAgc2xhc2gubGluZVN0eWxlKGlzQnJ1dGUgPyA1LjUgOiAzLjgsIGlzQnJ1dGUgPyAweGY5NzMxNiA6IDB4ZmNhNWE1LCAwLjk1KTtcbiAgICAgICAgc2xhc2gubGluZUJldHdlZW4obHggLSAyNCwgcHkgKyAxOCwgbHggKyAyNCwgcHkgLSAxOCk7XG4gICAgICAgIHNsYXNoLmxpbmVCZXR3ZWVuKGx4IC0gMTQsIHB5ICsgMjIsIGx4ICsgMjgsIHB5IC0gOCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogc2xhc2gsXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IDMwMCxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzbGFzaC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Nwb3JlJywgbHgsIHB5LCBpc0JydXRlID8gMjAgOiAxNCwge1xuICAgICAgICAgIGNvbG9yOiBpc0JydXRlID8gMHhmOTczMTYgOiAweGVmNDQ0NCxcbiAgICAgICAgICBzcGVlZE1pbjogNDUsXG4gICAgICAgICAgc3BlZWRNYXg6IDE1NSxcbiAgICAgICAgICBzaXplTWluOiA0LFxuICAgICAgICAgIHNpemVNYXg6IDguNSxcbiAgICAgICAgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAndHVycmV0QmxvY2snOiB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X3R1cnJldCcsIDAuOCk7XG4gICAgICAgIHRoaXMuYmFzZVNoaWVsZEZsYXNoVGltZXIgPSAwLjU1O1xuICAgICAgICBjb25zdCBweSA9IHRoaXMuZ2V0Q2VsbFkoTWF0aC5tYXgoMCwgZXYucG9zKSkgKyAzNDtcbiAgICAgICAgLy8gQ291bnRlci1maXJlIG11enpsZSBmbGFzaCArIGRlZmVuc2l2ZSBlbWVyYWxkIHNoaWVsZCBhYnNvcnB0aW9uIGJ1cnN0XG4gICAgICAgIHRoaXMuZHJhd0xhc2VyVHJhY2VyKDAsIHB5LCAwLCBweSArIDQ4LCAweDRhZGU4MCk7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgcHksIDB4MjJjNTVlLCA3OCk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc3BhcmsnLCAwLCBweSwgMjAsIHsgY29sb3I6IDB4NGFkZTgwLCBzcGVlZE1pbjogNTAsIHNwZWVkTWF4OiAxNjUgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCAwLCBweSwgNywge1xuICAgICAgICAgIGNvbG9yOiAweDk0YTNiOCxcbiAgICAgICAgICBzcGVlZE1pbjogMjAsXG4gICAgICAgICAgc3BlZWRNYXg6IDY1LFxuICAgICAgICAgIHNpemVNaW46IDgsXG4gICAgICAgICAgc2l6ZU1heDogMTUsXG4gICAgICAgICAgZ3JvdzogMTgsXG4gICAgICAgICAgYWxwaGE6IDAuNDgsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KDAsIHB5IC0gMTAyLCBgXHVEODNEXHVERUUxIFx1MDQyMlx1MDQyM1x1MDQyMFx1MDQxNVx1MDQxQlx1MDQyQyBcdTA0MUZcdTA0MUVcdTA0MTNcdTA0MUJcdTA0MUVcdTA0MjJcdTA0MThcdTA0MUJcdTA0MTAgXHUwNDIzXHUwNDIwXHUwNDFFXHUwNDFEICgke2V2LnR1cnJldHNMZWZ0fS8ke01BWF9UVVJSRVRTfSlgLCAnI2JiZjdkMCcsICcjMTQ1MzJkZjInKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlICdwb3dlckhpdCc6IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfYWxhcm0nLCAwLjcyKTtcbiAgICAgICAgdGhpcy5iYXNlUG93ZXJIaXRUaW1lciA9IDAuNjU7XG4gICAgICAgIGNvbnN0IHB5ID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCBldi5wb3MpKTtcbiAgICAgICAgdGhpcy5mbGFzaEJhc2VEYW1hZ2UoKTtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTc1LCAwLjAwOCk7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgcHksIDB4Zjk3MzE2LCA3Nik7XG4gICAgICAgIHRoaXMuc3Bhd25FbGVjdHJpY0FyYygtNzIsIHB5IC0gMTgsIDY4LCBweSArIDEyLCAweDM4YmRmOCwgMi42KTtcbiAgICAgICAgdGhpcy5zcGF3bkVsZWN0cmljQXJjKDU4LCBweSAtIDI0LCAtNDQsIHB5ICsgMjQsIDB4Zjk3MzE2LCAyLjYpO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3NwYXJrJywgMCwgcHksIDIyLCB7IGNvbG9yOiAweGY5NzMxNiwgc3BlZWRNaW46IDYwLCBzcGVlZE1heDogMTkwIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Ntb2tlJywgMCwgcHksIDgsIHtcbiAgICAgICAgICBjb2xvcjogMHgxZTI5M2IsXG4gICAgICAgICAgc3BlZWRNaW46IDIwLFxuICAgICAgICAgIHNwZWVkTWF4OiA2NSxcbiAgICAgICAgICBzaXplTWluOiAxMCxcbiAgICAgICAgICBzaXplTWF4OiAxOCxcbiAgICAgICAgICBncm93OiAyMCxcbiAgICAgICAgICBhbHBoYTogMC41MixcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoMCwgcHkgLSA4NiwgYFx1RDgzRFx1RENBNSBcdTA0MUNcdTA0MUVcdTA0MjlcdTA0MURcdTA0MUVcdTA0MjFcdTA0MjJcdTA0MkMgXHUyMjEyMSAoJHtldi5wb3dlckxlZnR9LzYpYCwgJyNmZWQ3YWEnLCAnIzlhMzQxMmYyJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnYmFzZVJvbGxiYWNrJzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9hbGFybScsIDAuOSk7XG4gICAgICAgIGNvbnN0IHB5ID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCBldi50bykpO1xuICAgICAgICB0aGlzLmZsYXNoQmFzZURhbWFnZSgpO1xuICAgICAgICB0aGlzLmFuaW1hdGVCYXNlTW92ZShldi5mcm9tLCBldi50bywgeyByb2xsYmFjazogdHJ1ZSB9KTtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjcwLCAwLjAxMyk7XG4gICAgICAgIHRoaXMuc3Bhd25TaG9ja3dhdmUoMCwgcHksIDB4ZWY0NDQ0LCA5Nik7XG4gICAgICAgIHRoaXMuc3Bhd25FbGVjdHJpY0FyYygtOTAsIHB5IC0gMTQsIDkwLCBweSArIDE2LCAweGVmNDQ0NCwgMyk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnZW1iZXInLCAwLCBweSwgMjQsIHsgY29sb3I6IDB4ZWY0NDQ0LCBzcGVlZE1pbjogNjAsIHNwZWVkTWF4OiAyMDAgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCAwLCBweSArIDEwLCAxMiwge1xuICAgICAgICAgIGNvbG9yOiAweDFlMjkzYixcbiAgICAgICAgICBzcGVlZE1pbjogMjUsXG4gICAgICAgICAgc3BlZWRNYXg6IDgwLFxuICAgICAgICAgIHNpemVNaW46IDEyLFxuICAgICAgICAgIHNpemVNYXg6IDIyLFxuICAgICAgICAgIGdyb3c6IDI0LFxuICAgICAgICAgIGFscGhhOiAwLjU1LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgwLCBweSAtIDkwLCBgXHVEODNEXHVEQzgwIFx1MDQxRVx1MDQyMlx1MDQxQVx1MDQxMFx1MDQyMiBcdTA0MTFcdTA0MTBcdTA0MTdcdTA0MkI6IFx1MDQxQVx1MDQxQi4gJHtldi5mcm9tfSBcdTIxOTIgJHtldi50b30hYCwgJyNmZWNhY2EnLCAnIzdmMWQxZGYyJyk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSAnbGF1bmNoJzpcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfbGF1bmNoJywgMC44NSk7XG4gICAgICAgIHRoaXMubWFudWFsRm9jdXNDZWxsID0gMjA7XG4gICAgICAgIHRoaXMudXBkYXRlQ2FtZXJhRnJhbWluZyhmYWxzZSk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDUwMCwgMC4wMSk7XG4gICAgICAgIHRoaXMubGF1bmNoQWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5sYXVuY2hQcm9ncmVzcyA9IDA7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc3dhcm1WaWN0b3J5Jzoge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3NmeF9leHBsb3Npb24nLCAwLjkpO1xuICAgICAgICBjb25zdCBieSA9IHRoaXMuZ2V0Q2VsbFkoTWF0aC5tYXgoMCwgdGhpcy5lbmdpbmUuc3RhdGUuYmFzZVBvcykpO1xuICAgICAgICB0aGlzLm1hbnVhbEZvY3VzQ2VsbCA9IE1hdGgubWF4KDAsIHRoaXMuZW5naW5lLnN0YXRlLmJhc2VQb3MpO1xuICAgICAgICB0aGlzLnVwZGF0ZUNhbWVyYUZyYW1pbmcoZmFsc2UpO1xuICAgICAgICB0aGlzLmZsYXNoQmFzZURhbWFnZSgpO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSg1MDAsIDAuMDIpO1xuICAgICAgICB0aGlzLnNwYXduU2hvY2t3YXZlKDAsIGJ5LCAweGVmNDQ0NCwgMTQ1KTtcbiAgICAgICAgdGhpcy5zcGF3blNob2Nrd2F2ZSgwLCBieSwgMHhmOTczMTYsIDk1KTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdlbWJlcicsIDAsIGJ5LCA0MCwgeyBjb2xvcjogMHhlZjQ0NDQsIHNwZWVkTWluOiA3MCwgc3BlZWRNYXg6IDI0MCwgc2l6ZU1pbjogNSwgc2l6ZU1heDogMTIgfSk7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCAwLCBieSwgMTgsIHtcbiAgICAgICAgICBjb2xvcjogMHgxZTI5M2IsXG4gICAgICAgICAgc3BlZWRNaW46IDMwLFxuICAgICAgICAgIHNwZWVkTWF4OiA5NSxcbiAgICAgICAgICBzaXplTWluOiAxNCxcbiAgICAgICAgICBzaXplTWF4OiAyNixcbiAgICAgICAgICBncm93OiAyOCxcbiAgICAgICAgICBhbHBoYTogMC42MixcbiAgICAgICAgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfTtcblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdGV4dDogc3RyaW5nLFxuICAgIGNvbG9yID0gJyNmZmZmZmYnLFxuICAgIGJnQ29sb3IgPSAnIzBmMTcyYWVlJ1xuICApOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3RlZWxEaXNwbGF5LCBEZWphVnUgU2Fucywgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTIuNXB4JyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogYmdDb2xvcixcbiAgICAgICAgcGFkZGluZzogeyB4OiA3LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjEpXG4gICAgICAuc2V0U2NhbGUoMC43NSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgc2NhbGU6IDEuMDQsXG4gICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgICAgIHk6IHkgLSA1OCxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogNzQwLFxuICAgICAgICAgIGRlbGF5OiAyNjAsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNob2Nrd2F2ZSh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlciwgbWF4UmFkaXVzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHgsIHksIDEwLCBjb2xvciwgMCkuc2V0U3Ryb2tlU3R5bGUoMywgY29sb3IsIDAuOTUpLnNldERlcHRoKDE2KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHJhZGl1czogbWF4UmFkaXVzLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMzQwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gcmluZy5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdUcmFpbEJlYW0oeDE6IG51bWJlciwgeTE6IG51bWJlciwgeDI6IG51bWJlciwgeTI6IG51bWJlciwgY29sb3I6IG51bWJlciwgd2lkdGg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJlYW0gPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICBiZWFtLmxpbmVTdHlsZSh3aWR0aCArIDQsIGNvbG9yLCAwLjI2KTtcbiAgICBiZWFtLmxpbmVCZXR3ZWVuKHgxLCB5MSwgeDIsIHkyKTtcbiAgICBiZWFtLmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIDAuODgpO1xuICAgIGJlYW0ubGluZUJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBiZWFtLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gYmVhbS5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdMYXNlclRyYWNlcih4MTogbnVtYmVyLCB5MTogbnVtYmVyLCB4MjogbnVtYmVyLCB5MjogbnVtYmVyLCBjb2xvciA9IDB4MjJjNTVlKTogdm9pZCB7XG4gICAgY29uc3QgdHJhY2VyID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG4gICAgdHJhY2VyLmxpbmVTdHlsZSg5LCBjb2xvciwgMC4zMik7XG4gICAgdHJhY2VyLmxpbmVCZXR3ZWVuKHgxLCB5MSwgeDIsIHkyKTtcbiAgICB0cmFjZXIubGluZVN0eWxlKDMuNSwgY29sb3IsIDEpO1xuICAgIHRyYWNlci5saW5lQmV0d2Vlbih4MSwgeTEsIHgyLCB5Mik7XG4gICAgdHJhY2VyLmxpbmVTdHlsZSgxLjUsIDB4ZmZmZmZmLCAxKTtcbiAgICB0cmFjZXIubGluZUJldHdlZW4oeDEsIHkxLCB4MiwgeTIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0cmFjZXIsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzMDAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0cmFjZXIuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXJ0aWNsZXNBbmRWZngoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIDEuIERlY2FscyAoc2NvcmNoIG1hcmtzLCBhY2lkIHNwbGF0dGVycyksIEJhc2UgdHJlYWQgbWFya3MgJiBjZWxsIHN0ZXAgZmxhc2hlc1xuICAgIHRoaXMuZGVjYWxHZnguY2xlYXIoKTtcblxuICAgIC8vIFN0YW1wZWQgcGFyYWxsZWwgY2F0ZXJwaWxsYXIgdHJlYWQgbWFya3MgYWxvbmcgQmFzZSBtb3ZlbWVudCBwYXRoXG4gICAgZm9yIChsZXQgaSA9IHRoaXMudHJlYWRNYXJrcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgdG0gPSB0aGlzLnRyZWFkTWFya3NbaV07XG4gICAgICB0bS5saWZlIC09IGR0O1xuICAgICAgaWYgKHRtLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnRyZWFkTWFya3Muc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHJhdGlvID0gTWF0aC5taW4oMSwgdG0ubGlmZSAvICh0bS5tYXhMaWZlICogMC41NSkpO1xuICAgICAgLy8gTGVmdCAmIHJpZ2h0IGhlYXZ5IGNhdGVycGlsbGFyIHRyZWFkIGJhcnNcbiAgICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEyMCwgMTIwXSkge1xuICAgICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxTdHlsZSgweDA5MGQxNCwgMC41MiAqIHJhdGlvKTtcbiAgICAgICAgdGhpcy5kZWNhbEdmeC5maWxsUmVjdChzaWRlIC0gMTUsIHRtLnkgLSAzLCAzMCwgNik7XG4gICAgICAgIHRoaXMuZGVjYWxHZnguZmlsbFN0eWxlKHRtLmNvbG9yLCAwLjI4ICogcmF0aW8pO1xuICAgICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxSZWN0KHNpZGUgLSAxMywgdG0ueSAtIDEuNSwgMjYsIDMpO1xuICAgICAgfVxuICAgICAgLy8gU3VidGxlIGRpcmVjdGlvbmFsIGNoZXZyb24gaW4gY2VudGVyIGJldHdlZW4gdHJlYWRzXG4gICAgICBjb25zdCBjaGV2RGlyID0gdG0uZGlyOyAvLyAtMSB1cCwgKzEgZG93blxuICAgICAgdGhpcy5kZWNhbEdmeC5saW5lU3R5bGUoMi4yLCB0bS5jb2xvciwgMC4zNCAqIHJhdGlvKTtcbiAgICAgIHRoaXMuZGVjYWxHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmRlY2FsR2Z4Lm1vdmVUbygtMTgsIHRtLnkgLSBjaGV2RGlyICogNSk7XG4gICAgICB0aGlzLmRlY2FsR2Z4LmxpbmVUbygwLCB0bS55ICsgY2hldkRpciAqIDUpO1xuICAgICAgdGhpcy5kZWNhbEdmeC5saW5lVG8oMTgsIHRtLnkgLSBjaGV2RGlyICogNSk7XG4gICAgICB0aGlzLmRlY2FsR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBTdGVwLWJ5LXN0ZXAgY2VsbCBoaWdobGlnaHQgZmxhc2hlcyBhcyBCYXNlIGxlYXZlcyAvIHBhc3NlcyAvIGFycml2ZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5jZWxsU3RlcEZsYXNoZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZsID0gdGhpcy5jZWxsU3RlcEZsYXNoZXNbaV07XG4gICAgICBmbC5saWZlIC09IGR0O1xuICAgICAgaWYgKGZsLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLmNlbGxTdGVwRmxhc2hlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgcmF0aW8gPSBmbC5saWZlIC8gZmwubWF4TGlmZTtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRDZWxsWShNYXRoLm1heCgwLCBmbC5jZWxsKSk7XG4gICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxTdHlsZShmbC5jb2xvciwgMC4xNCAqIHJhdGlvKTtcbiAgICAgIHRoaXMuZGVjYWxHZnguZmlsbFJvdW5kZWRSZWN0KC0xNDQsIGN5IC0gNDUsIDI4OCwgOTAsIDYpO1xuICAgICAgdGhpcy5kZWNhbEdmeC5saW5lU3R5bGUoMi42LCBmbC5jb2xvciwgMC43MiAqIHJhdGlvKTtcbiAgICAgIHRoaXMuZGVjYWxHZnguc3Ryb2tlUm91bmRlZFJlY3QoLTE0NCwgY3kgLSA0NSwgMjg4LCA5MCwgNik7XG4gICAgICAvLyBDb3JuZXIgbG9jay1pbiBicmFja2V0c1xuICAgICAgY29uc3QgYnIgPSAxNjtcbiAgICAgIHRoaXMuZGVjYWxHZngubGluZVN0eWxlKDMuNSwgMHhmZmZmZmYsIDAuNTUgKiByYXRpbyk7XG4gICAgICBmb3IgKGNvbnN0IHN4IG9mIFstMSwgMV0pIHtcbiAgICAgICAgZm9yIChjb25zdCBzeSBvZiBbLTEsIDFdKSB7XG4gICAgICAgICAgY29uc3QgY3ggPSBzeCAqIDE0NDtcbiAgICAgICAgICBjb25zdCBieSA9IGN5ICsgc3kgKiA0NTtcbiAgICAgICAgICB0aGlzLmRlY2FsR2Z4LmxpbmVCZXR3ZWVuKGN4LCBieSwgY3ggLSBzeCAqIGJyLCBieSk7XG4gICAgICAgICAgdGhpcy5kZWNhbEdmeC5saW5lQmV0d2VlbihjeCwgYnksIGN4LCBieSAtIHN5ICogYnIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZGVjYWxzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBkID0gdGhpcy5kZWNhbHNbaV07XG4gICAgICBkLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAoZC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5kZWNhbHMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHJhdGlvID0gTWF0aC5taW4oMSwgZC5saWZlIC8gMS41KTtcbiAgICAgIGlmIChkLmtpbmQgPT09ICdzY29yY2gnKSB7XG4gICAgICAgIHRoaXMuZGVjYWxHZnguZmlsbFN0eWxlKDB4MDkwYjEwLCAwLjUyICogcmF0aW8pO1xuICAgICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxDaXJjbGUoZC54LCBkLnksIGQucmFkaXVzKTtcbiAgICAgICAgdGhpcy5kZWNhbEdmeC5maWxsU3R5bGUoMHg3YzJkMTIsIDAuMjIgKiByYXRpbyk7XG4gICAgICAgIHRoaXMuZGVjYWxHZnguZmlsbENpcmNsZShkLngsIGQueSwgZC5yYWRpdXMgKiAwLjY1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZGVjYWxHZnguZmlsbFN0eWxlKDB4NGQ3YzBmLCAwLjQ1ICogcmF0aW8pO1xuICAgICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxFbGxpcHNlKGQueCwgZC55LCBkLnJhZGl1cyAqIDEuOSwgZC5yYWRpdXMgKiAxLjMpO1xuICAgICAgICB0aGlzLmRlY2FsR2Z4LmZpbGxTdHlsZSgweGEzZTYzNSwgMC4zNSAqIHJhdGlvKTtcbiAgICAgICAgdGhpcy5kZWNhbEdmeC5maWxsQ2lyY2xlKGQueCArIDUsIGQueSAtIDMsIGQucmFkaXVzICogMC40KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAxYi4gRmx5aW5nIENoYXNtIEJyaWRnZSBCZWFtcyAmIHdlbGRpbmcgaW1wYWN0IGNob3Jlb2dyYXBoeVxuICAgIGlmICh0aGlzLmNoYXNtQmVhbUdmeCkge1xuICAgICAgdGhpcy5jaGFzbUJlYW1HZnguY2xlYXIoKTtcbiAgICAgIGZvciAobGV0IGkgPSB0aGlzLmNoYXNtQnVpbGRCZWFtcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgICBjb25zdCBiID0gdGhpcy5jaGFzbUJ1aWxkQmVhbXNbaV07XG4gICAgICAgIGlmIChiLmRlbGF5ID4gMCkge1xuICAgICAgICAgIGIuZGVsYXkgLT0gZHQ7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgYi5lbGFwc2VkICs9IGR0O1xuICAgICAgICBjb25zdCB0ID0gTWF0aC5taW4oMSwgYi5lbGFwc2VkIC8gYi5kdXJhdGlvbik7XG4gICAgICAgIGNvbnN0IGVhc2UgPSAxIC0gTWF0aC5wb3coMSAtIHQsIDMpO1xuICAgICAgICBjb25zdCBhcmNMaWZ0ID0gTWF0aC5zaW4odCAqIE1hdGguUEkpICogMjg7XG4gICAgICAgIGNvbnN0IGJ4ID0gUGhhc2VyLk1hdGguTGluZWFyKGIuc3RhcnRYLCBiLnRhcmdldFgsIGVhc2UpO1xuICAgICAgICBjb25zdCBieSA9IFBoYXNlci5NYXRoLkxpbmVhcihiLnN0YXJ0WSwgYi50YXJnZXRZLCBlYXNlKSAtIGFyY0xpZnQ7XG4gICAgICAgIGNvbnN0IHNjYWxlID0gMC43MiArIDAuMzQgKiBNYXRoLnNpbih0ICogTWF0aC5QSSkgKyAwLjI4ICogZWFzZTtcbiAgICAgICAgY29uc3QgYmVhbVcgPSAyNjYgKiBNYXRoLm1pbigxLjA2LCBzY2FsZSk7XG4gICAgICAgIGNvbnN0IGJlYW1IID0gKDgyIC8gTWF0aC5tYXgoMSwgYi50b3RhbFNlZ21lbnRzKSkgKiAwLjkyO1xuXG4gICAgICAgIC8vIERyb3Agc2hhZG93IG92ZXIgYWJ5c3NcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFN0eWxlKDB4MDIwNjE3LCAwLjQ1ICogKDEgLSAwLjMgKiBNYXRoLnNpbih0ICogTWF0aC5QSSkpKTtcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFJvdW5kZWRSZWN0KGJ4IC0gYmVhbVcgKiAwLjUgKyA0LCBieSArIGFyY0xpZnQgKiAwLjU1IC0gYmVhbUggKiAwLjUgKyA4LCBiZWFtVywgYmVhbUgsIDMpO1xuXG4gICAgICAgIC8vIEhlYXZ5IHN0ZWVsIGJyaWRnZSBkZWNrIHNlZ21lbnQgZmx5aW5nIGludG8gcGxhY2VcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFN0eWxlKDB4MzM0MTU1LCAwLjk2KTtcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFJvdW5kZWRSZWN0KGJ4IC0gYmVhbVcgKiAwLjUsIGJ5IC0gYmVhbUggKiAwLjUsIGJlYW1XLCBiZWFtSCwgMyk7XG4gICAgICAgIHRoaXMuY2hhc21CZWFtR2Z4LmZpbGxTdHlsZSgweGY1OWUwYiwgMC45KTtcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFJlY3QoYnggLSBiZWFtVyAqIDAuNSArIDQsIGJ5IC0gYmVhbUggKiAwLjUgKyAyLCBiZWFtVyAtIDgsIDQpO1xuICAgICAgICB0aGlzLmNoYXNtQmVhbUdmeC5maWxsUmVjdChieCAtIGJlYW1XICogMC41ICsgNCwgYnkgKyBiZWFtSCAqIDAuNSAtIDYsIGJlYW1XIC0gOCwgNCk7XG4gICAgICAgIHRoaXMuY2hhc21CZWFtR2Z4LmxpbmVTdHlsZSgyLjIsIDB4ZmVmMDhhLCAwLjk1KTtcbiAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguc3Ryb2tlUm91bmRlZFJlY3QoYnggLSBiZWFtVyAqIDAuNSwgYnkgLSBiZWFtSCAqIDAuNSwgYmVhbVcsIGJlYW1ILCAzKTtcblxuICAgICAgICAvLyBUd2luIGdsb3dpbmcgcmFpbCBjb25uZWN0b3JzIG9uIHRoZSBmbHlpbmcgZGVjayBtb2R1bGVcbiAgICAgICAgZm9yIChjb25zdCBseCBvZiBbLUxBTkVfT0ZGU0VUX1gsIExBTkVfT0ZGU0VUX1hdKSB7XG4gICAgICAgICAgdGhpcy5jaGFzbUJlYW1HZnguZmlsbFN0eWxlKDB4OTRhM2I4LCAwLjk1KTtcbiAgICAgICAgICB0aGlzLmNoYXNtQmVhbUdmeC5maWxsUmVjdChieCArIGx4IC0gMjQsIGJ5IC0gYmVhbUggKiAwLjUsIDYsIGJlYW1IKTtcbiAgICAgICAgICB0aGlzLmNoYXNtQmVhbUdmeC5maWxsUmVjdChieCArIGx4ICsgMTgsIGJ5IC0gYmVhbUggKiAwLjUsIDYsIGJlYW1IKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0ID49IDEgJiYgIWIubGFuZGVkKSB7XG4gICAgICAgICAgYi5sYW5kZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMub25DaGFzbUJlYW1MYW5kZWQoYik7XG4gICAgICAgICAgdGhpcy5jaGFzbUJ1aWxkQmVhbXMuc3BsaWNlKGksIDEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gRHluYW1pYyBwYXJ0aWNsZXMgJiBlbGVjdHJpYyBhcmNzXG4gICAgdGhpcy52ZnhHZnguY2xlYXIoKTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmxpZmUgPD0gMCkge1xuICAgICAgICB0aGlzLnBhcnRpY2xlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgdCA9IHAubGlmZSAvIHAubWF4TGlmZTtcbiAgICAgIGNvbnN0IGRyYWdQb3cgPSBNYXRoLnBvdyhwLmRyYWcsIGR0ICogNjApO1xuICAgICAgcC52eCAqPSBkcmFnUG93O1xuICAgICAgcC52eSAqPSBkcmFnUG93O1xuICAgICAgcC54ICs9IHAudnggKiBkdDtcbiAgICAgIHAueSArPSBwLnZ5ICogZHQ7XG4gICAgICBwLnNpemUgPSBNYXRoLm1heCgwLjUsIHAuc2l6ZSArIHAuZ3JvdyAqIGR0KTtcbiAgICAgIGNvbnN0IGEgPSBwLmFscGhhICogdDtcblxuICAgICAgaWYgKHAua2luZCA9PT0gJ3NwYXJrJykge1xuICAgICAgICBjb25zdCB0YWlsWCA9IHAueCAtIHAudnggKiAwLjA0NTtcbiAgICAgICAgY29uc3QgdGFpbFkgPSBwLnkgLSBwLnZ5ICogMC4wNDU7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmxpbmVTdHlsZShwLnNpemUgKiAwLjY1LCBwLmNvbG9yLCBhKTtcbiAgICAgICAgdGhpcy52ZnhHZngubGluZUJldHdlZW4ocC54LCBwLnksIHRhaWxYLCB0YWlsWSk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxTdHlsZSgweGZmZmZmZiwgYSAqIDAuODUpO1xuICAgICAgICB0aGlzLnZmeEdmeC5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnNpemUgKiAwLjM1KTtcbiAgICAgIH0gZWxzZSBpZiAocC5raW5kID09PSAnZW1iZXInKSB7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxTdHlsZShwLmNvbG9yLCBhICogMC40NSk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxDaXJjbGUocC54LCBwLnksIHAuc2l6ZSAqIDEuNDUpO1xuICAgICAgICB0aGlzLnZmeEdmeC5maWxsU3R5bGUoMHhmZWYwOGEsIGEpO1xuICAgICAgICB0aGlzLnZmeEdmeC5maWxsQ2lyY2xlKHAueCwgcC55LCBwLnNpemUgKiAwLjY1KTtcbiAgICAgIH0gZWxzZSBpZiAocC5raW5kID09PSAnc3BvcmUnKSB7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxTdHlsZShwLmNvbG9yLCBhICogMC4zOCk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxDaXJjbGUocC54LCBwLnksIHAuc2l6ZSAqIDEuMzUpO1xuICAgICAgICB0aGlzLnZmeEdmeC5maWxsU3R5bGUocC5jb2xvciwgYSk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxDaXJjbGUocC54LCBwLnksIHAuc2l6ZSAqIDAuNik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBzbW9rZSAvIHN0ZWFtXG4gICAgICAgIHRoaXMudmZ4R2Z4LmZpbGxTdHlsZShwLmNvbG9yLCBhKTtcbiAgICAgICAgdGhpcy52ZnhHZnguZmlsbENpcmNsZShwLngsIHAueSwgcC5zaXplKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5hcmNzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBhcmMgPSB0aGlzLmFyY3NbaV07XG4gICAgICBhcmMubGlmZSAtPSBkdDtcbiAgICAgIGlmIChhcmMubGlmZSA8PSAwKSB7XG4gICAgICAgIHRoaXMuYXJjcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgYSA9IGFyYy5saWZlIC8gYXJjLm1heExpZmU7XG4gICAgICB0aGlzLnZmeEdmeC5saW5lU3R5bGUoYXJjLndpZHRoICsgMywgYXJjLmNvbG9yLCBhICogMC4zNSk7XG4gICAgICB0aGlzLnZmeEdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMudmZ4R2Z4Lm1vdmVUbyhhcmMucG9pbnRzWzBdLngsIGFyYy5wb2ludHNbMF0ueSk7XG4gICAgICBmb3IgKGxldCBrID0gMTsgayA8IGFyYy5wb2ludHMubGVuZ3RoOyBrKyspIHtcbiAgICAgICAgdGhpcy52ZnhHZngubGluZVRvKGFyYy5wb2ludHNba10ueCwgYXJjLnBvaW50c1trXS55KTtcbiAgICAgIH1cbiAgICAgIHRoaXMudmZ4R2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgdGhpcy52ZnhHZngubGluZVN0eWxlKGFyYy53aWR0aCAqIDAuNywgMHhmZmZmZmYsIGEgKiAwLjk1KTtcbiAgICAgIHRoaXMudmZ4R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy52ZnhHZngubW92ZVRvKGFyYy5wb2ludHNbMF0ueCwgYXJjLnBvaW50c1swXS55KTtcbiAgICAgIGZvciAobGV0IGsgPSAxOyBrIDwgYXJjLnBvaW50cy5sZW5ndGg7IGsrKykge1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lVG8oYXJjLnBvaW50c1trXS54LCBhcmMucG9pbnRzW2tdLnkpO1xuICAgICAgfVxuICAgICAgdGhpcy52ZnhHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIDMuIEdsb2JhbCByZWQtcHVycGxlIHNwZWVkIGxpbmVzIGR1cmluZyBcdTAwQUJcdTA0MjBcdTA0NEJcdTA0MzJcdTA0M0VcdTA0M0EgXHUwNDIwXHUwNDNFXHUwNDRGXHUwMEJCXG4gICAgaWYgKHRoaXMuc3dhcm1SdXNoTGluZXNUaW1lciA+IDApIHtcbiAgICAgIGNvbnN0IHJhdGlvID0gdGhpcy5zd2FybVJ1c2hMaW5lc1RpbWVyIC8gMC43MjtcbiAgICAgIGNvbnN0IGNlbnRlclkgPSB0aGlzLmJhc2VDb250YWluZXIgPyB0aGlzLmJhc2VDb250YWluZXIueSArIDEyMCA6IHRoaXMuZ2V0Q2VsbFkoMik7XG4gICAgICBjb25zdCB3YXZlWSA9IGNlbnRlclkgKyAocmF0aW8gLSAwLjUpICogNDIwO1xuICAgICAgdGhpcy52ZnhHZnguZmlsbFN0eWxlKDB4YTg1NWY3LCAwLjE0ICogcmF0aW8pO1xuICAgICAgdGhpcy52ZnhHZnguZmlsbFJlY3QoLTE1Niwgd2F2ZVkgLSAzOCwgMzEyLCA3Nik7XG4gICAgICB0aGlzLnZmeEdmeC5saW5lU3R5bGUoMywgMHhmNDNmNWUsIDAuNzUgKiByYXRpbyk7XG4gICAgICB0aGlzLnZmeEdmeC5saW5lQmV0d2VlbigtMTU2LCB3YXZlWSAtIDM4LCAxNTYsIHdhdmVZIC0gMzgpO1xuXG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IDE0OyBzKyspIHtcbiAgICAgICAgY29uc3Qgc3ggPSAtMTQwICsgKChzICogNTMpICUgMjgwKTtcbiAgICAgICAgY29uc3Qgc3kgPSBjZW50ZXJZIC0gMjYwICsgKChzICogOTcgKyB0aGlzLmVsYXBzZWRUaW1lICogNzgwKSAlIDUyMCk7XG4gICAgICAgIGNvbnN0IGxlbiA9IDM2ICsgKHMgJSA0KSAqIDE2O1xuICAgICAgICBjb25zdCBsaW5lQ29sID0gcyAlIDIgPT09IDAgPyAweGY0M2Y1ZSA6IDB4YzA4NGZjO1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lU3R5bGUoMi40LCBsaW5lQ29sLCAwLjY4ICogcmF0aW8pO1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lQmV0d2VlbihzeCwgc3ksIHN4LCBzeSArIGxlbik7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IHN2IG9mIHRoaXMuc3dhcm1Qb29sLnZhbHVlcygpKSB7XG4gICAgICAgIGlmICghc3YuY29udGFpbmVyLmFjdGl2ZSkgY29udGludWU7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmxpbmVTdHlsZSgyLjUsIDB4ZjQzZjVlLCAwLjggKiByYXRpbyk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmxpbmVCZXR3ZWVuKHN2LmNvbnRhaW5lci54IC0gMTYsIHN2LmNvbnRhaW5lci55IC0gMTAsIHN2LmNvbnRhaW5lci54IC0gMTYsIHN2LmNvbnRhaW5lci55ICsgMzQpO1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lU3R5bGUoMi41LCAweGMwODRmYywgMC44ICogcmF0aW8pO1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lQmV0d2Vlbihzdi5jb250YWluZXIueCArIDE2LCBzdi5jb250YWluZXIueSAtIDEwLCBzdi5jb250YWluZXIueCArIDE2LCBzdi5jb250YWluZXIueSArIDM0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBPdmVyZHJpdmUgc3BlZWQgc3RyZWFrcyBhcm91bmQgQmFzZSBkdXJpbmcgKzIgQm9vc3RcbiAgICBpZiAodGhpcy5iYXNlTW92ZUlzQm9vc3QgJiYgdGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyID4gMCAmJiB0aGlzLmJhc2VDb250YWluZXIpIHtcbiAgICAgIGNvbnN0IGJ5ID0gdGhpcy5iYXNlQ29udGFpbmVyLnk7XG4gICAgICBjb25zdCBiQWxwaGEgPSBNYXRoLm1pbigxLCB0aGlzLmJhc2VNb3ZlTW90aW9uVGltZXIgKiAyKTtcbiAgICAgIGZvciAobGV0IHMgPSAwOyBzIDwgNjsgcysrKSB7XG4gICAgICAgIGNvbnN0IHNpZGUgPSBzICUgMiA9PT0gMCA/IC0xIDogMTtcbiAgICAgICAgY29uc3Qgc3ggPSBzaWRlICogKDEyNiArIChzICUgMykgKiAxNCk7XG4gICAgICAgIGNvbnN0IHN5ID0gYnkgLSA1MCArICgocyAqIDQxICsgdGhpcy5lbGFwc2VkVGltZSAqIDY0MCkgJSAxNDApO1xuICAgICAgICB0aGlzLnZmeEdmeC5saW5lU3R5bGUoMi4yLCAweGZkYmE3NCwgMC43MiAqIGJBbHBoYSk7XG4gICAgICAgIHRoaXMudmZ4R2Z4LmxpbmVCZXR3ZWVuKHN4LCBzeSwgc3gsIHN5ICsgMzIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzaW1VcGRhdGUoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgKz0gZHQ7XG4gICAgY29uc3QgdGltZVNlYyA9IHRoaXMuZWxhcHNlZFRpbWU7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGU7XG4gICAgY29uc3QgcHVsc2UgPSAwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRpbWVTZWMgKiA0LjUpO1xuXG4gICAgLy8gVGltZXJzIGZvciBCYXNlICYgQ2hhc20gVkZYIHN0YXRlc1xuICAgIGlmICh0aGlzLmJhc2VNb3ZlTW90aW9uVGltZXIgPiAwKSB0aGlzLmJhc2VNb3ZlTW90aW9uVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmJhc2VNb3ZlTW90aW9uVGltZXIgLSBkdCk7XG4gICAgaWYgKHRoaXMuYmFzZUVuZ2luZUdsb3cgPiAwKSB0aGlzLmJhc2VFbmdpbmVHbG93ID0gTWF0aC5tYXgoMCwgdGhpcy5iYXNlRW5naW5lR2xvdyAtIGR0ICogMS4xNSk7XG4gICAgaWYgKHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciA+IDApIHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuYmFzZVBvd2VyU3VyZ2VUaW1lciAtIGR0KTtcbiAgICBpZiAodGhpcy5iYXNlUG93ZXJIaXRUaW1lciA+IDApIHRoaXMuYmFzZVBvd2VySGl0VGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmJhc2VQb3dlckhpdFRpbWVyIC0gZHQpO1xuICAgIGlmICh0aGlzLmJhc2VTaGllbGRGbGFzaFRpbWVyID4gMCkgdGhpcy5iYXNlU2hpZWxkRmxhc2hUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuYmFzZVNoaWVsZEZsYXNoVGltZXIgLSBkdCk7XG4gICAgaWYgKHRoaXMuc2lsb0Z1ZWxGbGFzaFRpbWVyID4gMCkgdGhpcy5zaWxvRnVlbEZsYXNoVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnNpbG9GdWVsRmxhc2hUaW1lciAtIGR0KTtcbiAgICBpZiAodGhpcy5zd2FybVJ1c2hMaW5lc1RpbWVyID4gMCkgdGhpcy5zd2FybVJ1c2hMaW5lc1RpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5zd2FybVJ1c2hMaW5lc1RpbWVyIC0gZHQpO1xuICAgIGlmICh0aGlzLmJhc2VIaXRGbGFzaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5iYXNlSGl0Rmxhc2hUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmJhc2VIaXRGbGFzaFRpbWVyIDw9IDAgJiYgdGhpcy5iYXNlQ3Jhd2xlclNwcml0ZSkge1xuICAgICAgICB0aGlzLmJhc2VDcmF3bGVyU3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IHZpcyBvZiB0aGlzLmNoYXNtVmlzdWFscy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHZpcy53ZWxkRmxhc2ggPiAwKSB2aXMud2VsZEZsYXNoID0gTWF0aC5tYXgoMCwgdmlzLndlbGRGbGFzaCAtIGR0ICogMy4yKTtcbiAgICAgIGlmICh2aXMuY29tcGxldGVGbGFzaCA+IDApIHZpcy5jb21wbGV0ZUZsYXNoID0gTWF0aC5tYXgoMCwgdmlzLmNvbXBsZXRlRmxhc2ggLSBkdCAqIDEuMzUpO1xuICAgICAgaWYgKHZpcy5sb2NrQW5pbSA8IDEgJiYgdmlzLmNvbXBsZXRlRmxhc2ggPiAwKSB7XG4gICAgICAgIHZpcy5sb2NrQW5pbSA9IE1hdGgubWluKDEsIHZpcy5sb2NrQW5pbSArIGR0ICogMy40KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUcmFjayBhY3R1YWwgQmFzZSB2ZWxvY2l0eSAtPiBzcGluIHRyZWFkcyAxOjEgd2l0aCBncm91bmQsIHN0YW1wIHRyZWFkIG1hcmtzICYga2ljayB1cCBkdXN0L2V4aGF1c3RcbiAgICBpZiAodGhpcy5iYXNlQ29udGFpbmVyKSB7XG4gICAgICBjb25zdCBjdXJZID0gdGhpcy5iYXNlQ29udGFpbmVyLnk7XG4gICAgICBjb25zdCBkeSA9IGN1clkgLSB0aGlzLmJhc2VQcmV2WTtcbiAgICAgIHRoaXMuYmFzZVByZXZZID0gY3VyWTtcbiAgICAgIGNvbnN0IGFic0R5ID0gTWF0aC5hYnMoZHkpO1xuICAgICAgaWYgKGFic0R5ID4gMC4wOCAmJiBhYnNEeSA8IDE4MCkge1xuICAgICAgICAvLyBOZWdhdGl2ZSBkeSA9IGNsaW1iaW5nIFVQIC0+IGNsZWF0cyBzY3JvbGwgZG93bndhcmQgKCtwaGFzZSkgcmVsYXRpdmUgdG8gaHVsbFxuICAgICAgICB0aGlzLmJhc2VUcmVhZFBoYXNlIC09IGR5ICogMS4yNTtcbiAgICAgICAgY29uc3QgbW92ZURpciA9IGR5IDwgMCA/IC0xIDogMTtcbiAgICAgICAgdGhpcy5iYXNlVHJlYWRNYXJrQWNjICs9IGFic0R5O1xuICAgICAgICBpZiAodGhpcy5iYXNlVHJlYWRNYXJrQWNjID49IDE0KSB7XG4gICAgICAgICAgdGhpcy5iYXNlVHJlYWRNYXJrQWNjID0gMDtcbiAgICAgICAgICBjb25zdCB0cmFpbENvbCA9IHRoaXMuYmFzZU1vdmVJc1JvbGxiYWNrXG4gICAgICAgICAgICA/IDB4ZWY0NDQ0XG4gICAgICAgICAgICA6IHRoaXMuYmFzZU1vdmVJc0Jvb3N0XG4gICAgICAgICAgICA/IDB4Zjk3MzE2XG4gICAgICAgICAgICA6IG1vdmVEaXIgPiAwXG4gICAgICAgICAgICA/IDB4ZmJiZjI0XG4gICAgICAgICAgICA6IDB4MzhiZGY4O1xuICAgICAgICAgIGlmICh0aGlzLnRyZWFkTWFya3MubGVuZ3RoID4gNTYpIHRoaXMudHJlYWRNYXJrcy5zaGlmdCgpO1xuICAgICAgICAgIHRoaXMudHJlYWRNYXJrcy5wdXNoKHtcbiAgICAgICAgICAgIHg6IDAsXG4gICAgICAgICAgICB5OiBjdXJZIC0gbW92ZURpciAqIDQyLFxuICAgICAgICAgICAgZGlyOiBtb3ZlRGlyLFxuICAgICAgICAgICAgY29sb3I6IHRyYWlsQ29sLFxuICAgICAgICAgICAgbGlmZTogMi42LFxuICAgICAgICAgICAgbWF4TGlmZTogMi42LFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5iYXNlRHVzdEFjYyArPSBkdDtcbiAgICAgICAgaWYgKHRoaXMuYmFzZUR1c3RBY2MgPj0gMC4wMzIpIHtcbiAgICAgICAgICB0aGlzLmJhc2VEdXN0QWNjID0gMDtcbiAgICAgICAgICBjb25zdCByZWFyWSA9IGN1clkgLSBtb3ZlRGlyICogNTI7XG4gICAgICAgICAgY29uc3Qgc3ByYXlBbmdsZUNlbnRlciA9IG1vdmVEaXIgPCAwID8gTWF0aC5QSSAqIDAuNSA6IC1NYXRoLlBJICogMC41O1xuICAgICAgICAgIGZvciAoY29uc3Qgc2lkZSBvZiBbLTEyMCwgMTIwXSkge1xuICAgICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIHNpZGUsIHJlYXJZLCAxLCB7XG4gICAgICAgICAgICAgIGNvbG9yOiB0aGlzLmJhc2VNb3ZlSXNCb29zdCA/IDB4ZDk3NzA2IDogMHg3ODcxNmMsXG4gICAgICAgICAgICAgIHNwZWVkTWluOiAyMixcbiAgICAgICAgICAgICAgc3BlZWRNYXg6IDY1LFxuICAgICAgICAgICAgICBzaXplTWluOiA1LFxuICAgICAgICAgICAgICBzaXplTWF4OiAxMSxcbiAgICAgICAgICAgICAgZ3JvdzogMTYsXG4gICAgICAgICAgICAgIGFuZ2xlTWluOiBzcHJheUFuZ2xlQ2VudGVyIC0gMC41NSxcbiAgICAgICAgICAgICAgYW5nbGVNYXg6IHNwcmF5QW5nbGVDZW50ZXIgKyAwLjU1LFxuICAgICAgICAgICAgICBsaWZlTWluOiAwLjMyLFxuICAgICAgICAgICAgICBsaWZlTWF4OiAwLjYyLFxuICAgICAgICAgICAgICBhbHBoYTogMC40NCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAodGhpcy5iYXNlTW92ZUlzQm9vc3QgfHwgdGhpcy5iYXNlTW92ZUlzUm9sbGJhY2sgPyAwLjg1IDogMC40NSkpIHtcbiAgICAgICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcGFyaycsIHNpZGUsIHJlYXJZLCAxLCB7XG4gICAgICAgICAgICAgICAgY29sb3I6IHRoaXMuYmFzZU1vdmVJc1JvbGxiYWNrID8gMHhlZjQ0NDQgOiB0aGlzLmJhc2VNb3ZlSXNCb29zdCA/IDB4ZmJiZjI0IDogMHg3ZGQzZmMsXG4gICAgICAgICAgICAgICAgc3BlZWRNaW46IDQwLFxuICAgICAgICAgICAgICAgIHNwZWVkTWF4OiAxMTUsXG4gICAgICAgICAgICAgICAgc2l6ZU1pbjogMi41LFxuICAgICAgICAgICAgICAgIHNpemVNYXg6IDQuNSxcbiAgICAgICAgICAgICAgICBhbmdsZU1pbjogc3ByYXlBbmdsZUNlbnRlciAtIDAuNixcbiAgICAgICAgICAgICAgICBhbmdsZU1heDogc3ByYXlBbmdsZUNlbnRlciArIDAuNixcbiAgICAgICAgICAgICAgICBsaWZlTWluOiAwLjE2LFxuICAgICAgICAgICAgICAgIGxpZmVNYXg6IDAuMzQsXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBUd2luIGV4aGF1c3Qgc3RhY2tzIGJpbGxvd2luZyB3aGlsZSBlbmdpbmUgZHJpdmVzIHRoZSBjcmF3bGVyXG4gICAgICAgICAgZm9yIChjb25zdCBleCBvZiBbLTk0LCA5NF0pIHtcbiAgICAgICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCBleCwgY3VyWSArIDU2LCAxLCB7XG4gICAgICAgICAgICAgIGNvbG9yOiB0aGlzLmJhc2VNb3ZlSXNCb29zdCA/IDB4ZmRiYTc0IDogdGhpcy5iYXNlTW92ZUlzUm9sbGJhY2sgPyAweDY0NzQ4YiA6IDB4Y2JkNWUxLFxuICAgICAgICAgICAgICBzcGVlZE1pbjogMjgsXG4gICAgICAgICAgICAgIHNwZWVkTWF4OiA3MixcbiAgICAgICAgICAgICAgc2l6ZU1pbjogNixcbiAgICAgICAgICAgICAgc2l6ZU1heDogMTIsXG4gICAgICAgICAgICAgIGdyb3c6IDE4LFxuICAgICAgICAgICAgICBhbmdsZU1pbjogTWF0aC5QSSAqIDAuMzIsXG4gICAgICAgICAgICAgIGFuZ2xlTWF4OiBNYXRoLlBJICogMC42OCxcbiAgICAgICAgICAgICAgbGlmZU1pbjogMC4zOCxcbiAgICAgICAgICAgICAgbGlmZU1heDogMC43MixcbiAgICAgICAgICAgICAgYWxwaGE6IHRoaXMuYmFzZU1vdmVJc0Jvb3N0ID8gMC41NSA6IDAuMzgsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmICh0aGlzLmJhc2VNb3ZlSXNCb29zdCkge1xuICAgICAgICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ2VtYmVyJywgZXgsIGN1clkgKyA1NCwgMSwge1xuICAgICAgICAgICAgICAgIGNvbG9yOiAweGY5NzMxNixcbiAgICAgICAgICAgICAgICBzcGVlZE1pbjogNDUsXG4gICAgICAgICAgICAgICAgc3BlZWRNYXg6IDExMCxcbiAgICAgICAgICAgICAgICBzaXplTWluOiAzLFxuICAgICAgICAgICAgICAgIHNpemVNYXg6IDUuNSxcbiAgICAgICAgICAgICAgICBhbmdsZU1pbjogTWF0aC5QSSAqIDAuMzgsXG4gICAgICAgICAgICAgICAgYW5nbGVNYXg6IE1hdGguUEkgKiAwLjYyLFxuICAgICAgICAgICAgICAgIGxpZmVNaW46IDAuMTYsXG4gICAgICAgICAgICAgICAgbGlmZU1heDogMC4zMixcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMS4gQW1iaWVudCB3b3JsZC1zcGFjZSBzbW9nIG1vdGVzLCB0cmFja3NpZGUgaW5kdXN0cmlhbCBsYW1wcyAmIHN0ZWFtIHZlbnRzXG4gICAgdGhpcy5zbW9nR2Z4LmNsZWFyKCk7XG4gICAgY29uc3Qgc21vZ01pblkgPSAtMjgwO1xuICAgIGNvbnN0IHNtb2dNYXhZID0gQk9BUkRfVE9UQUxfSCArIDM0MDtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5zbW9nTW90ZXMpIHtcbiAgICAgIG0ueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0ueSA8IHNtb2dNaW5ZKSB7XG4gICAgICAgIG0ueSA9IHNtb2dNYXhZO1xuICAgICAgICBtLnggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyMjAwO1xuICAgICAgfVxuICAgICAgaWYgKG0ueCA8IC0xMTgwKSBtLnggPSAxMTgwO1xuICAgICAgaWYgKG0ueCA+IDExODApIG0ueCA9IC0xMTgwO1xuICAgICAgdGhpcy5zbW9nR2Z4LmZpbGxTdHlsZShtLmNvbG9yLCBtLmFscGhhKTtcbiAgICAgIHRoaXMuc21vZ0dmeC5maWxsQ2lyY2xlKG0ueCwgbS55LCBtLnIpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1dvcmxkTGFtcHModGltZVNlYyk7XG5cbiAgICAvLyBTdWJ0bGUgcGVyaW9kaWMgc3RlYW0gLyBzbW9nIHB1ZmZzIGZyb20gdHJhY2tzaWRlIGluZHVzdHJpYWwgcGlwZSB2ZW50c1xuICAgIHRoaXMud29ybGRWZW50QWNjICs9IGR0O1xuICAgIGlmICh0aGlzLndvcmxkVmVudEFjYyA+PSAwLjQyKSB7XG4gICAgICB0aGlzLndvcmxkVmVudEFjYyA9IDA7XG4gICAgICBjb25zdCB2ZW50Q2VsbHMgPSBbMCwgNCwgNywgMTIsIDE2LCAyMF07XG4gICAgICBjb25zdCB2YyA9IHZlbnRDZWxsc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiB2ZW50Q2VsbHMubGVuZ3RoKV07XG4gICAgICBjb25zdCBzaWRlID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/IC0yMTIgOiAyMDg7XG4gICAgICBjb25zdCB2eSA9IHRoaXMuZ2V0Q2VsbFkodmMpICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjQ7XG4gICAgICBjb25zdCB2ZW50Q29sID0gdmMgPj0gMTMgPyAweGNmZmFmZSA6IHZjID49IDUgPyAweGEzZTYzNSA6IDB4ZDZkM2QxO1xuICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIHNpZGUsIHZ5LCAxLCB7XG4gICAgICAgIGNvbG9yOiB2ZW50Q29sLFxuICAgICAgICBzcGVlZE1pbjogMTAsXG4gICAgICAgIHNwZWVkTWF4OiAyNCxcbiAgICAgICAgc2l6ZU1pbjogNSxcbiAgICAgICAgc2l6ZU1heDogMTAsXG4gICAgICAgIGdyb3c6IDE1LFxuICAgICAgICBhbmdsZU1pbjogc2lkZSA8IDAgPyBNYXRoLlBJICogMC43MiA6IC1NYXRoLlBJICogMC4yOCxcbiAgICAgICAgYW5nbGVNYXg6IHNpZGUgPCAwID8gTWF0aC5QSSAqIDEuMjggOiBNYXRoLlBJICogMC4yOCxcbiAgICAgICAgbGlmZU1pbjogMC43NSxcbiAgICAgICAgbGlmZU1heDogMS4zNSxcbiAgICAgICAgYWxwaGE6IDAuMTksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAyLiBBbWJpZW50IEJhc2Ugc3RlYW0gdmVudHMsIENoYXNtIHRveGljIG1pc3QsIFNwb3JlIE5lc3Qgc3BvcmVzICYgU2lsbyBjcnlvZ2VuaWMgc3RlYW1cbiAgICB0aGlzLnN0ZWFtRW1pdEFjYyArPSBkdDtcbiAgICBjb25zdCBzdGVhbUludGVydmFsID0gdGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyID4gMCA/IDAuMDggOiBzdC5wb3dlciA+PSA0ID8gMC4yMiA6IDAuMzY7XG4gICAgaWYgKHRoaXMuc3RlYW1FbWl0QWNjID49IHN0ZWFtSW50ZXJ2YWwgJiYgdGhpcy5iYXNlQ29udGFpbmVyKSB7XG4gICAgICB0aGlzLnN0ZWFtRW1pdEFjYyA9IDA7XG4gICAgICBjb25zdCBieSA9IHRoaXMuYmFzZUNvbnRhaW5lci55O1xuICAgICAgY29uc3Qgc21va2VDb2wgPSBzdC5wb3dlciA9PT0gMCA/IDB4MzM0MTU1IDogc3QucG93ZXIgPj0gNCA/IDB4Y2ZmYWZlIDogMHhjYmQ1ZTE7XG4gICAgICBmb3IgKGNvbnN0IHNpZGUgb2YgWy05NCwgOTRdKSB7XG4gICAgICAgIHRoaXMuZW1pdFBhcnRpY2xlcygnc21va2UnLCBzaWRlLCBieSArIDU2LCAxLCB7XG4gICAgICAgICAgY29sb3I6IHNtb2tlQ29sLFxuICAgICAgICAgIHNwZWVkTWluOiAxNCxcbiAgICAgICAgICBzcGVlZE1heDogMzQsXG4gICAgICAgICAgc2l6ZU1pbjogNSxcbiAgICAgICAgICBzaXplTWF4OiA5LFxuICAgICAgICAgIGdyb3c6IDE0LFxuICAgICAgICAgIGFuZ2xlTWluOiBNYXRoLlBJICogMC4zMixcbiAgICAgICAgICBhbmdsZU1heDogTWF0aC5QSSAqIDAuNjgsXG4gICAgICAgICAgbGlmZU1pbjogMC41LFxuICAgICAgICAgIGxpZmVNYXg6IDAuOSxcbiAgICAgICAgICBhbHBoYTogdGhpcy5iYXNlTW92ZU1vdGlvblRpbWVyID4gMCA/IDAuNDIgOiAwLjI0LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSaXNpbmcgdG94aWMgaW5kdXN0cmlhbCBtaXN0ICYgZW1iZXJzIGZyb20gdW5jbGVhcmVkIGNoYXNtc1xuICAgIHRoaXMuY2hhc21NaXN0QWNjICs9IGR0O1xuICAgIGlmICh0aGlzLmNoYXNtTWlzdEFjYyA+PSAwLjI0KSB7XG4gICAgICB0aGlzLmNoYXNtTWlzdEFjYyA9IDA7XG4gICAgICBmb3IgKGNvbnN0IGNoIG9mIHN0LmNoYXNtcykge1xuICAgICAgICBpZiAoY2guY2xlYXJlZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGN5ID0gdGhpcy5nZXRDZWxsWShjaC5jZWxsKTtcbiAgICAgICAgY29uc3QgcnggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyMzA7XG4gICAgICAgIGNvbnN0IHJ5ID0gY3kgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0NDtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIHJ4LCByeSwgMSwge1xuICAgICAgICAgIGNvbG9yOiBNYXRoLnJhbmRvbSgpIDwgMC41NSA/IDB4NjVhMzBkIDogMHhkOTc3MDYsXG4gICAgICAgICAgc3BlZWRNaW46IDgsXG4gICAgICAgICAgc3BlZWRNYXg6IDIyLFxuICAgICAgICAgIHNpemVNaW46IDcsXG4gICAgICAgICAgc2l6ZU1heDogMTUsXG4gICAgICAgICAgZ3JvdzogMTQsXG4gICAgICAgICAgYW5nbGVNaW46IC1NYXRoLlBJICogMC44LFxuICAgICAgICAgIGFuZ2xlTWF4OiAtTWF0aC5QSSAqIDAuMixcbiAgICAgICAgICBsaWZlTWluOiAwLjcsXG4gICAgICAgICAgbGlmZU1heDogMS4yNSxcbiAgICAgICAgICBhbHBoYTogMC4yLFxuICAgICAgICB9KTtcbiAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjM1KSB7XG4gICAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdlbWJlcicsIHJ4ICogMC43LCBjeSArIDgsIDEsIHtcbiAgICAgICAgICAgIGNvbG9yOiAweGY5NzMxNixcbiAgICAgICAgICAgIHNwZWVkTWluOiAxNCxcbiAgICAgICAgICAgIHNwZWVkTWF4OiAzOCxcbiAgICAgICAgICAgIHNpemVNaW46IDIsXG4gICAgICAgICAgICBzaXplTWF4OiA0LFxuICAgICAgICAgICAgYW5nbGVNaW46IC1NYXRoLlBJICogMC43NSxcbiAgICAgICAgICAgIGFuZ2xlTWF4OiAtTWF0aC5QSSAqIDAuMjUsXG4gICAgICAgICAgICBsaWZlTWluOiAwLjQ1LFxuICAgICAgICAgICAgbGlmZU1heDogMC44NSxcbiAgICAgICAgICAgIGFscGhhOiAwLjcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmFtYmllbnRFbWl0QWNjICs9IGR0O1xuICAgIGlmICh0aGlzLmFtYmllbnRFbWl0QWNjID49IDAuMjgpIHtcbiAgICAgIHRoaXMuYW1iaWVudEVtaXRBY2MgPSAwO1xuICAgICAgLy8gUmlzaW5nIHRveGljIHNwb3JlcyBmcm9tIFNwYXduIFBvaW50IG5lc3RzXG4gICAgICBpZiAodGhpcy5uZXN0TGVmdCAmJiB0aGlzLm5lc3RSaWdodCkge1xuICAgICAgICBjb25zdCBuZXN0WCA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyB0aGlzLm5lc3RMZWZ0LnggOiB0aGlzLm5lc3RSaWdodC54O1xuICAgICAgICBjb25zdCBuZXN0WSA9IHRoaXMubmVzdExlZnQueTtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzcG9yZScsIG5lc3RYLCBuZXN0WSwgMSwge1xuICAgICAgICAgIGNvbG9yOiAweGMwODRmYyxcbiAgICAgICAgICBzcGVlZE1pbjogMTIsXG4gICAgICAgICAgc3BlZWRNYXg6IDMwLFxuICAgICAgICAgIHNpemVNaW46IDIuNSxcbiAgICAgICAgICBzaXplTWF4OiA1LFxuICAgICAgICAgIGFuZ2xlTWluOiAtTWF0aC5QSSAqIDAuODUsXG4gICAgICAgICAgYW5nbGVNYXg6IC1NYXRoLlBJICogMC4xNSxcbiAgICAgICAgICBsaWZlTWluOiAwLjY1LFxuICAgICAgICAgIGxpZmVNYXg6IDEuMSxcbiAgICAgICAgICBhbHBoYTogMC42NSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICAvLyBDcnlvZ2VuaWMgc3RlYW0gZnJvbSBSb2NrZXQgU2lsbyB3aGVuIGZ1ZWxlZCA+PSAxXG4gICAgICBpZiAoc3Qucm9ja2V0RnVlbCA+IDApIHtcbiAgICAgICAgY29uc3Qgc3kgPSB0aGlzLmdldENlbGxZKDIwKTtcbiAgICAgICAgY29uc3Qgc2lkZSA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAtNTIgOiA1MjtcbiAgICAgICAgdGhpcy5lbWl0UGFydGljbGVzKCdzbW9rZScsIHNpZGUsIHN5ICsgMTgsIDEsIHtcbiAgICAgICAgICBjb2xvcjogc3Qucm9ja2V0RnVlbCA+PSBST0NLRVRfRlVFTF9UQVJHRVQgPyAweGZlZjNjNyA6IDB4ZDFmYWU1LFxuICAgICAgICAgIHNwZWVkTWluOiAxMixcbiAgICAgICAgICBzcGVlZE1heDogMjgsXG4gICAgICAgICAgc2l6ZU1pbjogNixcbiAgICAgICAgICBzaXplTWF4OiAxMSxcbiAgICAgICAgICBncm93OiAxNCxcbiAgICAgICAgICBhbmdsZU1pbjogLU1hdGguUEkgKiAwLjgsXG4gICAgICAgICAgYW5nbGVNYXg6IC1NYXRoLlBJICogMC4yLFxuICAgICAgICAgIGxpZmVNaW46IDAuNTUsXG4gICAgICAgICAgbGlmZU1heDogMC45NSxcbiAgICAgICAgICBhbHBoYTogMC4yOCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gQW5pbWF0ZSBCYXNlIG92ZXJsYXlzLCBlbmdpbmVlciBpZGxlIGJyZWF0aGluZyAmIHR1cnJldCB0cmFja2luZ1xuICAgIGlmICh0aGlzLmJhc2VDb250YWluZXIpIHtcbiAgICAgIHRoaXMuZHJhd0Jhc2VEeW5hbWljT3ZlcmxheXModGltZVNlYyk7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aW1lU2VjICogMy40KSAqIDEuNjtcbiAgICAgIHRoaXMubG9naXN0U3ByaXRlLnkgPSAtOCArIGJvYjtcbiAgICAgIHRoaXMuZGVmZW5kZXJTcHJpdGUueSA9IC04IC0gYm9iO1xuXG4gICAgICAvLyBTdWJ0bGUgc3dpdmVsIG9mIG1vdW50ZWQgdHVycmV0cyB0b3dhcmQgbmVhcmVzdCBzd2FybSB0aHJlYXRcbiAgICAgIGxldCBuZWFyZXN0WCA9IDA7XG4gICAgICBsZXQgbmVhcmVzdFkgPSB0aGlzLmJhc2VDb250YWluZXIueSArIDE4MDtcbiAgICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgICAgZm9yIChjb25zdCBzdyBvZiBzdC5zd2FybXMpIHtcbiAgICAgICAgY29uc3Qgc3ggPSBzdy5sYW5lID09PSAwID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgICAgICBjb25zdCBzeSA9IHRoaXMuZ2V0Q2VsbFkoc3cucG9zKTtcbiAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3Qoc3gsIHN5IC0gdGhpcy5iYXNlQ29udGFpbmVyLnkpO1xuICAgICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICAgIG5lYXJlc3RYID0gc3g7XG4gICAgICAgICAgbmVhcmVzdFkgPSBzeTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZm9yIChjb25zdCB0cyBvZiB0aGlzLnR1cnJldFNwcml0ZXMpIHtcbiAgICAgICAgaWYgKGJlc3REaXN0IDwgNTAwKSB7XG4gICAgICAgICAgY29uc3QgZHggPSBuZWFyZXN0WCAtIHRzLng7XG4gICAgICAgICAgY29uc3QgZHkgPSBuZWFyZXN0WSAtICh0aGlzLmJhc2VDb250YWluZXIueSArIDM0KTtcbiAgICAgICAgICBjb25zdCB0YXJnZXRSb3QgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLmF0YW4yKGR5LCBkeCkgLSBNYXRoLlBJICogMC41LCAtMC43NSwgMC43NSk7XG4gICAgICAgICAgdHMucm90YXRpb24gPSBQaGFzZXIuTWF0aC5MaW5lYXIodHMucm90YXRpb24sIHRhcmdldFJvdCwgTWF0aC5taW4oMSwgZHQgKiA2KSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdHMucm90YXRpb24gPSBNYXRoLnNpbih0aW1lU2VjICogMS40ICsgdHMueCAqIDAuMDUpICogMC4xNjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIEFuaW1hdGUgU3BvcmUgTmVzdHMgYnJlYXRoaW5nICYgTWluZSBwdWxzaW5nIExFRHNcbiAgICBpZiAodGhpcy5uZXN0TGVmdCAmJiB0aGlzLm5lc3RSaWdodCkge1xuICAgICAgY29uc3QgbmVzdFNjYWxlID0gMC4zMyArIDAuMDIgKiBNYXRoLnNpbih0aW1lU2VjICogMy42KTtcbiAgICAgIHRoaXMubmVzdExlZnQuc2V0U2NhbGUobmVzdFNjYWxlKTtcbiAgICAgIHRoaXMubmVzdFJpZ2h0LnNldFNjYWxlKG5lc3RTY2FsZSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBtdiBvZiB0aGlzLm1pbmVQb29sLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCB0aHJlYXROZWFyID0gc3Quc3dhcm1zLnNvbWUoXG4gICAgICAgIChzKSA9PiBzLmxhbmUgPT09IG12LmxhbmUgJiYgTWF0aC5hYnMocy5wb3MgLSBtdi5wb3MpIDw9IDFcbiAgICAgICk7XG4gICAgICBjb25zdCBibGlua1NwZWVkID0gdGhyZWF0TmVhciA/IDEzIDogNTtcbiAgICAgIGNvbnN0IGJsaW5rID0gMC41ICsgMC41ICogTWF0aC5zaW4odGltZVNlYyAqIGJsaW5rU3BlZWQgKyBtdi5wb3MpO1xuICAgICAgbXYubGVkLnNldEFscGhhKDAuNDUgKyAwLjU1ICogYmxpbmspO1xuICAgICAgbXYubGVkR2xvdy5zZXRBbHBoYSgwLjE4ICsgMC41NSAqIGJsaW5rKTtcbiAgICAgIG12LmxlZEdsb3cuc2V0U2NhbGUoMC44NSArIDAuMzUgKiBibGluayk7XG4gICAgICBtdi5yYWRhci5zZXRTY2FsZSgwLjg4ICsgMC4xOCAqIGJsaW5rKTtcbiAgICAgIG12LnJhZGFyLnNldFN0cm9rZVN0eWxlKDEuOCwgdGhyZWF0TmVhciA/IDB4ZWY0NDQ0IDogMHhmNTllMGIsIDAuNDUgKyAwLjUgKiBibGluayk7XG4gICAgfVxuXG4gICAgLy8gNS4gQm9hcmQgd29ybGQtc3BhY2UgRDYgcm9sbCBhbmltYXRpb25cbiAgICBpZiAodGhpcy5ib2FyZERpZVZpc2libGVUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYm9hcmREaWVWaXNpYmxlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5iYXNlQ29udGFpbmVyKSB7XG4gICAgICAgIHRoaXMuYm9hcmREaWVDb250YWluZXIuc2V0UG9zaXRpb24oLTE1OCwgdGhpcy5iYXNlQ29udGFpbmVyLnkgLSAyMCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5ib2FyZERpZVJvbGxpbmcpIHtcbiAgICAgICAgdGhpcy5ib2FyZERpZVRpbWVyICs9IGR0O1xuICAgICAgICBpZiAodGhpcy5ib2FyZERpZVRpbWVyID49IDAuMDY1KSB7XG4gICAgICAgICAgdGhpcy5ib2FyZERpZVRpbWVyID0gMDtcbiAgICAgICAgICB0aGlzLmJvYXJkRGllRmFjZSA9IDEgKyAoKHRoaXMuYm9hcmREaWVGYWNlICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNCkpICUgNik7XG4gICAgICAgICAgdGhpcy5yZWRyYXdCb2FyZERpZSgpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYm9hcmREaWVDb250YWluZXIuc2V0Um90YXRpb24oTWF0aC5zaW4odGltZVNlYyAqIDMwKSAqIDAuMjIpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmJvYXJkRGllVmlzaWJsZVRpbWVyIDw9IDAuMzUpIHtcbiAgICAgICAgdGhpcy5ib2FyZERpZUNvbnRhaW5lci5zZXRBbHBoYShNYXRoLm1heCgwLCB0aGlzLmJvYXJkRGllVmlzaWJsZVRpbWVyIC8gMC4zNSkpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuYm9hcmREaWVWaXNpYmxlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmJvYXJkRGllQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDYuIFNtb290aCBjYW1lcmEgbGVycFxuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmIChjYW0pIHtcbiAgICAgIGNvbnN0IGxlcnAgPSAxIC0gTWF0aC5leHAoLTcgKiBkdCk7XG4gICAgICBjYW0uem9vbSA9IFBoYXNlci5NYXRoLkxpbmVhcihjYW0uem9vbSwgdGhpcy50YXJnZXRab29tLCBsZXJwKTtcbiAgICAgIGNhbS5zY3JvbGxZID0gUGhhc2VyLk1hdGguTGluZWFyKGNhbS5zY3JvbGxZLCB0aGlzLnRhcmdldFNjcm9sbFksIGxlcnApO1xuICAgICAgY29uc3QgYm94ID0gdGhpcy5nZXRPcGVuQ2VudGVyUmVjdCgpO1xuICAgICAgY2FtLnNjcm9sbFggPSAtdyAvIDIgKyAodyAvIDIgLSBib3guY3gpIC8gTWF0aC5tYXgoMC4xNSwgY2FtLnpvb20pO1xuICAgIH1cblxuICAgIC8vIDcuIFVwd2FyZCBjb252ZXlvciBjaGV2cm9ucyBhbG9uZyBMZWZ0ICYgUmlnaHQgdHJhY2tzXG4gICAgdGhpcy5jb252ZXlvckdmeC5jbGVhcigpO1xuICAgIGNvbnN0IGJlbHRQaGFzZSA9ICh0aW1lU2VjICogMjQpICUgNTU7XG4gICAgdGhpcy5jb252ZXlvckdmeC5saW5lU3R5bGUoMiwgMHgzOGJkZjgsIDAuMTYpO1xuICAgIGZvciAoY29uc3QgbHggb2YgWy1MQU5FX09GRlNFVF9YLCBMQU5FX09GRlNFVF9YXSkge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPD0gMTk7IGMrKykge1xuICAgICAgICBjb25zdCBjeSA9IHRoaXMuZ2V0Q2VsbFkoYykgKyAyOCAtIGJlbHRQaGFzZSAqIDAuODU7XG4gICAgICAgIHRoaXMuY29udmV5b3JHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMuY29udmV5b3JHZngubW92ZVRvKGx4IC0gMTIsIGN5ICsgNSk7XG4gICAgICAgIHRoaXMuY29udmV5b3JHZngubGluZVRvKGx4LCBjeSAtIDQpO1xuICAgICAgICB0aGlzLmNvbnZleW9yR2Z4LmxpbmVUbyhseCArIDEyLCBjeSArIDUpO1xuICAgICAgICB0aGlzLmNvbnZleW9yR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA4LiBCYXNlIFpvbmUgKDMgY2VsbHMgYmVsb3cgQmFzZSkgJiBTcGF3biBQb2ludCAoNHRoIGNlbGwgYmVsb3cgQmFzZSkgb3ZlcmxheXNcbiAgICB0aGlzLnpvbmVHZnguY2xlYXIoKTtcbiAgICBjb25zdCBiekNlbGxzID0gZ2V0QmFzZVpvbmVDZWxscyhzdC5iYXNlUG9zKTtcbiAgICBmb3IgKGNvbnN0IGMgb2YgYnpDZWxscykge1xuICAgICAgY29uc3QgY3kgPSB0aGlzLmdldENlbGxZKGMpO1xuICAgICAgdGhpcy56b25lR2Z4LmZpbGxTdHlsZSgweDBlYTVlOSwgMC4xICsgMC4wNCAqIHB1bHNlKTtcbiAgICAgIHRoaXMuem9uZUdmeC5maWxsUm91bmRlZFJlY3QoLTE0NCwgY3kgLSA0OCwgMjg4LCA5NiwgNSk7XG4gICAgICB0aGlzLnpvbmVHZngubGluZVN0eWxlKDEuNiwgMHgzOGJkZjgsIDAuNDgpO1xuICAgICAgdGhpcy56b25lR2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xNDQsIGN5IC0gNDgsIDI4OCwgOTYsIDUpO1xuICAgIH1cblxuICAgIGNvbnN0IHNwQ2VsbCA9IGdldFNwYXduUG9pbnRDZWxsKHN0LmJhc2VQb3MpO1xuICAgIGNvbnN0IHNwWSA9IHRoaXMuZ2V0Q2VsbFkoc3BDZWxsKTtcbiAgICB0aGlzLnpvbmVHZnguZmlsbFN0eWxlKDB4OTMzM2VhLCAwLjExICsgMC4wNSAqIHB1bHNlKTtcbiAgICB0aGlzLnpvbmVHZnguZmlsbFJvdW5kZWRSZWN0KC0xNDYsIHNwWSAtIDQ4LCAyOTIsIDk2LCA1KTtcbiAgICB0aGlzLnpvbmVHZngubGluZVN0eWxlKDIsIDB4YzA4NGZjLCAwLjY1ICogcHVsc2UpO1xuICAgIHRoaXMuem9uZUdmeC5zdHJva2VSb3VuZGVkUmVjdCgtMTQ2LCBzcFkgLSA0OCwgMjkyLCA5NiwgNSk7XG5cbiAgICAvLyA5LiBBbmltYXRlZCBDaGFzbSBvdmVybGF5cyAoYnJpZGdlcyArIGZsYXNoaW5nIGJlYWNvbnMpICYgUm9ja2V0IFNpbG8gb3ZlcmxheXNcbiAgICB0aGlzLmRyYXdDaGFzbU92ZXJsYXlzKHRpbWVTZWMpO1xuICAgIHRoaXMuZHJhd1JvY2tldFNpbG9WZngodGltZVNlYyk7XG5cbiAgICAvLyAxMC4gSW50ZXJhY3RpdmUgcGljayBoaWdobGlnaHRzICYgaG92ZXIgcHJldmlld3NcbiAgICB0aGlzLmNlbGxIaWdobGlnaHRHZnguY2xlYXIoKTtcblxuICAgIC8vIFBpY2sgbW9kZTogTWluZSBlbXB0eSBjZWxsIHRhcmdldHMgaW4gQmFzZSBab25lXG4gICAgaWYgKHRoaXMucGlja01vZGUudHlwZSA9PT0gJ21pbmVfY2VsbCcpIHtcbiAgICAgIGZvciAoY29uc3QgYyBvZiBnZXRFbXB0eUJhc2Vab25lQ29vcmRzKHN0KSkge1xuICAgICAgICBjb25zdCBjeCA9IGMubGFuZSA9PT0gMCA/IC1MQU5FX09GRlNFVF9YIDogTEFORV9PRkZTRVRfWDtcbiAgICAgICAgY29uc3QgY3kgPSB0aGlzLmdldENlbGxZKGMucG9zKTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LmZpbGxTdHlsZSgweDIyYzU1ZSwgMC4yNCAqIHB1bHNlKTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LmZpbGxSb3VuZGVkUmVjdChjeCAtIDQ2LCBjeSAtIDQyLCA5MiwgODQsIDYpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZngubGluZVN0eWxlKDIuOCwgMHg0YWRlODAsIDAuOTUpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZnguc3Ryb2tlUm91bmRlZFJlY3QoY3ggLSA0NiwgY3kgLSA0MiwgOTIsIDg0LCA2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQdWxzZSBcdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzAgYWNpZCBhdXJhXG4gICAgZm9yIChjb25zdCBzdiBvZiB0aGlzLnN3YXJtUG9vbC52YWx1ZXMoKSkge1xuICAgICAgaWYgKHN2LmFjaWRHbG93KSB7XG4gICAgICAgIHN2LmFjaWRHbG93LnNldEFscGhhKDAuMTggKyAwLjE0ICogcHVsc2UpO1xuICAgICAgICBzdi5hY2lkR2xvdy5zZXRTY2FsZSgwLjk1ICsgMC4xICogcHVsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBpY2sgbW9kZTogRGVmZW5kZXIgU2hvdCBidWcgdGFyZ2V0c1xuICAgIGlmICh0aGlzLnBpY2tNb2RlLnR5cGUgPT09ICdzaG9vdF9idWcnKSB7XG4gICAgICBmb3IgKGNvbnN0IHN3IG9mIGdldFNob290YWJsZUJ1Z3Moc3QpKSB7XG4gICAgICAgIGNvbnN0IHN2ID0gdGhpcy5zd2FybVBvb2wuZ2V0KHN3LmlkKTtcbiAgICAgICAgaWYgKCFzdikgY29udGludWU7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5saW5lU3R5bGUoMywgMHgzOGJkZjgsIDAuOTUgKiBwdWxzZSk7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5zdHJva2VDaXJjbGUoc3YuY29udGFpbmVyLngsIHN2LmNvbnRhaW5lci55LCAyNiArIE1hdGguc2luKHRpbWVTZWMgKiA4KSAqIDMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhvdmVyIHByZXZpZXdzXG4gICAgaWYgKHN0LnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMucHJldmlld0FjdGlvbiAhPT0gJ25vbmUnKSB7XG4gICAgICBpZiAodGhpcy5wcmV2aWV3QWN0aW9uID09PSAnbW92ZTEnICYmIHN0LmJhc2VQb3MgPCAyMCkge1xuICAgICAgICBjb25zdCBvayA9IGNhbkxvZ2lzdE1vdmUxKHN0KS5hbGxvd2VkO1xuICAgICAgICBjb25zdCB0eSA9IHRoaXMuZ2V0Q2VsbFkoc3QuYmFzZVBvcyArIDEpO1xuICAgICAgICBjb25zdCBjb2wgPSBvayA/IDB4MmRkNGJmIDogMHhlZjQ0NDQ7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5maWxsU3R5bGUoY29sLCAwLjIgKiBwdWxzZSk7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5maWxsUm91bmRlZFJlY3QoLTEzOCwgdHkgLSA0NCwgMjc2LCA4OCwgNik7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5saW5lU3R5bGUoMywgY29sLCAwLjk1KTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xMzgsIHR5IC0gNDQsIDI3NiwgODgsIDYpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnByZXZpZXdBY3Rpb24gPT09ICdtb3ZlMicgJiYgc3QuYmFzZVBvcyA8IDE5KSB7XG4gICAgICAgIGNvbnN0IG9rID0gY2FuTG9naXN0TW92ZTIoc3QpLmFsbG93ZWQ7XG4gICAgICAgIGNvbnN0IHR5ID0gdGhpcy5nZXRDZWxsWShzdC5iYXNlUG9zICsgMik7XG4gICAgICAgIGNvbnN0IGNvbCA9IG9rID8gMHhmOTczMTYgOiAweGVmNDQ0NDtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LmZpbGxTdHlsZShjb2wsIDAuMjIgKiBwdWxzZSk7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5maWxsUm91bmRlZFJlY3QoLTEzOCwgdHkgLSA0NCwgMjc2LCA4OCwgNik7XG4gICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5saW5lU3R5bGUoMywgY29sLCAwLjk1KTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xMzgsIHR5IC0gNDQsIDI3NiwgODgsIDYpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnByZXZpZXdBY3Rpb24gPT09ICdjaGFzbScpIHtcbiAgICAgICAgY29uc3QgY2ggPSBnZXRDaGFzbUFoZWFkKHN0KTtcbiAgICAgICAgaWYgKGNoKSB7XG4gICAgICAgICAgY29uc3QgdHkgPSB0aGlzLmdldENlbGxZKGNoLmNlbGwpO1xuICAgICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5maWxsU3R5bGUoMHhmYmJmMjQsIDAuMjIgKiBwdWxzZSk7XG4gICAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LmZpbGxSb3VuZGVkUmVjdCgtMTU2LCB0eSAtIDQ2LCAzMTIsIDkyLCA2KTtcbiAgICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZngubGluZVN0eWxlKDMuNSwgMHhmYmJmMjQsIDAuOTUpO1xuICAgICAgICAgIHRoaXMuY2VsbEhpZ2hsaWdodEdmeC5zdHJva2VSb3VuZGVkUmVjdCgtMTU2LCB0eSAtIDQ2LCAzMTIsIDkyLCA2KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnByZXZpZXdBY3Rpb24gPT09ICdiYWNrJyAmJiBzdC5iYXNlUG9zID4gMCAmJiBzdC5iYXNlUG9zIDwgMjApIHtcbiAgICAgICAgY29uc3QgdHkgPSB0aGlzLmdldENlbGxZKHN0LmJhc2VQb3MgLSAxKTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LmZpbGxTdHlsZSgweGZiYmYyNCwgMC4yICogcHVsc2UpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZnguZmlsbFJvdW5kZWRSZWN0KC0xMzgsIHR5IC0gNDQsIDI3NiwgODgsIDYpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZngubGluZVN0eWxlKDMsIDB4ZmJiZjI0LCAwLjk1KTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KC0xMzgsIHR5IC0gNDQsIDI3NiwgODgsIDYpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnByZXZpZXdBY3Rpb24gPT09ICdzcGF3bl9sJyB8fCB0aGlzLnByZXZpZXdBY3Rpb24gPT09ICdzcGF3bl9yJykge1xuICAgICAgICBjb25zdCBzeCA9IHRoaXMucHJldmlld0FjdGlvbiA9PT0gJ3NwYXduX2wnID8gLUxBTkVfT0ZGU0VUX1ggOiBMQU5FX09GRlNFVF9YO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZnguZmlsbFN0eWxlKDB4YzA4NGZjLCAwLjI4ICogcHVsc2UpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZnguZmlsbFJvdW5kZWRSZWN0KHN4IC0gNDYsIHNwWSAtIDQyLCA5MiwgODQsIDYpO1xuICAgICAgICB0aGlzLmNlbGxIaWdobGlnaHRHZngubGluZVN0eWxlKDMsIDB4ZTg3OWY5LCAwLjk1KTtcbiAgICAgICAgdGhpcy5jZWxsSGlnaGxpZ2h0R2Z4LnN0cm9rZVJvdW5kZWRSZWN0KHN4IC0gNDYsIHNwWSAtIDQyLCA5MiwgODQsIDYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDExLiBSb2NrZXQgbGF1bmNoIGFuaW1hdGlvbiBvbiBFbmdpbmVlcnMgdmljdG9yeVxuICAgIGlmICh0aGlzLmxhdW5jaEFjdGl2ZSkge1xuICAgICAgdGhpcy5sYXVuY2hQcm9ncmVzcyArPSBkdDtcbiAgICAgIGlmICghdGhpcy5sYXVuY2hSb2NrZXRHZngpIHtcbiAgICAgICAgdGhpcy5sYXVuY2hSb2NrZXRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIwKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGcgPSB0aGlzLmxhdW5jaFJvY2tldEdmeDtcbiAgICAgIGcuY2xlYXIoKTtcbiAgICAgIGNvbnN0IHNpbG9ZID0gdGhpcy5nZXRDZWxsWSgyMCk7XG4gICAgICBjb25zdCBsaWZ0WSA9IHNpbG9ZIC0gTWF0aC5wb3codGhpcy5sYXVuY2hQcm9ncmVzcywgMS40NSkgKiAxOTA7XG5cbiAgICAgIC8vIEJpbGxvd2luZyBsYXVuY2ggcGFkIHNtb2tlICYgZW1iZXJzXG4gICAgICBpZiAodGhpcy5sYXVuY2hQcm9ncmVzcyA8IDIuMikge1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ3Ntb2tlJywgMCwgTWF0aC5taW4oc2lsb1kgKyAxMiwgbGlmdFkgKyA0MiksIDIsIHtcbiAgICAgICAgICBjb2xvcjogMHhlMmU4ZjAsXG4gICAgICAgICAgc3BlZWRNaW46IDM1LFxuICAgICAgICAgIHNwZWVkTWF4OiAxMTAsXG4gICAgICAgICAgc2l6ZU1pbjogMTIsXG4gICAgICAgICAgc2l6ZU1heDogMjQsXG4gICAgICAgICAgZ3JvdzogMjgsXG4gICAgICAgICAgYWxwaGE6IDAuNTUsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXRQYXJ0aWNsZXMoJ2VtYmVyJywgMCwgbGlmdFkgKyAzOCwgMiwge1xuICAgICAgICAgIGNvbG9yOiAweGY5NzMxNixcbiAgICAgICAgICBzcGVlZE1pbjogNDAsXG4gICAgICAgICAgc3BlZWRNYXg6IDEyMCxcbiAgICAgICAgICBhbmdsZU1pbjogTWF0aC5QSSAqIDAuMyxcbiAgICAgICAgICBhbmdsZU1heDogTWF0aC5QSSAqIDAuNyxcbiAgICAgICAgICBzaXplTWluOiA0LFxuICAgICAgICAgIHNpemVNYXg6IDksXG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICAvLyBUaHJ1c3RlciBmbGFtZSBjb25lXG4gICAgICBnLmZpbGxTdHlsZSgweGY5NzMxNiwgMC44OCk7XG4gICAgICBnLmZpbGxUcmlhbmdsZSgtMjIsIGxpZnRZICsgMzIsIDIyLCBsaWZ0WSArIDMyLCAwLCBsaWZ0WSArIDExNSArIE1hdGgucmFuZG9tKCkgKiAzMik7XG4gICAgICBnLmZpbGxTdHlsZSgweGZlZjA4YSwgMC45Nik7XG4gICAgICBnLmZpbGxUcmlhbmdsZSgtMTEsIGxpZnRZICsgMzIsIDExLCBsaWZ0WSArIDMyLCAwLCBsaWZ0WSArIDc2ICsgTWF0aC5yYW5kb20oKSAqIDE4KTtcblxuICAgICAgLy8gU2lkZSBib29zdGVycyAmIGh1bGxcbiAgICAgIGcuZmlsbFN0eWxlKDB4OTRhM2I4LCAxKTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KC0yNCwgbGlmdFkgLSA4LCAxMCwgNDAsIDMpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoMTQsIGxpZnRZIC0gOCwgMTAsIDQwLCAzKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZTJlOGYwLCAxKTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KC0xNSwgbGlmdFkgLSA0MiwgMzAsIDc0LCA2KTtcbiAgICAgIC8vIEhhemFyZCBiYW5kXG4gICAgICBnLmZpbGxTdHlsZSgweGY1OWUwYiwgMSk7XG4gICAgICBnLmZpbGxSZWN0KC0xNSwgbGlmdFkgKyA4LCAzMCwgNyk7XG4gICAgICAvLyBOb3NlY29uZVxuICAgICAgZy5maWxsU3R5bGUoMHhlZjQ0NDQsIDEpO1xuICAgICAgZy5maWxsVHJpYW5nbGUoLTE1LCBsaWZ0WSAtIDQyLCAxNSwgbGlmdFkgLSA0MiwgMCwgbGlmdFkgLSA3Nik7XG4gICAgICAvLyBDb2NrcGl0IHdpbmRvd1xuICAgICAgZy5maWxsU3R5bGUoMHgzOGJkZjgsIDEpO1xuICAgICAgZy5maWxsQ2lyY2xlKDAsIGxpZnRZIC0gMTYsIDYuNSk7XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweDBmMTcyYSwgMC45KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDAsIGxpZnRZIC0gMTYsIDYuNSk7XG4gICAgfVxuXG4gICAgLy8gMTIuIFVwZGF0ZSAmIHJlbmRlciBhbGwgZHluYW1pYyBWRlggcGFydGljbGVzLCBhcmNzICYgZGVjYWxzXG4gICAgdGhpcy51cGRhdGVQYXJ0aWNsZXNBbmRWZngoZHQpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5lbmdpbmUuc3RlcFRpbWUoZHQpO1xuICAgIHRoaXMuc2ltVXBkYXRlKGR0KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEdhbWVFbmdpbmUgfSBmcm9tICcuL2VuZ2luZSc7XG5pbXBvcnQgeyBBdWRpb01hbmFnZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEJvYXJkU2NlbmUsIFByZXZpZXdBY3Rpb24gfSBmcm9tICcuL2JvYXJkU2NlbmUnO1xuaW1wb3J0IHtcbiAgTUFYX0JJT01BU1MsXG4gIE1BWF9NSU5FUyxcbiAgTUFYX1JPVU5EUyxcbiAgTUFYX1NQQVdOU19QRVJfVFVSTixcbiAgTUFYX1RVUlJFVFMsXG4gIFJPQ0tFVF9GVUVMX1RBUkdFVCxcbiAgUk9MRV9ISU5UX0NBUkRTLFxuICBSVUxFU19IVE1MLFxuICBTV0FSTV9LSU5EU19PUkRFUixcbiAgU1dBUk1fUlVTSF9DT1NULFxuICBTV0FSTV9VTklUUyxcbiAgY2FuRGVmZW5kZXJCdXlNaW5lLFxuICBjYW5EZWZlbmRlckJ1eVR1cnJldCxcbiAgY2FuRGVmZW5kZXJTYXBwZXIsXG4gIGNhbkRlZmVuZGVyU2hvb3QsXG4gIGNhbkxvZ2lzdERpc21hbnRsZUJhY2ssXG4gIGNhbkxvZ2lzdERpc21hbnRsZVN0YXksXG4gIGNhbkxvZ2lzdEZ1ZWxSb2NrZXQsXG4gIGNhbkxvZ2lzdEludmVzdENoYXNtLFxuICBjYW5Mb2dpc3RNb3ZlMSxcbiAgY2FuTG9naXN0TW92ZTIsXG4gIGNhbkxvZ2lzdFVwZ3JhZGVQb3dlcixcbiAgY2FuT3ZlcnNlZXJSdXNoLFxuICBjYW5PdmVyc2VlclNwYXduLFxuICBmb3JtYXRDb29yZCxcbiAgZ2V0QWN0aXZlQ2hhc21BdCxcbiAgZ2V0QmFzZVpvbmVDZWxscyxcbiAgZ2V0QmlvbWFzc0luY29tZSxcbiAgZ2V0Q2hhc21BaGVhZCxcbiAgZ2V0RW1wdHlCYXNlWm9uZUNvb3JkcyxcbiAgZ2V0TWluZXNJbkJhc2Vab25lLFxuICBnZXRTaG9vdGFibGVCdWdzLFxuICBnZXRTcGF3blBvaW50Q2VsbCxcbiAgZ2V0Wm9uZUJhbmRGb3JDZWxsLFxuICBpc0luQmFzZVpvbmUsXG59IGZyb20gJy4vcnVsZXMnO1xuaW1wb3J0IHsgQm9hcmRHYW1lU3RhdGUsIExhbmVJZCwgUm9sZUlkLCBTd2FybUtpbmQsIFZpc3VhbEV2ZW50IH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IERJQ0VfUElQUzogUmVjb3JkPG51bWJlciwgW251bWJlciwgbnVtYmVyXVtdPiA9IHtcbiAgMTogW1s1MCwgNTBdXSxcbiAgMjogW1xuICAgIFsyOCwgMjhdLFxuICAgIFs3MiwgNzJdLFxuICBdLFxuICAzOiBbXG4gICAgWzI4LCAyOF0sXG4gICAgWzUwLCA1MF0sXG4gICAgWzcyLCA3Ml0sXG4gIF0sXG4gIDQ6IFtcbiAgICBbMjgsIDI4XSxcbiAgICBbNzIsIDI4XSxcbiAgICBbMjgsIDcyXSxcbiAgICBbNzIsIDcyXSxcbiAgXSxcbiAgNTogW1xuICAgIFsyOCwgMjhdLFxuICAgIFs3MiwgMjhdLFxuICAgIFs1MCwgNTBdLFxuICAgIFsyOCwgNzJdLFxuICAgIFs3MiwgNzJdLFxuICBdLFxuICA2OiBbXG4gICAgWzI4LCAyNF0sXG4gICAgWzcyLCAyNF0sXG4gICAgWzI4LCA1MF0sXG4gICAgWzcyLCA1MF0sXG4gICAgWzI4LCA3Nl0sXG4gICAgWzcyLCA3Nl0sXG4gIF0sXG59O1xuXG5mdW5jdGlvbiByZW5kZXJEaWNlRmFjZVN2ZyhmYWNlOiBudW1iZXIgfCBudWxsLCBwaXBDb2xvciA9ICcjMGYxNzJhJyk6IHN0cmluZyB7XG4gIGlmIChmYWNlID09PSBudWxsIHx8IGZhY2UgPCAxIHx8IGZhY2UgPiA2KSB7XG4gICAgcmV0dXJuIGA8c3BhbiBzdHlsZT1cImZvbnQtZmFtaWx5OlN0ZWVsTW9ubyxtb25vc3BhY2U7Zm9udC1zaXplOjIwcHg7Y29sb3I6IzMzNDE1NVwiPkQ2PC9zcGFuPmA7XG4gIH1cbiAgY29uc3QgcGlwcyA9IERJQ0VfUElQU1tmYWNlXVxuICAgIC5tYXAoKFtjeCwgY3ldKSA9PiBgPGNpcmNsZSBjeD1cIiR7Y3h9XCIgY3k9XCIke2N5fVwiIHI9XCIxMC41XCIgZmlsbD1cIiR7cGlwQ29sb3J9XCIgLz5gKVxuICAgIC5qb2luKCcnKTtcbiAgcmV0dXJuIGA8c3ZnIHZpZXdCb3g9XCIwIDAgMTAwIDEwMFwiIGNsYXNzPVwiZGljZS1zdmdcIiBhcmlhLWxhYmVsPVwiRDYgJHtmYWNlfVwiPiR7cGlwc308L3N2Zz5gO1xufVxuXG50eXBlIERlZmVuZGVyU3ViTW9kZSA9XG4gIHwgeyB0eXBlOiAnbm9uZScgfVxuICB8IHsgdHlwZTogJ2J1eV9taW5lX3BpY2tfb2xkJyB9XG4gIHwgeyB0eXBlOiAnYnV5X21pbmVfcGxhY2UnOyByZWxvY2F0ZU1pbmVJZD86IG51bWJlciB9XG4gIHwgeyB0eXBlOiAnc2hvb3RfcGljaycgfVxuICB8IHsgdHlwZTogJ3NhcHBlcl9waWNrX29sZCcgfVxuICB8IHsgdHlwZTogJ3NhcHBlcl9wbGFjZSc7IHJlbG9jYXRlTWluZUlkPzogbnVtYmVyIH07XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByb290OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBlbmdpbmU6IEdhbWVFbmdpbmU7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBzY2VuZTogQm9hcmRTY2VuZTtcbiAgcHJpdmF0ZSBvbk11dGVDaGFuZ2VkOiAobXV0ZWQ6IGJvb2xlYW4pID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBzaG93UnVsZXNNb2RhbCA9IGZhbHNlO1xuICBwcml2YXRlIHNob3dSb2xlQ2FyZHNNb2RhbCA9IGZhbHNlO1xuICBwcml2YXRlIGhpbnRDb2xsYXBzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzZWxlY3RlZEhpbnRSb2xlOiBSb2xlSWQgPSAnbG9naXN0JztcbiAgcHJpdmF0ZSBsYXN0QWN0aXZlUm9sZTogUm9sZUlkID0gJ2xvZ2lzdCc7XG4gIHByaXZhdGUgcGVuZGluZ0h1ZFB1bHNlczogeyBpZDogc3RyaW5nOyBjbHM6IHN0cmluZyB9W10gPSBbXTtcbiAgcHJpdmF0ZSBjaGFzbUJ1aWxkT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGRlZmVuZGVyTW9kZTogRGVmZW5kZXJTdWJNb2RlID0geyB0eXBlOiAnbm9uZScgfTtcblxuICBwcml2YXRlIGRpY2VSb2xsaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZGljZVRpY2tGYWNlID0gMTtcbiAgcHJpdmF0ZSBkaWNlVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRpY2VDeWNsZUludGVydmFsOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICByb290OiBIVE1MRWxlbWVudCxcbiAgICBlbmdpbmU6IEdhbWVFbmdpbmUsXG4gICAgYXVkaW86IEF1ZGlvTWFuYWdlcixcbiAgICBzY2VuZTogQm9hcmRTY2VuZSxcbiAgICBvbk11dGVDaGFuZ2VkOiAobXV0ZWQ6IGJvb2xlYW4pID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgICB0aGlzLmVuZ2luZSA9IGVuZ2luZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMub25NdXRlQ2hhbmdlZCA9IG9uTXV0ZUNoYW5nZWQ7XG4gICAgdGhpcy5zZWxlY3RlZEhpbnRSb2xlID0gZW5naW5lLnN0YXRlLmFjdGl2ZVJvbGU7XG4gICAgdGhpcy5sYXN0QWN0aXZlUm9sZSA9IGVuZ2luZS5zdGF0ZS5hY3RpdmVSb2xlO1xuXG4gICAgdGhpcy5lbmdpbmUub24oJ3Zpc3VhbEV2ZW50JywgKGV2OiBWaXN1YWxFdmVudCkgPT4ge1xuICAgICAgdGhpcy5xdWV1ZUh1ZFB1bHNlRm9yRXZlbnQoZXYpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbmdpbmUub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuY2xlYXJEaWNlVGltZXJzKCk7XG4gICAgICB0aGlzLmNoYXNtQnVpbGRPcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLmRlZmVuZGVyTW9kZSA9IHsgdHlwZTogJ25vbmUnIH07XG4gICAgICBpZiAodGhpcy5lbmdpbmUuc3RhdGUuYWN0aXZlUm9sZSAhPT0gdGhpcy5sYXN0QWN0aXZlUm9sZSkge1xuICAgICAgICB0aGlzLmxhc3RBY3RpdmVSb2xlID0gdGhpcy5lbmdpbmUuc3RhdGUuYWN0aXZlUm9sZTtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEhpbnRSb2xlID0gdGhpcy5lbmdpbmUuc3RhdGUuYWN0aXZlUm9sZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3luY1NjZW5lUGlja01vZGUoKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB0aGlzLmZsdXNoSHVkUHVsc2VzKCk7XG4gICAgfSk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgcXVldWVIdWRQdWxzZUZvckV2ZW50KGV2OiBWaXN1YWxFdmVudCk6IHZvaWQge1xuICAgIHN3aXRjaCAoZXYudHlwZSkge1xuICAgICAgY2FzZSAncGFydEdhaW4nOlxuICAgICAgICB0aGlzLnBlbmRpbmdIdWRQdWxzZXMucHVzaCh7IGlkOiAnaHVkLXBhcnRzLWJveCcsIGNsczogJ2h1ZC1wdWxzZS1nb2xkJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwb3dlclVwJzpcbiAgICAgICAgdGhpcy5wZW5kaW5nSHVkUHVsc2VzLnB1c2goeyBpZDogJ2h1ZC1wb3dlci10cmFjaycsIGNsczogJ2h1ZC1wdWxzZS1jeWFuJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwb3dlckhpdCc6XG4gICAgICAgIHRoaXMucGVuZGluZ0h1ZFB1bHNlcy5wdXNoKHsgaWQ6ICdodWQtcG93ZXItdHJhY2snLCBjbHM6ICdodWQtcHVsc2UtZGFuZ2VyJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdyb2NrZXRGdWVsJzpcbiAgICAgICAgdGhpcy5wZW5kaW5nSHVkUHVsc2VzLnB1c2goeyBpZDogJ2h1ZC1mdWVsLWJhZGdlJywgY2xzOiAnaHVkLXB1bHNlLWdyZWVuJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd0dXJyZXRCdWlsdCc6XG4gICAgICAgIHRoaXMucGVuZGluZ0h1ZFB1bHNlcy5wdXNoKHsgaWQ6ICdodWQtdHVycmV0cy1ib3gnLCBjbHM6ICdodWQtcHVsc2UtZ3JlZW4nIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3R1cnJldEJsb2NrJzpcbiAgICAgICAgdGhpcy5wZW5kaW5nSHVkUHVsc2VzLnB1c2goeyBpZDogJ2h1ZC10dXJyZXRzLWJveCcsIGNsczogJ2h1ZC1wdWxzZS1jeWFuJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdiaW9tYXNzR2Fpbic6XG4gICAgICBjYXNlICdzd2FybVJ1c2gnOlxuICAgICAgICB0aGlzLnBlbmRpbmdIdWRQdWxzZXMucHVzaCh7IGlkOiAnaHVkLWJpby10cmFjaycsIGNsczogJ2h1ZC1wdWxzZS1zd2FybScgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnYmFzZVJvbGxiYWNrJzpcbiAgICAgICAgdGhpcy5wZW5kaW5nSHVkUHVsc2VzLnB1c2goeyBpZDogJ2h1ZC1iYXNlLWNhcmQnLCBjbHM6ICdodWQtcHVsc2UtZGFuZ2VyJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmbHVzaEh1ZFB1bHNlcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wZW5kaW5nSHVkUHVsc2VzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IHB1bHNlcyA9IHRoaXMucGVuZGluZ0h1ZFB1bHNlcy5zcGxpY2UoMCwgdGhpcy5wZW5kaW5nSHVkUHVsc2VzLmxlbmd0aCk7XG4gICAgZm9yIChjb25zdCBwIG9mIHB1bHNlcykge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChwLmlkKTtcbiAgICAgIGlmICghZWwpIGNvbnRpbnVlO1xuICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZShwLmNscyk7XG4gICAgICB2b2lkIGVsLm9mZnNldFdpZHRoO1xuICAgICAgZWwuY2xhc3NMaXN0LmFkZChwLmNscyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckRpY2VUaW1lcnMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZGljZVRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuZGljZVRpbWVyKTtcbiAgICAgIHRoaXMuZGljZVRpbWVyID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMuZGljZUN5Y2xlSW50ZXJ2YWwgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhckludGVydmFsKHRoaXMuZGljZUN5Y2xlSW50ZXJ2YWwpO1xuICAgICAgdGhpcy5kaWNlQ3ljbGVJbnRlcnZhbCA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMuZGljZVJvbGxpbmcgPSBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1NjZW5lUGlja01vZGUoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuZGVmZW5kZXJNb2RlO1xuICAgIGlmIChtLnR5cGUgPT09ICdidXlfbWluZV9wbGFjZScpIHtcbiAgICAgIHRoaXMuc2NlbmUuc2V0UGlja01vZGUoe1xuICAgICAgICB0eXBlOiAnbWluZV9jZWxsJyxcbiAgICAgICAgb25QaWNrOiAobGFuZSwgcG9zKSA9PiB7XG4gICAgICAgICAgdGhpcy5lbmdpbmUuZG9EZWZlbmRlckJ1eU1pbmUobGFuZSwgcG9zLCBtLnJlbG9jYXRlTWluZUlkKTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAobS50eXBlID09PSAnc2FwcGVyX3BsYWNlJykge1xuICAgICAgdGhpcy5zY2VuZS5zZXRQaWNrTW9kZSh7XG4gICAgICAgIHR5cGU6ICdtaW5lX2NlbGwnLFxuICAgICAgICBvblBpY2s6IChsYW5lLCBwb3MpID0+IHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5kb0RlZmVuZGVyU2FwcGVyKGxhbmUsIHBvcywgbS5yZWxvY2F0ZU1pbmVJZCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKG0udHlwZSA9PT0gJ3Nob290X3BpY2snKSB7XG4gICAgICB0aGlzLnNjZW5lLnNldFBpY2tNb2RlKHtcbiAgICAgICAgdHlwZTogJ3Nob290X2J1ZycsXG4gICAgICAgIG9uUGljazogKHN3YXJtSWQpID0+IHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5kb0RlZmVuZGVyU2hvb3Qoc3dhcm1JZCk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zY2VuZS5zZXRQaWNrTW9kZSh7IHR5cGU6ICdub25lJyB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUnVsZXMoKTogdm9pZCB7XG4gICAgdGhpcy5zaG93UnVsZXNNb2RhbCA9ICF0aGlzLnNob3dSdWxlc01vZGFsO1xuICAgIGlmICh0aGlzLnNob3dSdWxlc01vZGFsKSB0aGlzLnNob3dSb2xlQ2FyZHNNb2RhbCA9IGZhbHNlO1xuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUm9sZUNhcmRzKHJvbGU/OiBSb2xlSWQpOiB2b2lkIHtcbiAgICBpZiAocm9sZSkge1xuICAgICAgdGhpcy5zZWxlY3RlZEhpbnRSb2xlID0gcm9sZTtcbiAgICAgIHRoaXMuc2hvd1JvbGVDYXJkc01vZGFsID0gdHJ1ZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zaG93Um9sZUNhcmRzTW9kYWwgPSAhdGhpcy5zaG93Um9sZUNhcmRzTW9kYWw7XG4gICAgICBpZiAodGhpcy5zaG93Um9sZUNhcmRzTW9kYWwpIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEhpbnRSb2xlID0gdGhpcy5lbmdpbmUuc3RhdGUuYWN0aXZlUm9sZTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuc2hvd1JvbGVDYXJkc01vZGFsKSB0aGlzLnNob3dSdWxlc01vZGFsID0gZmFsc2U7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyRGljZVJvbGwoZm9yY2VkUm9sbD86IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5lbmdpbmUuc3RhdGU7XG4gICAgaWYgKHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0LmFjdGl2ZVJvbGUgIT09ICdsb2dpc3QnIHx8IHN0LnN1YlBoYXNlICE9PSAnbG9naXN0X2RpY2UnIHx8IHRoaXMuZGljZVJvbGxpbmcpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIGlmIChmb3JjZWRSb2xsICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHRoaXMuZW5naW5lLnJvbGxMb2dpc3REaWNlKGZvcmNlZFJvbGwpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZGljZVJvbGxpbmcgPSB0cnVlO1xuICAgIHRoaXMuZGljZVRpY2tGYWNlID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDYpO1xuICAgIHRoaXMuc2NlbmUuc3RhcnREaWNlUm9sbFZpc3VhbCgpO1xuICAgIHRoaXMucmVuZGVyKCk7XG5cbiAgICB0aGlzLmRpY2VDeWNsZUludGVydmFsID0gd2luZG93LnNldEludGVydmFsKCgpID0+IHtcbiAgICAgIHRoaXMuZGljZVRpY2tGYWNlID0gMSArICgodGhpcy5kaWNlVGlja0ZhY2UgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiA0KSkgJSA2KTtcbiAgICAgIGNvbnN0IGJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaWNlLWJveC1lbCcpO1xuICAgICAgaWYgKGJveCkge1xuICAgICAgICBib3guaW5uZXJIVE1MID0gcmVuZGVyRGljZUZhY2VTdmcodGhpcy5kaWNlVGlja0ZhY2UsICcjYjQ1MzA5Jyk7XG4gICAgICB9XG4gICAgfSwgNjgpO1xuXG4gICAgdGhpcy5kaWNlVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmNsZWFyRGljZVRpbWVycygpO1xuICAgICAgdGhpcy5lbmdpbmUucm9sbExvZ2lzdERpY2UoKTtcbiAgICB9LCA0ODApO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgIGlmIChzdC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICAgICR7dGhpcy5yZW5kZXJUaXRsZU92ZXJsYXkoKX1cbiAgICAgICAgJHt0aGlzLnNob3dSdWxlc01vZGFsID8gdGhpcy5yZW5kZXJSdWxlc01vZGFsKCkgOiAnJ31cbiAgICAgICAgJHt0aGlzLnNob3dSb2xlQ2FyZHNNb2RhbCA/IHRoaXMucmVuZGVyUm9sZUNhcmRzTW9kYWwoc3QpIDogJyd9XG4gICAgICBgO1xuICAgICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgYnpDZWxscyA9IGdldEJhc2Vab25lQ2VsbHMoc3QuYmFzZVBvcyk7XG4gICAgY29uc3QgYnpUeHQgPVxuICAgICAgYnpDZWxscy5sZW5ndGggPiAwID8gYFx1MDQzQVx1MDQzQi4gJHtiekNlbGxzWzBdfVx1MjAxMyR7YnpDZWxsc1tiekNlbGxzLmxlbmd0aCAtIDFdfWAgOiAnXHUwNDNEXHUwNDM1XHUwNDQyJztcbiAgICBjb25zdCBzcENlbGwgPSBnZXRTcGF3blBvaW50Q2VsbChzdC5iYXNlUG9zKTtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICAke3RoaXMucmVuZGVyVG9wQmFyKHN0KX1cbiAgICAgIDxkaXYgY2xhc3M9XCJodWQtYm9keVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZWJhci1sZWZ0XCI+XG4gICAgICAgICAgJHt0aGlzLnJlbmRlckJhc2VDYXJkKHN0KX1cbiAgICAgICAgICAke3RoaXMucmVuZGVyUmFkYXJDYXJkKHN0KX1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNlbnRlci1zcGFjZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JpZC1iYW5uZXIgJHtzdC5hY3RpdmVSb2xlID09PSAnb3ZlcnNlZXInID8gJ3N3YXJtLXR1cm4nIDogJyd9XCI+XG4gICAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURFRTEgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDMwIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QjogPGI+JHtielR4dH08L2I+IFx1MjAyMiBcdUQ4M0VcdURENUEgXHUwNDIyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQzQVx1MDQzMDogPGI+XHUwNDNBXHUwNDNCLiAke3NwQ2VsbH08L2I+IFx1MjAyMiBcdTA0MjNcdTA0NDBcdTA0M0VcdTA0M0Q6IFx1MDQyMlx1MDQ0M1x1MDQ0MFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTIxOTIgXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIFx1MjE5MiBcdTA0MUVcdTA0NDJcdTA0M0FcdTA0MzBcdTA0NDIgXHUyMjEyMTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNpZGViYXItcmlnaHRcIj5cbiAgICAgICAgICAke3RoaXMucmVuZGVyU3dhcm1DYXJkKHN0KX1cbiAgICAgICAgICAke3RoaXMucmVuZGVyUm9sZUhpbnRDYXJkKHN0KX1cbiAgICAgICAgICAke3RoaXMucmVuZGVyTG9nQ2FyZChzdCl9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7dGhpcy5yZW5kZXJDb21tYW5kRG9jayhzdCl9XG4gICAgICA8L2Rpdj5cblxuICAgICAgJHtzdC5zY3JlZW4gPT09ICdnYW1lb3ZlcicgJiYgc3QucmVzdWx0ID8gdGhpcy5yZW5kZXJHYW1lT3Zlck1vZGFsKHN0KSA6ICcnfVxuICAgICAgJHt0aGlzLnNob3dSdWxlc01vZGFsID8gdGhpcy5yZW5kZXJSdWxlc01vZGFsKCkgOiAnJ31cbiAgICAgICR7dGhpcy5zaG93Um9sZUNhcmRzTW9kYWwgPyB0aGlzLnJlbmRlclJvbGVDYXJkc01vZGFsKHN0KSA6ICcnfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9wQmFyKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3Qgcm9sZXM6IHsgaWQ6IEJvYXJkR2FtZVN0YXRlWydhY3RpdmVSb2xlJ107IGxhYmVsOiBzdHJpbmcgfVtdID0gW1xuICAgICAgeyBpZDogJ2xvZ2lzdCcsIGxhYmVsOiAnMS4gXHUwNDFCXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyJyB9LFxuICAgICAgeyBpZDogJ2RlZmVuZGVyJywgbGFiZWw6ICcyLiBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EnIH0sXG4gICAgICB7IGlkOiAnb3ZlcnNlZXInLCBsYWJlbDogJzMuIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MjBcdTA0M0VcdTA0NEYnIH0sXG4gICAgXTtcbiAgICBjb25zdCByb2xlSWR4ID0gcm9sZXMuZmluZEluZGV4KChyKSA9PiByLmlkID09PSBzdC5hY3RpdmVSb2xlKTtcbiAgICBjb25zdCBzdGVwcGVySHRtbCA9IHJvbGVzXG4gICAgICAubWFwKChyLCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgY2xzID0gaWR4ID09PSByb2xlSWR4ID8gKHIuaWQgPT09ICdvdmVyc2VlcicgPyAnYWN0aXZlIHN3YXJtLWFjdGl2ZScgOiAnYWN0aXZlJykgOiBpZHggPCByb2xlSWR4ID8gJ2RvbmUnIDogJyc7XG4gICAgICAgIHJldHVybiBgPGRpdiBjbGFzcz1cInBoYXNlLXBpbGwgJHtjbHN9XCI+JHtyLmxhYmVsfTwvZGl2PmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgcm91bmRDbHMgPSBzdC5yb3VuZCA+PSAyNyA/ICdjcml0aWNhbCcgOiBzdC5yb3VuZCA+PSAyMyA/ICd3YXJuJyA6ICcnO1xuICAgIGNvbnN0IHJvdW5kSWNvbiA9IHN0LnJvdW5kID49IDI3ID8gJ1x1RDgzRFx1REQyNSAnIDogc3Qucm91bmQgPj0gMjMgPyAnXHUyNkEwXHVGRTBGICcgOiAnJztcblxuICAgIGNvbnN0IGZ1ZWxQaXBzID0gWzEsIDIsIDMsIDRdXG4gICAgICAubWFwKChuKSA9PiBgPHNwYW4gY2xhc3M9XCJmdWVsLXBpcCAke3N0LnJvY2tldEZ1ZWwgPj0gbiA/ICdmaWxsZWQnIDogJyd9XCI+PC9zcGFuPmApXG4gICAgICAuam9pbignJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGhlYWRlciBjbGFzcz1cInRvcC1iYXIgc3RlZWwtcGxhdGUgaHVkLWludGVyYWN0aXZlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJicmFuZC1ncm91cFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnJhbmQtdGl0bGVcIj5cdTI2OTkgXHUwNDFGXHUwNDIwXHUwNDFFXHUwNDIyXHUwNDFFXHUwNDFBXHUwNDFFXHUwNDFCOiBcdTA0MjBcdTA0MjNcdTA0MTFcdTA0MTVcdTA0MTY8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJyb3VuZC1iYWRnZSAke3JvdW5kQ2xzfVwiIHRpdGxlPVwiXHUwNDIyXHUwNDMwXHUwNDM5XHUwNDNDXHUwNDM1XHUwNDQwIFx1MDQ0MFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQzRVx1MDQzMjogXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1ICR7TUFYX1JPVU5EU30tXHUwNDMzXHUwNDNFIFx1MDQ0MFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0MzFcdTA0MzVcdTA0MzZcdTA0MzRcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQyMFx1MDQzRVx1MDQ0RlwiPiR7cm91bmRJY29ufVx1MDQyMFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNCAke3N0LnJvdW5kfS8ke01BWF9ST1VORFN9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGlkPVwiaHVkLWZ1ZWwtYmFkZ2VcIiBjbGFzcz1cImZ1ZWwtYmFkZ2UgJHtzdC5yb2NrZXRGdWVsID4gMCA/ICdjaGFyZ2luZycgOiAnJ31cIiB0aXRsZT1cIlx1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQVx1MDQzMCBcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NEI6IFx1MDQzMiBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzUgKFx1MDQzQVx1MDQzQi4gMjApIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggNCsgXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDQvNFwiPlxuICAgICAgICAgICAgPHNwYW4+XHVEODNEXHVERTgwIFx1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQVx1MDQzMDwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZnVlbC1waXBzXCI+JHtmdWVsUGlwc308L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj4ke3N0LnJvY2tldEZ1ZWx9LyR7Uk9DS0VUX0ZVRUxfVEFSR0VUfTwvc3Bhbj5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGhhc2Utc3RlcHBlclwiPiR7c3RlcHBlckh0bWx9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b3AtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tb3ZlcnZpZXdcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gJHt0aGlzLnNjZW5lLm92ZXJ2aWV3TW9kZSA/ICdidG4tYnJhc3MnIDogJyd9XCI+XG4gICAgICAgICAgICAke3RoaXMuc2NlbmUub3ZlcnZpZXdNb2RlID8gJ1x1RDgzRFx1REQwRCBcdTA0MjRcdTA0M0VcdTA0M0FcdTA0NDNcdTA0NDEnIDogJ1x1RDgzRFx1RERGQSBcdTA0MUVcdTA0MzFcdTA0MzdcdTA0M0VcdTA0NDAnfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcm9sZS1jYXJkc1wiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSAke3RoaXMuc2hvd1JvbGVDYXJkc01vZGFsID8gJ2J0bi1icmFzcycgOiAnJ31cIiB0aXRsZT1cIlx1MDQxRlx1MDQzRVx1MDQzNFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0M1x1MDQ0N1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMCBbUF1cIj5cdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDNBXHUwNDMwPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1ydWxlc1wiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbVwiPlx1Mjc1MyBcdTA0MUZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzhcdTA0M0JcdTA0MzA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLW11dGVcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIj4ke3RoaXMuYXVkaW8ubXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnfTwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmVzdGFydC10b3BcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIj5cdTIxQkIgXHUwNDE3XHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9oZWFkZXI+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQmFzZUNhcmQoc3Q6IEJvYXJkR2FtZVN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBpc0VuZ1R1cm4gPSBzdC5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAoc3QuYWN0aXZlUm9sZSA9PT0gJ2xvZ2lzdCcgfHwgc3QuYWN0aXZlUm9sZSA9PT0gJ2RlZmVuZGVyJyk7XG4gICAgY29uc3QgYWN0aXZlQ2xzID1cbiAgICAgIHN0LmFjdGl2ZVJvbGUgPT09ICdsb2dpc3QnID8gJ2FjdGl2ZS1wMScgOiBzdC5hY3RpdmVSb2xlID09PSAnZGVmZW5kZXInID8gJ2FjdGl2ZS1wMicgOiAnJztcbiAgICBjb25zdCB0dXJuQmFkZ2UgPVxuICAgICAgc3QuYWN0aXZlUm9sZSA9PT0gJ2xvZ2lzdCdcbiAgICAgICAgPyBgPHNwYW4gY2xhc3M9XCJ0dXJuLXRhZ1wiPlx1MDQxQlx1MDQxRVx1MDQxM1x1MDQxOFx1MDQyMVx1MDQyMjwvc3Bhbj5gXG4gICAgICAgIDogc3QuYWN0aXZlUm9sZSA9PT0gJ2RlZmVuZGVyJ1xuICAgICAgICA/IGA8c3BhbiBjbGFzcz1cInR1cm4tdGFnIHAyXCI+XHUwNDE3XHUwNDEwXHUwNDI5XHUwNDE4XHUwNDIyXHUwNDFEXHUwNDE4XHUwNDFBPC9zcGFuPmBcbiAgICAgICAgOiAnJztcblxuICAgIGxldCBwb3dlclBpcHMgPSAnJztcbiAgICBmb3IgKGxldCBsdmwgPSAwOyBsdmwgPD0gNjsgbHZsKyspIHtcbiAgICAgIGNvbnN0IGZpbGxlZCA9IGx2bCA8PSBzdC5wb3dlcjtcbiAgICAgIGNvbnN0IGN1cnJlbnQgPSBsdmwgPT09IHN0LnBvd2VyO1xuICAgICAgY29uc3Qgc2lsb09rID0gbHZsID49IDQ7XG4gICAgICBjb25zdCB0aWxlSW1nID0gbHZsID4gMCA/IGA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL3Bvd2VyX3RpbGVfJHtsdmx9LnBuZ1wiIGFsdD1cIlwiIC8+YCA6ICcnO1xuICAgICAgcG93ZXJQaXBzICs9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInBvd2VyLXBpcCAke2ZpbGxlZCA/ICdmaWxsZWQnIDogJyd9ICR7Y3VycmVudCA/ICdjdXJyZW50JyA6ICcnfSAke3NpbG9PayA/ICdzaWxvLW9rJyA6ICcnfVwiIHRpdGxlPVwiXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDICR7bHZsfSR7c2lsb09rID8gJyAoXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIDQrIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NEI7IFx1MDQzMFx1MDQzRlx1MDQzM1x1MDQ0MFx1MDQzNVx1MDQzOVx1MDQzNCAxIFx1MDQxNFx1MDQzNVx1MDQ0Mi4pJyA6ICcgKFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzRFx1MDQzOCAxXHUyMDEzMyBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NEZcdTA0NDIgMCBcdTA0MTRcdTA0MzVcdTA0NDIuKSd9XCI+XG4gICAgICAgICAgJHt0aWxlSW1nfVxuICAgICAgICAgIDxzcGFuPiR7bHZsfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGNvbnN0IHR1cnJldEh0bWwgPSBbMCwgMSwgMl1cbiAgICAgIC5tYXAoKGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBhcm1lZCA9IGlkeCA8IHN0LnR1cnJldHM7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInR1cnJldC1zbG90LWNhcmQgJHthcm1lZCA/ICdhcm1lZCcgOiAnZW1wdHknfVwiPlxuICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy8ke2FybWVkID8gJ3R1cnJldC5wbmcnIDogJ3R1cnJldF9zbG90LnBuZyd9XCIgYWx0PVwiXCIgLz5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0dXJyZXQtc2xvdC1jYXB0aW9uXCI+JHthcm1lZCA/ICdcdTA0MTNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzAnIDogJ1x1MDQxRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRSd9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgem9uZU1pbmVzID0gZ2V0TWluZXNJbkJhc2Vab25lKHN0KS5sZW5ndGg7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPHNlY3Rpb24gaWQ9XCJodWQtYmFzZS1jYXJkXCIgY2xhc3M9XCJwbGF5ZXItY2FyZCBzdGVlbC1wbGF0ZSBodWQtaW50ZXJhY3RpdmUgaXMtcG93ZXJlZCAke2lzRW5nVHVybiA/IGFjdGl2ZUNscyA6ICcnfVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicGxheWVyLWhlYWRlclwiPlxuICAgICAgICAgIDxpbWcgY2xhc3M9XCJwbGF5ZXItYXZhdGFyXCIgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvJHtzdC5hY3RpdmVSb2xlID09PSAnZGVmZW5kZXInID8gJ2VuZ2luZWVyXzIucG5nJyA6ICdlbmdpbmVlcl8xLnBuZyd9XCIgYWx0PVwiXHUwNDE4XHUwNDNEXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM1XHUwNDQwXHUwNDRCXCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGxheWVyLW1ldGFcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwbGF5ZXItbmFtZS1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwbGF5ZXItbmFtZVwiPlx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCBcdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDBcdTA0M0VcdTA0MzI8L3NwYW4+XG4gICAgICAgICAgICAgICR7dHVybkJhZGdlfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGxheWVyLXBvcy1saW5lXCI+XG4gICAgICAgICAgICAgIFx1MDQxRlx1MDQzRVx1MDQzN1x1MDQzOFx1MDQ0Nlx1MDQzOFx1MDQ0RjogPGIgc3R5bGU9XCJjb2xvcjojZmJiZjI0XCI+XHUwNDFBXHUwNDNCLiAke3N0LmJhc2VQb3N9LzIwPC9iPiBcdTIwMjIgJHtzdC5iYXNlUG9zID09PSAyMCA/ICdcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzAgKCszXHUwNDE0KScgOiAnXHUwNDE0XHUwNDNFXHUwNDQwXHUwNDNFXHUwNDM2XHUwNDNBXHUwNDMwICgrMVx1MDQxNCknfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+XG4gICAgICAgICAgPHNwYW4+XHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQxN1x1MDQzMFx1MDQzMlx1MDQzRVx1MDQzNFx1MDQzMDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBzdHlsZT1cImNvbG9yOiNlMmU4ZjBcIj4ke3N0LnBvd2VyfS82ICR7c3QucG93ZXIgPj0gNCA/ICdcdTI3MTMgXHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDMwIDQrJyA6ICcoXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFIDQrKSd9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBpZD1cImh1ZC1wb3dlci10cmFja1wiIGNsYXNzPVwicG93ZXItdHJhY2tcIj4ke3Bvd2VyUGlwc308L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVzb3VyY2VzLXJvdy1iYXNlXCI+XG4gICAgICAgICAgPGRpdiBpZD1cImh1ZC1wYXJ0cy1ib3hcIiBjbGFzcz1cInBhcnRzLWJveFwiPlxuICAgICAgICAgICAgPGltZyBjbGFzcz1cInBhcnRzLWJveC1iZ1wiIHNyYz1cImFzc2V0cy9zcHJpdGVzL3dhcmVob3VzZS5wbmdcIiBhbHQ9XCJcIiAvPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIiBzdHlsZT1cImZvbnQtc2l6ZTo5LjVweFwiPlx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzODwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBhcnRzLXZhbC1yb3dcIj5cbiAgICAgICAgICAgICAgPGltZyBjbGFzcz1cInBhcnRzLWljb25cIiBzcmM9XCJhc3NldHMvc3ByaXRlcy9wYXJ0X3Rva2VuLnBuZ1wiIGFsdD1cIlwiIC8+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicGFydHMtbnVtXCI+JHtzdC5wYXJ0c308L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGlkPVwiaHVkLXR1cnJldHMtYm94XCIgY2xhc3M9XCJ0dXJyZXQtc2xvdHMtM1wiPiR7dHVycmV0SHRtbH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1pbmUtc3RhdHVzLWJhclwiPlxuICAgICAgICAgIDxzcGFuPlx1RDgzRFx1RENBMyBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNTogPGI+JHtzdC5taW5lcy5sZW5ndGh9LyR7TUFYX01JTkVTfTwvYj48L3NwYW4+XG4gICAgICAgICAgPHNwYW4+XHUwNDEyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNTogPGI+JHt6b25lTWluZXN9PC9iPjwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3dhcm1DYXJkKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgaXNTd2FybVR1cm4gPSBzdC5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBzdC5hY3RpdmVSb2xlID09PSAnb3ZlcnNlZXInO1xuICAgIGNvbnN0IGJpb0luY29tZSA9IGdldEJpb21hc3NJbmNvbWUoc3QuYmFzZVBvcyk7XG5cbiAgICBsZXQgYmlvUGlwcyA9ICcnO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IE1BWF9CSU9NQVNTOyBpKyspIHtcbiAgICAgIGJpb1BpcHMgKz0gYDxkaXYgY2xhc3M9XCJiaW8tcGlwICR7aSA8PSBzdC5iaW9tYXNzID8gJ2ZpbGxlZCcgOiAnJ31cIj4ke2l9PC9kaXY+YDtcbiAgICB9XG5cbiAgICBjb25zdCBjb3VudHMgPSB7XG4gICAgICByb2V2aWs6IHN0LnN3YXJtcy5maWx0ZXIoKHMpID0+IHMua2luZCA9PT0gJ3JvZXZpaycpLmxlbmd0aCxcbiAgICAgIHBsZXZha2E6IHN0LnN3YXJtcy5maWx0ZXIoKHMpID0+IHMua2luZCA9PT0gJ3BsZXZha2EnKS5sZW5ndGgsXG4gICAgICBiZWdlbW90OiBzdC5zd2FybXMuZmlsdGVyKChzKSA9PiBzLmtpbmQgPT09ICdiZWdlbW90JykubGVuZ3RoLFxuICAgIH07XG5cbiAgICByZXR1cm4gYFxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJwbGF5ZXItY2FyZCBzdGVlbC1wbGF0ZSBodWQtaW50ZXJhY3RpdmUgc3dhcm0tY2FyZCAke2lzU3dhcm1UdXJuID8gJ2FjdGl2ZS1zd2FybScgOiAnJ31cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBsYXllci1oZWFkZXJcIj5cbiAgICAgICAgICA8aW1nIGNsYXNzPVwicGxheWVyLWF2YXRhclwiIHNyYz1cImFzc2V0cy9zcHJpdGVzL3N3YXJtX2JydXRlLnBuZ1wiIGFsdD1cIlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MjBcdTA0M0VcdTA0NEZcIiAvPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwbGF5ZXItbWV0YVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBsYXllci1uYW1lLXJvd1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInBsYXllci1uYW1lXCIgc3R5bGU9XCJjb2xvcjojZjVkMGZlXCI+XHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQyMFx1MDQzRVx1MDQ0Rjwvc3Bhbj5cbiAgICAgICAgICAgICAgJHtpc1N3YXJtVHVybiA/IGA8c3BhbiBjbGFzcz1cInR1cm4tdGFnIHN3YXJtLXRhZ1wiPlx1MDQyNVx1MDQxRVx1MDQxNCBcdTA0MjBcdTA0MUVcdTA0MkY8L3NwYW4+YCA6ICcnfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGxheWVyLXBvcy1saW5lXCI+XG4gICAgICAgICAgICAgIFx1MDQxNFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNCBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCLiAke3N0LmJhc2VQb3N9OiA8YiBzdHlsZT1cImNvbG9yOiNkOGI0ZmVcIj4rJHtiaW9JbmNvbWV9IFx1MDQxMVx1MDQzOFx1MDQzRTwvYj4gXHUyMDIyIFx1MDQxNlx1MDQ0M1x1MDQzQVx1MDQzRVx1MDQzMjogPGI+JHtzdC5zd2FybXMubGVuZ3RofTwvYj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPlxuICAgICAgICAgIDxzcGFuPlx1MDQxMVx1MDQzOFx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQ0MVx1MDQ0MVx1MDQzMCAoXHUwNDNDXHUwNDMwXHUwNDNBXHUwNDQxLiAke01BWF9CSU9NQVNTfSk8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJjb2xvcjojZjVkMGZlXCI+JHtzdC5iaW9tYXNzfS8ke01BWF9CSU9NQVNTfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgaWQ9XCJodWQtYmlvLXRyYWNrXCIgY2xhc3M9XCJiaW8tdHJhY2tcIj4ke2Jpb1BpcHN9PC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN3YXJtLXJvc3RlclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb3N0ZXItY2hpcFwiIHRpdGxlPVwiJHtTV0FSTV9VTklUUy5yb2V2aWsuZGVzY31cIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvc3dhcm0ucG5nXCIgYWx0PVwiXCIgLz5cbiAgICAgICAgICAgIDxkaXY+PGI+XHUwNDIwXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDM4XHUwNDNBPC9iPiA8c3Bhbj4yXHUwNDExIFx1MjAyMiArMzwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm9zdGVyLWNudFwiPiR7Y291bnRzLnJvZXZpa308L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvc3Rlci1jaGlwXCIgdGl0bGU9XCIke1NXQVJNX1VOSVRTLnBsZXZha2EuZGVzY31cIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvc3dhcm1fYWNpZC5wbmdcIiBhbHQ9XCJcIiAvPlxuICAgICAgICAgICAgPGRpdj48Yj5cdTA0MUZcdTA0M0JcdTA0MzVcdTA0MzJcdTA0MzBcdTA0M0FcdTA0MzA8L2I+IDxzcGFuPjNcdTA0MTEgXHUyMDIyICsyPC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyb3N0ZXItY250XCI+JHtjb3VudHMucGxldmFrYX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvc3Rlci1jaGlwXCIgdGl0bGU9XCIke1NXQVJNX1VOSVRTLmJlZ2Vtb3QuZGVzY31cIj5cbiAgICAgICAgICAgIDxpbWcgc3JjPVwiYXNzZXRzL3Nwcml0ZXMvc3dhcm1fYnJ1dGUucG5nXCIgYWx0PVwiXCIgLz5cbiAgICAgICAgICAgIDxkaXY+PGI+XHUwNDExXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNDXHUwNDNFXHUwNDQyPC9iPiA8c3Bhbj41XHUwNDExIFx1MjAyMiAySFA8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInJvc3Rlci1jbnRcIj4ke2NvdW50cy5iZWdlbW90fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUm9sZUhpbnRDYXJkKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3Qgcm9sZXM6IFJvbGVJZFtdID0gWydsb2dpc3QnLCAnZGVmZW5kZXInLCAnb3ZlcnNlZXInXTtcbiAgICBjb25zdCBjYXJkID0gUk9MRV9ISU5UX0NBUkRTW3RoaXMuc2VsZWN0ZWRIaW50Um9sZV07XG4gICAgY29uc3QgdGFic0h0bWwgPSByb2xlc1xuICAgICAgLm1hcCgocikgPT4ge1xuICAgICAgICBjb25zdCBjID0gUk9MRV9ISU5UX0NBUkRTW3JdO1xuICAgICAgICBjb25zdCBpc1NlbCA9IHIgPT09IHRoaXMuc2VsZWN0ZWRIaW50Um9sZTtcbiAgICAgICAgY29uc3QgaXNMaXZlID0gc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgc3QuYWN0aXZlUm9sZSA9PT0gcjtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicm9sZS10YWItYnRuIHRhYi0ke3J9ICR7aXNTZWwgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtaGludC1yb2xlPVwiJHtyfVwiIHRpdGxlPVwiXHUwNDFGXHUwNDMwXHUwNDNDXHUwNDRGXHUwNDQyXHUwNDNBXHUwNDMwOiAke2MudGl0bGV9XCI+XG4gICAgICAgICAgICAke2lzTGl2ZSA/ICc8c3BhbiBjbGFzcz1cInJvbGUtbGl2ZS1kb3RcIj48L3NwYW4+JyA6ICcnfVxuICAgICAgICAgICAgPHNwYW4+JHtjLmljb259ICR7Yy5zaG9ydExhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBzZWN0aW9uc0h0bWwgPSBjYXJkLnNlY3Rpb25zXG4gICAgICAubWFwKFxuICAgICAgICAoc2VjKSA9PiBgXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvbGUtaGludC1zZWMtdGl0bGVcIj4ke3NlYy5oZWFkaW5nfTwvZGl2PlxuICAgICAgICAgIDx1bCBjbGFzcz1cInJvbGUtaGludC1saXN0XCI+XG4gICAgICAgICAgICAke3NlYy5pdGVtcy5tYXAoKGl0ZW0pID0+IGA8bGk+JHtpdGVtfTwvbGk+YCkuam9pbignJyl9XG4gICAgICAgICAgPC91bD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJyb2xlLWhpbnQtY2FyZCBzdGVlbC1wbGF0ZSBodWQtaW50ZXJhY3RpdmUgYWNjZW50LSR7Y2FyZC5hY2NlbnR9XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLWhpbnQtdG9wXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvbGUtaGludC10YWJzXCI+JHt0YWJzSHRtbH08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9sZS1oaW50LWN0cmxzXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWhpbnQtZXhwYW5kXCIgY2xhc3M9XCJyb2xlLWN0cmwtYnRuXCIgdGl0bGU9XCJcdTA0MUVcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzQVx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQ0MyBcdTA0NDBcdTA0M0VcdTA0M0JcdTA0MzhcIj5cdTI5MjI8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4taGludC1jb2xsYXBzZVwiIGNsYXNzPVwicm9sZS1jdHJsLWJ0blwiIHRpdGxlPVwiJHt0aGlzLmhpbnRDb2xsYXBzZWQgPyAnXHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzMFx1MDQzQ1x1MDQ0Rlx1MDQ0Mlx1MDQzQVx1MDQ0MycgOiAnXHUwNDIxXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzMFx1MDQzQ1x1MDQ0Rlx1MDQ0Mlx1MDQzQVx1MDQ0Myd9XCI+JHt0aGlzLmhpbnRDb2xsYXBzZWQgPyAnKycgOiAnXHUyMjEyJ308L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICR7XG4gICAgICAgICAgdGhpcy5oaW50Q29sbGFwc2VkXG4gICAgICAgICAgICA/ICcnXG4gICAgICAgICAgICA6IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9sZS1oaW50LWJvZHlcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLWhpbnQtZ29hbFwiPjxiPlx1MDQyNlx1MDQzNVx1MDQzQlx1MDQ0Qzo8L2I+ICR7Y2FyZC5nb2FsfTwvZGl2PlxuICAgICAgICAgICAgJHtzZWN0aW9uc0h0bWx9XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9sZS1oaW50LXRpcFwiPlx1RDgzRFx1RENBMSAke2NhcmQudGlwfTwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgXG4gICAgICAgIH1cbiAgICAgIDwvc2VjdGlvbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSYWRhckNhcmQoc3Q6IEJvYXJkR2FtZVN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBzcENlbGwgPSBnZXRTcGF3blBvaW50Q2VsbChzdC5iYXNlUG9zKTtcbiAgICBsZXQgcm93cyA9ICcnO1xuICAgIGZvciAobGV0IGMgPSAyMDsgYyA+PSAwOyBjLS0pIHtcbiAgICAgIGNvbnN0IHogPSBnZXRab25lQmFuZEZvckNlbGwoYyk7XG4gICAgICBjb25zdCBpc0Jhc2UgPSBzdC5iYXNlUG9zID09PSBjO1xuICAgICAgY29uc3QgaW5CeiA9IGlzSW5CYXNlWm9uZShzdC5iYXNlUG9zLCBjKTtcbiAgICAgIGNvbnN0IGlzU3AgPSBzcENlbGwgPT09IGM7XG4gICAgICBjb25zdCBjaCA9IGdldEFjdGl2ZUNoYXNtQXQoc3QsIGMpO1xuICAgICAgY29uc3QgbWluZXNIZXJlID0gc3QubWluZXMuZmlsdGVyKChtKSA9PiBtLnBvcyA9PT0gYyk7XG4gICAgICBjb25zdCBidWdzTCA9IHN0LnN3YXJtcy5maWx0ZXIoKHMpID0+IHMubGFuZSA9PT0gMCAmJiBzLnBvcyA9PT0gYyk7XG4gICAgICBjb25zdCBidWdzUiA9IHN0LnN3YXJtcy5maWx0ZXIoKHMpID0+IHMubGFuZSA9PT0gMSAmJiBzLnBvcyA9PT0gYyk7XG5cbiAgICAgIGxldCB0b2tlbnMgPSAnJztcbiAgICAgIGlmIChpc0Jhc2UpIHRva2VucyArPSBgPHNwYW4gY2xhc3M9XCJ0b2stZG90IHRvay1wMVwiPlx1MDQxMVx1MDQxMFx1MDQxN1x1MDQxMDwvc3Bhbj5gO1xuICAgICAgaWYgKGNoKSB0b2tlbnMgKz0gYDxzcGFuIGNsYXNzPVwidG9rLWRvdCB0b2stY2hhc21cIj5cdTA0MUVcdTA0MTFcdTA0MjAgJHtjaC5pbnZlc3RlZH0vJHtjaC5jb3N0fTwvc3Bhbj5gO1xuICAgICAgaWYgKG1pbmVzSGVyZS5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IG1MYmwgPSBtaW5lc0hlcmUubWFwKChtKSA9PiAobS5sYW5lID09PSAwID8gJ1x1MDQxQicgOiAnXHUwNDFGJykpLmpvaW4oJycpO1xuICAgICAgICB0b2tlbnMgKz0gYDxzcGFuIGNsYXNzPVwidG9rLWRvdCB0b2stbWluZVwiPlx1RDgzRFx1RENBMyR7bUxibH08L3NwYW4+YDtcbiAgICAgIH1cbiAgICAgIGlmIChidWdzTC5sZW5ndGggPiAwKSB0b2tlbnMgKz0gYDxzcGFuIGNsYXNzPVwidG9rLWRvdCB0b2stc3dhcm1cIj5cdTA0MUJcdTAwRDcke2J1Z3NMLmxlbmd0aH08L3NwYW4+YDtcbiAgICAgIGlmIChidWdzUi5sZW5ndGggPiAwKSB0b2tlbnMgKz0gYDxzcGFuIGNsYXNzPVwidG9rLWRvdCB0b2stc3dhcm1cIj5cdTA0MUZcdTAwRDcke2J1Z3NSLmxlbmd0aH08L3NwYW4+YDtcblxuICAgICAgY29uc3Qgcm93Q2xzID0gW1xuICAgICAgICAncmFkYXItcm93JyxcbiAgICAgICAgY2ggPyAnaGFzLWNoYXNtJyA6ICcnLFxuICAgICAgICBpbkJ6ID8gJ2luLWJ6JyA6ICcnLFxuICAgICAgICBpc1NwID8gJ2lzLXNwJyA6ICcnLFxuICAgICAgXVxuICAgICAgICAuZmlsdGVyKEJvb2xlYW4pXG4gICAgICAgIC5qb2luKCcgJyk7XG5cbiAgICAgIGNvbnN0IHNlY0xibCA9IGMgPT09IDIwID8gJ1x1MDQyOFx1MDQzMFx1MDQ0NVx1MDQ0Mlx1MDQzMCAoKzZcdTA0MTEpJyA6IGlzU3AgPyAnXHUwNDIyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzMlx1MDQ0Qlx1MDQzRi4nIDogaW5CeiA/ICdcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCJyA6IGArJHt6LmJpb0luY29tZX0gXHUwNDExXHUwNDM4XHUwNDNFYDtcblxuICAgICAgcm93cyArPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCIke3Jvd0Nsc31cIiBkYXRhLXJhZGFyLWNlbGw9XCIke2N9XCIgc3R5bGU9XCJib3JkZXItbGVmdC1jb2xvcjoke3ouY29sb3J9XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJyYWRhci1udW1cIj4ke2N9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicmFkYXItc2VjXCI+JHtzZWNMYmx9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicmFkYXItdG9rZW5zXCI+JHt0b2tlbnN9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxzZWN0aW9uIGNsYXNzPVwicmFkYXItY2FyZCBzdGVlbC1wbGF0ZSBodWQtaW50ZXJhY3RpdmVcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5cbiAgICAgICAgICA8c3Bhbj5cdTA0MUFcdTA0MzBcdTA0NDBcdTA0NDJcdTA0MzAgXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNBXHUwNDMwICgwXHUyMDEzMjApPC9zcGFuPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjkuNXB4XCI+XHUwNDFBXHUwNDNCXHUwNDM4XHUwNDNBIFx1MjAxNCBcdTA0M0FcdTA0MzBcdTA0M0NcdTA0MzVcdTA0NDBcdTA0MzA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmFkYXItbGlzdFwiPiR7cm93c308L2Rpdj5cbiAgICAgIDwvc2VjdGlvbj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMb2dDYXJkKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgaXRlbXMgPSBzdC5sb2dzXG4gICAgICAubWFwKFxuICAgICAgICAobCkgPT4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibG9nLWl0ZW0gJHtsLnRvbmV9XCI+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJvcGFjaXR5OjAuNjU7Zm9udC1mYW1pbHk6U3RlZWxNb25vLG1vbm9zcGFjZTtmb250LXNpemU6MTBweFwiPltcdTA0MjAke2wucm91bmR9XTwvc3Bhbj4gJHtsLnRleHR9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImxvZy1jYXJkIHN0ZWVsLXBsYXRlIGh1ZC1pbnRlcmFjdGl2ZVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPlxuICAgICAgICAgIDxzcGFuPlx1MDQxNlx1MDQ0M1x1MDQ0MFx1MDQzRFx1MDQzMFx1MDQzQiBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0MzA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4+XHUwNDFDXHUwNDM4XHUwNDNEXHUwNDRCOiAke3N0Lm1pbmVzLmxlbmd0aH0gXHUyMDIyIFx1MDQyMFx1MDQzRVx1MDQzOTogJHtzdC5zd2FybXMubGVuZ3RofTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJsb2ctbGlzdFwiPiR7aXRlbXN9PC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTG9naXN0T2Rkc1N0cmlwKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgYmFzZSA9IHN0LmJhc2VQb3MgPT09IDIwID8gMyA6IDE7XG4gICAgY29uc3QgcGlsbHM6IHN0cmluZ1tdID0gW107XG4gICAgZm9yIChsZXQgbiA9IDE7IG4gPD0gNjsgbisrKSB7XG4gICAgICBjb25zdCBib251cyA9IG4gPD0gc3QucG93ZXI7XG4gICAgICBjb25zdCB0b3RhbCA9IGJhc2UgKyAoYm9udXMgPyAxIDogMCk7XG4gICAgICBwaWxscy5wdXNoKFxuICAgICAgICBgPGRpdiBjbGFzcz1cIm9kZHMtcGlwICR7Ym9udXMgPyAnaXMtcGFydCcgOiAnJ31cIiB0aXRsZT1cIlx1MDQxM1x1MDQ0MFx1MDQzMFx1MDQzRFx1MDQ0QyAke259OiArJHt0b3RhbH0gXHUwNDE0XHUwNDM1XHUwNDQyLlwiPjxiPiR7bn08L2I+PHNwYW4+KyR7dG90YWx9XHUwNDE0PC9zcGFuPjwvZGl2PmBcbiAgICAgICk7XG4gICAgfVxuICAgIHJldHVybiBgPGRpdiBjbGFzcz1cImRpY2Utb2Rkcy1zdHJpcFwiPiR7cGlsbHMuam9pbignJyl9PC9kaXY+YDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29tbWFuZERvY2soc3Q6IEJvYXJkR2FtZVN0YXRlKTogc3RyaW5nIHtcbiAgICAvLyAxLiBMT0dJU1QgXHUyMDE0IERJQ0UgUk9MTFxuICAgIGlmIChzdC5hY3RpdmVSb2xlID09PSAnbG9naXN0JyAmJiBzdC5zdWJQaGFzZSA9PT0gJ2xvZ2lzdF9kaWNlJykge1xuICAgICAgY29uc3QgZmFjZVRvU2hvdyA9IHRoaXMuZGljZVJvbGxpbmcgPyB0aGlzLmRpY2VUaWNrRmFjZSA6IG51bGw7XG4gICAgICBjb25zdCBkaWNlSHRtbCA9IHJlbmRlckRpY2VGYWNlU3ZnKGZhY2VUb1Nob3csIHRoaXMuZGljZVJvbGxpbmcgPyAnI2I0NTMwOScgOiAnIzBmMTcyYScpO1xuICAgICAgY29uc3QgYmFzZUluYyA9IHN0LmJhc2VQb3MgPT09IDIwID8gMyA6IDE7XG4gICAgICBjb25zdCBoaW50ID0gYFx1MDQxNFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNDogPGI+KyR7YmFzZUluY30gXHUwNDE0XHUwNDM1XHUwNDQyLjwvYj4ke1xuICAgICAgICBzdC5wb3dlciA+IDAgPyBgICgrMSBcdTA0MTRcdTA0MzVcdTA0NDIuLCBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDMwIEQ2IFx1MDQzMlx1MDQ0Qlx1MDQzRlx1MDQzMFx1MDQzNFx1MDQzNVx1MDQ0MiA8Yj4xXHUyMDEzJHtzdC5wb3dlcn08L2I+KWAgOiAnIChcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IDAgXHUwNDMxXHUwNDNFXHUwNDNEXHUwNDQzXHUwNDQxXHUwNDMwIEQ2IFx1MDQzRFx1MDQzNVx1MDQ0MiknXG4gICAgICB9YDtcblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjb21tYW5kLWRvY2sgc3RlZWwtcGxhdGUgaHVkLWludGVyYWN0aXZlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhhemFyZC1iYXJcIj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY21kLWhlYWRlclwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbWQtdGl0bGVcIj5cdTI2OTkgXHUwNDI1XHUwNDNFXHUwNDM0IDE6IFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MiBcdTIwMTQgXHUwNDI4XHUwNDMwXHUwNDMzIDEuIFx1MDQxNFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNCAoRDYpPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbWQtc3ViXCI+JHtoaW50fTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGhhc2UxLXJvd1wiPlxuICAgICAgICAgICAgPGRpdiBpZD1cImRpY2UtYm94LWVsXCIgY2xhc3M9XCJkaWNlLWJveCAke3RoaXMuZGljZVJvbGxpbmcgPyAncm9sbGluZycgOiAnJ31cIj4ke2RpY2VIdG1sfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47Z2FwOjVweFwiPlxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTBweDtmbGV4LXdyYXA6d3JhcFwiPlxuICAgICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcm9sbC1kaWNlXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLWJyYXNzXCIgc3R5bGU9XCJwYWRkaW5nOjhweCAxOHB4O2ZvbnQtc2l6ZToxMy41cHhcIiAke1xuICAgICAgICAgICAgICAgICAgdGhpcy5kaWNlUm9sbGluZyA/ICdkaXNhYmxlZCcgOiAnJ1xuICAgICAgICAgICAgICAgIH0+XG4gICAgICAgICAgICAgICAgICAke3RoaXMuZGljZVJvbGxpbmcgPyAnXHVEODNDXHVERkIyIFx1MDQxQVx1MDQ0MFx1MDQ0M1x1MDQ0Mlx1MDQzOFx1MDQzQyBcdTA0M0FcdTA0NDNcdTA0MzFcdTA0MzhcdTA0M0EuLi4nIDogJ1x1RDgzQ1x1REZCMiBcdTA0MTFcdTA0NDBcdTA0M0VcdTA0NDFcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDNBIEQ2J31cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4O2NvbG9yOiM5NGEzYjhcIj5bXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM1XHUwNDNCXSBcdTA0MzhcdTA0M0JcdTA0MzggW0VudGVyXTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICR7dGhpcy5yZW5kZXJMb2dpc3RPZGRzU3RyaXAoc3QpfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgLy8gMi4gTE9HSVNUIFx1MjAxNCBDSE9PU0UgT05FIEFDVElPTlxuICAgIGlmIChzdC5hY3RpdmVSb2xlID09PSAnbG9naXN0JyAmJiBzdC5zdWJQaGFzZSA9PT0gJ2xvZ2lzdF9hY3Rpb24nKSB7XG4gICAgICBjb25zdCBtMSA9IGNhbkxvZ2lzdE1vdmUxKHN0KTtcbiAgICAgIGNvbnN0IG0yID0gY2FuTG9naXN0TW92ZTIoc3QpO1xuICAgICAgY29uc3QgcHdyID0gY2FuTG9naXN0VXBncmFkZVBvd2VyKHN0KTtcbiAgICAgIGNvbnN0IGNhblN0YXkgPSBjYW5Mb2dpc3REaXNtYW50bGVTdGF5KHN0KTtcbiAgICAgIGNvbnN0IGNhbkJhY2sgPSBjYW5Mb2dpc3REaXNtYW50bGVCYWNrKHN0KTtcbiAgICAgIGNvbnN0IGNoYXNtQWhlYWQgPSBnZXRDaGFzbUFoZWFkKHN0KTtcbiAgICAgIGNvbnN0IGNoYXNtQ2hlY2sgPSBjYW5Mb2dpc3RJbnZlc3RDaGFzbShzdCk7XG4gICAgICBjb25zdCByb2NrZXRDaGVjayA9IGNhbkxvZ2lzdEZ1ZWxSb2NrZXQoc3QpO1xuXG4gICAgICBsZXQgZGljZUNoaXAgPSAnJztcbiAgICAgIGlmIChzdC5sYXN0RGljZSkge1xuICAgICAgICBjb25zdCBsZCA9IHN0Lmxhc3REaWNlO1xuICAgICAgICBkaWNlQ2hpcCA9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGljZS1yZXN1bHQtY2hpcCAke2xkLmJvbnVzUGFydCA/ICdvdXRjb21lLXBhcnQnIDogJyd9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGljZS1taW5pXCI+JHtyZW5kZXJEaWNlRmFjZVN2ZyhsZC5yb2xsLCBsZC5ib251c1BhcnQgPyAnIzE2NjUzNCcgOiAnIzBmMTcyYScpfTwvZGl2PlxuICAgICAgICAgICAgPHNwYW4+WyR7bGQucm9sbH1dICR7bGQuc3VtbWFyeX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNoYXNtQnRuID0gY2hhc21BaGVhZFxuICAgICAgICA/IGA8YnV0dG9uIGlkPVwiYnRuLWxvZy1jaGFzbVwiIGRhdGEtcHJldmlldz1cImNoYXNtXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtIGJ0bi1icmFzc1wiICR7XG4gICAgICAgICAgICBjaGFzbUNoZWNrLmFsbG93ZWQgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICB9IHRpdGxlPVwiJHtjaGFzbUNoZWNrLnJlYXNvbiA/PyBgXHUwNDEyXHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MzIgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyIChcdTA0M0FcdTA0M0IuICR7Y2hhc21BaGVhZC5jZWxsfSlgfVwiPlxuICAgICAgICAgICAgXHVEODNFXHVEREYxIFx1MDQxRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzMiAoJHtjaGFzbUFoZWFkLmludmVzdGVkfS8ke2NoYXNtQWhlYWQuY29zdH0pXG4gICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICA6ICcnO1xuXG4gICAgICBjb25zdCByb2NrZXRCdG4gPVxuICAgICAgICBzdC5iYXNlUG9zID09PSAyMFxuICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJidG4tbG9nLXJvY2tldFwiIGRhdGEtcHJldmlldz1cInJvY2tldFwiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tYnJhc3NcIiAke1xuICAgICAgICAgICAgICByb2NrZXRDaGVjay5hbGxvd2VkID8gJycgOiAnZGlzYWJsZWQnXG4gICAgICAgICAgICB9IHRpdGxlPVwiJHtyb2NrZXRDaGVjay5yZWFzb24gPz8gJ1x1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NDMgKCsxIFx1MDQzN1x1MDQzMCAxIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyknfVwiPlxuICAgICAgICAgICAgICBcdUQ4M0RcdURFODAgXHUwNDIwXHUwNDMwXHUwNDNBXHUwNDM1XHUwNDQyXHUwNDMwICsxICgxXHUwNDE0KSBbJHtzdC5yb2NrZXRGdWVsfS8ke1JPQ0tFVF9GVUVMX1RBUkdFVH1dXG4gICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgICAgOiAnJztcblxuICAgICAgbGV0IHN1YlBpY2tlciA9ICcnO1xuICAgICAgaWYgKHRoaXMuY2hhc21CdWlsZE9wZW4gJiYgY2hhc21DaGVjay5hbGxvd2VkICYmIGNoYXNtQ2hlY2suY2hhc20pIHtcbiAgICAgICAgY29uc3QgY2ggPSBjaGFzbUNoZWNrLmNoYXNtO1xuICAgICAgICBjb25zdCByZW1haW5pbmcgPSBjaC5jb3N0IC0gY2guaW52ZXN0ZWQ7XG4gICAgICAgIGxldCBidG5zID0gJyc7XG4gICAgICAgIGZvciAobGV0IGFtdCA9IDE7IGFtdCA8PSBjaGFzbUNoZWNrLm1heEludmVzdDsgYW10KyspIHtcbiAgICAgICAgICBjb25zdCBjbG9zZXMgPSBhbXQgPj0gcmVtYWluaW5nO1xuICAgICAgICAgIGJ0bnMgKz0gYDxidXR0b24gY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtICR7Y2xvc2VzID8gJ2J0bi1icmFzcycgOiAnYnRuLXRlYWwnfVwiIGRhdGEtY2hhc20tcGFydHM9XCIke2FtdH1cIj4ke1xuICAgICAgICAgICAgY2xvc2VzID8gYFx1MDQyM1x1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzIgKyBcdTA0MjhcdTA0MzBcdTA0MzMgKCR7YW10fVx1MDQxNClgIDogYCR7YW10fSBcdTA0MTRcdTA0MzVcdTA0NDIuYFxuICAgICAgICAgIH08L2J1dHRvbj5gO1xuICAgICAgICB9XG4gICAgICAgIHN1YlBpY2tlciA9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3ViLXBpY2tlclwiIHN0eWxlPVwiYm9yZGVyLWNvbG9yOiNmOTczMTZcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjExcHhcIj5cdTA0MUVcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzIgXHUwNDNBXHUwNDNCLiAke2NoLmNlbGx9ICgke2NoLmludmVzdGVkfS8ke2NoLmNvc3R9LCBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgJHtyZW1haW5pbmd9XHUwNDE0KTo8L3NwYW4+XG4gICAgICAgICAgICAke2J0bnN9XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNhbmNlbC1zdWJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIj5cdTA0MUVcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjb21tYW5kLWRvY2sgc3RlZWwtcGxhdGUgaHVkLWludGVyYWN0aXZlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhhemFyZC1iYXJcIj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY21kLWhlYWRlclwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbWQtdGl0bGVcIj5cdTI2OTkgXHUwNDI1XHUwNDNFXHUwNDM0IDE6IFx1MDQxQlx1MDQzRVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0MiBcdTIwMTQgXHUwNDI4XHUwNDMwXHUwNDMzIDIuIFx1MDQxMlx1MDQ0Qlx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MUVcdTA0MTRcdTA0MURcdTA0MUUgXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDQxXHUwNDQyXHUwNDMyXHUwNDM4XHUwNDM1PC9zcGFuPlxuICAgICAgICAgICAgJHtkaWNlQ2hpcH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGhhc2UyLWdyb3Vwc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1yb3dcIj5cbiAgICAgICAgICAgICAgJHtjaGFzbUJ0bn1cbiAgICAgICAgICAgICAgJHtyb2NrZXRCdG59XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbG9nLW1vdmUxXCIgZGF0YS1wcmV2aWV3PVwibW92ZTFcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLXRlYWxcIiAke1xuICAgICAgICAgICAgICAgIG0xLmFsbG93ZWQgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICAgICAgfSB0aXRsZT1cIiR7bTEucmVhc29uID8/IGBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzJcdTA0MzhcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEMgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDQzIFx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0M0IuICR7bTEudGFyZ2V0UG9zfSAoXHUwNDMxXHUwNDM1XHUwNDQxXHUwNDNGXHUwNDNCXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFKWB9XCI+XG4gICAgICAgICAgICAgICAgXHUyNUI2IFx1MDQxNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyArMSAoMFx1MDQxNClcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbG9nLW1vdmUyXCIgZGF0YS1wcmV2aWV3PVwibW92ZTJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWJyYXNzXCIgJHtcbiAgICAgICAgICAgICAgICBtMi5hbGxvd2VkID8gJycgOiAnZGlzYWJsZWQnXG4gICAgICAgICAgICAgIH0gdGl0bGU9XCIke20yLnJlYXNvbiA/PyBgXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0MyBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCLiAke20yLnRhcmdldFBvc30gKDEgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDKWB9XCI+XG4gICAgICAgICAgICAgICAgXHVEODNEXHVERDI1IFx1MDQxNVx1MDQ0NVx1MDQzMFx1MDQ0Mlx1MDQ0QyArMiAoMVx1MDQxNClcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbG9nLXBvd2VyXCIgZGF0YS1wcmV2aWV3PVwicG93ZXJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLXRlYWxcIiAke1xuICAgICAgICAgICAgICAgIHB3ci5hbGxvd2VkID8gJycgOiAnZGlzYWJsZWQnXG4gICAgICAgICAgICAgIH0gdGl0bGU9XCIke3B3ci5yZWFzb24gPz8gYFx1MDQxRlx1MDQzRVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0Mlx1MDQ0QyBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgXHUwNDM0XHUwNDNFICR7c3QucG93ZXIgKyAxfSAoJHtwd3IuY29zdH0gXHUwNDE0XHUwNDM1XHUwNDQyLilgfVwiPlxuICAgICAgICAgICAgICAgIFx1RDgzRFx1REQwQiBcdTA0MTdcdTA0MzBcdTA0MzJcdTA0M0VcdTA0MzQgKzEgKCR7cHdyLmNvc3R9XHUwNDE0KVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1sb2ctc3RheVwiIGRhdGEtcHJldmlldz1cInN0YXlcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIiAke1xuICAgICAgICAgICAgICAgIGNhblN0YXkgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICAgICAgfSB0aXRsZT1cIiR7Y2FuU3RheSA/ICdcdTA0MjBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0FcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzNTogKzEgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDJyA6ICdcdTA0MjBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0FcdTA0MzAgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0MjhcdTA0MzBcdTA0NDVcdTA0NDJcdTA0MzUgKFx1MDQzQVx1MDQzQi4gMjApJ31cIj5cbiAgICAgICAgICAgICAgICBcdUQ4M0RcdUREMjcgXHUwNDIwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwICgrMVx1MDQxNClcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tbG9nLWJhY2tcIiBkYXRhLXByZXZpZXc9XCJiYWNrXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtXCIgJHtcbiAgICAgICAgICAgICAgICBjYW5CYWNrID8gJycgOiAnZGlzYWJsZWQnXG4gICAgICAgICAgICAgIH0gdGl0bGU9XCIke2NhbkJhY2sgPyAnXHUwNDFFXHUwNDQyXHUwNDRBXHUwNDM1XHUwNDQ1XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzRFx1MDQzMCAtMSBcdTA0M0FcdTA0M0JcdTA0MzVcdTA0NDJcdTA0M0FcdTA0NDMgXHUwNDM4IFx1MDQzMlx1MDQzN1x1MDQ0Rlx1MDQ0Mlx1MDQ0QyArMiBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzgnIDogJ1x1MDQxRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzRSBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCLiAwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzIgXHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDM1J31cIj5cbiAgICAgICAgICAgICAgICBcdUQ4M0RcdUREMjcgXHUwNDIxXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MjIxMjEgKCsyXHUwNDE0KVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgJHtzdWJQaWNrZXJ9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgLy8gMy4gREVGRU5ERVIgVFVSTlxuICAgIGlmIChzdC5hY3RpdmVSb2xlID09PSAnZGVmZW5kZXInICYmIHN0LnN1YlBoYXNlID09PSAnZGVmZW5kZXJfdHVybicpIHtcbiAgICAgIGNvbnN0IGNhblR1cnJldCA9IGNhbkRlZmVuZGVyQnV5VHVycmV0KHN0KTtcbiAgICAgIGNvbnN0IGNhbk1pbmUgPSBjYW5EZWZlbmRlckJ1eU1pbmUoc3QpO1xuICAgICAgY29uc3QgY2FuU2hvb3QgPSBjYW5EZWZlbmRlclNob290KHN0KTtcbiAgICAgIGNvbnN0IHNhcHBlciA9IGNhbkRlZmVuZGVyU2FwcGVyKHN0KTtcbiAgICAgIGNvbnN0IG5vQmFzaWNQb3NzaWJsZSA9ICFjYW5TaG9vdCAmJiAhc2FwcGVyLmFsbG93ZWQ7XG4gICAgICBjb25zdCBjYW5FbmRUdXJuID0gc3QuZGVmZW5kZXJBY3Rpb25Eb25lIHx8IG5vQmFzaWNQb3NzaWJsZTtcblxuICAgICAgY29uc3Qgc2FwcGVyTGFiZWwgPVxuICAgICAgICBzYXBwZXIubW9kZSA9PT0gJ2ZyZWVfbmV3J1xuICAgICAgICAgID8gJ1x1RDgzRFx1REQyNyBcdTA0MjFcdTA0MzBcdTA0M0ZcdTA0NTFcdTA0NDA6IFx1MDQxRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0MzAgKDBcdTA0MTQpJ1xuICAgICAgICAgIDogc2FwcGVyLm1vZGUgPT09ICdyZWxvY2F0ZV96b25lJyB8fCBzYXBwZXIubW9kZSA9PT0gJ3JlbG9jYXRlX29sZF9mb3JfZnJlZSdcbiAgICAgICAgICA/ICdcdUQ4M0RcdUREMjcgXHUwNDIxXHUwNDMwXHUwNDNGXHUwNDUxXHUwNDQwOiBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzICgwXHUwNDE0KSdcbiAgICAgICAgICA6ICdcdUQ4M0RcdUREMjcgXHUwNDIxXHUwNDMwXHUwNDNGXHUwNDUxXHUwNDQwICgwXHUwNDE0KSc7XG5cbiAgICAgIGxldCBzdWJQaWNrZXIgPSAnJztcbiAgICAgIGlmICh0aGlzLmRlZmVuZGVyTW9kZS50eXBlID09PSAnYnV5X21pbmVfcGlja19vbGQnKSB7XG4gICAgICAgIGNvbnN0IG1pbmVCdG5zID0gc3QubWluZXNcbiAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgKG0pID0+XG4gICAgICAgICAgICAgIGA8YnV0dG9uIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tYnJhc3NcIiBkYXRhLXBpY2stb2xkLW1pbmU9XCJidXk6JHttLmlkfVwiPlx1MDQxQ1x1MDQzOFx1MDQzRFx1MDQzMCAke2Zvcm1hdENvb3JkKG0ubGFuZSwgbS5wb3MpfTwvYnV0dG9uPmBcbiAgICAgICAgICApXG4gICAgICAgICAgLmpvaW4oJycpO1xuICAgICAgICBzdWJQaWNrZXIgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1Yi1waWNrZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjExcHhcIj5cdTA0MURcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDM1IFx1MDQ0M1x1MDQzNlx1MDQzNSAke01BWF9NSU5FU30gXHUwNDNDXHUwNDM4XHUwNDNEXHUwNDRCIFx1MjAxNCBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDM4ICgxXHUwNDE0KTo8L3NwYW4+XG4gICAgICAgICAgICAke21pbmVCdG5zfVxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jYW5jZWwtc3ViXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtXCI+XHUwNDFFXHUwNDQyXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZGVmZW5kZXJNb2RlLnR5cGUgPT09ICdidXlfbWluZV9wbGFjZScgfHwgdGhpcy5kZWZlbmRlck1vZGUudHlwZSA9PT0gJ3NhcHBlcl9wbGFjZScpIHtcbiAgICAgICAgY29uc3QgaXNCdXkgPSB0aGlzLmRlZmVuZGVyTW9kZS50eXBlID09PSAnYnV5X21pbmVfcGxhY2UnO1xuICAgICAgICBjb25zdCBjb29yZHMgPSBnZXRFbXB0eUJhc2Vab25lQ29vcmRzKHN0KTtcbiAgICAgICAgY29uc3QgY2VsbEJ0bnMgPSBjb29yZHNcbiAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgKGMpID0+XG4gICAgICAgICAgICAgIGA8YnV0dG9uIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tdGVhbFwiIGRhdGEtcGxhY2UtbWluZT1cIiR7Yy5sYW5lfToke2MucG9zfVwiPiR7Zm9ybWF0Q29vcmQoYy5sYW5lLCBjLnBvcyl9PC9idXR0b24+YFxuICAgICAgICAgIClcbiAgICAgICAgICAuam9pbignJyk7XG4gICAgICAgIHN1YlBpY2tlciA9IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3ViLXBpY2tlclwiIHN0eWxlPVwiYm9yZGVyLWNvbG9yOiMyMmM1NWVcIj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjExcHhcIj4ke2lzQnV5ID8gJ1x1MDQxQVx1MDQ0M1x1MDQzNFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzICgxXHUwNDE0KScgOiAnXHUwNDIxXHUwNDMwXHUwNDNGXHUwNDUxXHUwNDQwICgwXHUwNDE0KSBcdTIwMTQgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzQVx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQzQVx1MDQ0Myd9IChcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDNCXHUwNDM4XHUwNDNBXHUwNDNEXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0MzUpOjwvc3Bhbj5cbiAgICAgICAgICAgICR7Y2VsbEJ0bnN9XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNhbmNlbC1zdWJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIj5cdTA0MUVcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5kZWZlbmRlck1vZGUudHlwZSA9PT0gJ3NhcHBlcl9waWNrX29sZCcpIHtcbiAgICAgICAgY29uc3QgcG9vbCA9IGdldE1pbmVzSW5CYXNlWm9uZShzdCkubGVuZ3RoID4gMCA/IGdldE1pbmVzSW5CYXNlWm9uZShzdCkgOiBzdC5taW5lcztcbiAgICAgICAgY29uc3QgbWluZUJ0bnMgPSBwb29sXG4gICAgICAgICAgLm1hcChcbiAgICAgICAgICAgIChtKSA9PlxuICAgICAgICAgICAgICBgPGJ1dHRvbiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWJyYXNzXCIgZGF0YS1waWNrLW9sZC1taW5lPVwic2FwcGVyOiR7bS5pZH1cIj5cdTA0MUNcdTA0MzhcdTA0M0RcdTA0MzAgJHtmb3JtYXRDb29yZChtLmxhbmUsIG0ucG9zKX08L2J1dHRvbj5gXG4gICAgICAgICAgKVxuICAgICAgICAgIC5qb2luKCcnKTtcbiAgICAgICAgc3ViUGlja2VyID0gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdWItcGlja2VyXCI+XG4gICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4XCI+XHUwNDIxXHUwNDMwXHUwNDNGXHUwNDUxXHUwNDQwICgwXHUwNDE0KTogXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQxQ1x1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDM4Ojwvc3Bhbj5cbiAgICAgICAgICAgICR7bWluZUJ0bnN9XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNhbmNlbC1zdWJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc21cIj5cdTA0MUVcdTA0NDJcdTA0M0NcdTA0MzVcdTA0M0RcdTA0MzA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5kZWZlbmRlck1vZGUudHlwZSA9PT0gJ3Nob290X3BpY2snKSB7XG4gICAgICAgIGNvbnN0IGJ1Z3MgPSBnZXRTaG9vdGFibGVCdWdzKHN0KTtcbiAgICAgICAgY29uc3QgYnVnQnRucyA9IGJ1Z3NcbiAgICAgICAgICAubWFwKChzdykgPT4ge1xuICAgICAgICAgICAgY29uc3QgdSA9IFNXQVJNX1VOSVRTW3N3LmtpbmRdO1xuICAgICAgICAgICAgY29uc3QgaHBUeHQgPSBzdy5tYXhIcCA+IDEgPyBgICR7c3cuaHB9LyR7c3cubWF4SHB9SFBgIDogJyc7XG4gICAgICAgICAgICByZXR1cm4gYDxidXR0b24gY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtIGJ0bi1kYW5nZXJcIiBkYXRhLXNob290LWlkPVwiJHtzdy5pZH1cIj4ke3UubmFtZX0ke2hwVHh0fSAoJHtmb3JtYXRDb29yZChzdy5sYW5lLCBzdy5wb3MpfSk8L2J1dHRvbj5gO1xuICAgICAgICAgIH0pXG4gICAgICAgICAgLmpvaW4oJycpO1xuICAgICAgICBzdWJQaWNrZXIgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1Yi1waWNrZXJcIiBzdHlsZT1cImJvcmRlci1jb2xvcjojMzhiZGY4XCI+XG4gICAgICAgICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4XCI+XHUwNDEyXHUwNDRCXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCIChcdTIyMTIxIEhQKSBcdTIwMTQgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQ0QyAoXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzQlx1MDQzOFx1MDQzQVx1MDQzRFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNSk6PC9zcGFuPlxuICAgICAgICAgICAgJHtidWdCdG5zfVxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jYW5jZWwtc3ViXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtXCI+XHUwNDFFXHUwNDQyXHUwNDNDXHUwNDM1XHUwNDNEXHUwNDMwPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY29tbWFuZC1kb2NrIHN0ZWVsLXBsYXRlIGh1ZC1pbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoYXphcmQtYmFyXCI+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNtZC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY21kLXRpdGxlXCIgc3R5bGU9XCJjb2xvcjojN2RkM2ZjXCI+XHVEODNEXHVERUUxIFx1MDQyNVx1MDQzRVx1MDQzNCAyOiBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EgXHUyMDE0IFx1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzQVx1MDQzOCBcdTA0MzggMSBcdTA0MzFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzUgXHUwNDM0XHUwNDM1XHUwNDM5XHUwNDQxXHUwNDQyXHUwNDMyXHUwNDM4XHUwNDM1PC9zcGFuPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1lbmQtZGVmZW5kZXJcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gJHtjYW5FbmRUdXJuID8gJ2J0bi1icmFzcycgOiAnJ31cIiB0aXRsZT1cIlx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDVcdTA0M0VcdTA0MzQgXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRFIFx1MDQyMFx1MDQzRVx1MDQ0RlwiPlxuICAgICAgICAgICAgICAke3N0LmRlZmVuZGVyQWN0aW9uRG9uZSA/ICdcdTI1QjYgXHUwNDE0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM1OiBcdTA0MjVcdTA0M0VcdTA0MzQgXHUwNDIwXHUwNDNFXHUwNDRGIFx1MjE5MicgOiBub0Jhc2ljUG9zc2libGUgPyAnXHUyNUI2IFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDVcdTA0M0VcdTA0MzQgXHUwNDIwXHUwNDNFXHUwNDRFIFx1MjE5MicgOiAnXHUyNUI2IFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQyMFx1MDQzRVx1MDQ0RSBcdTIxOTInfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBoYXNlMi1ncm91cHNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm93LXRhZ1wiPlx1MDQxRlx1MDQzRVx1MDQzQVx1MDQ0M1x1MDQzRlx1MDQzQVx1MDQzODo8L3NwYW4+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tZGVmLXR1cnJldFwiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tdGVhbFwiICR7XG4gICAgICAgICAgICAgICAgY2FuVHVycmV0ID8gJycgOiAnZGlzYWJsZWQnXG4gICAgICAgICAgICAgIH0gdGl0bGU9XCJcdTA0MUFcdTA0NDNcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzRFx1MDQzMCBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NDMgXHUwNDM3XHUwNDMwIDEgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIChcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDEuICR7TUFYX1RVUlJFVFN9KVwiPlxuICAgICAgICAgICAgICAgIFx1RDgzRFx1REVFMSBcdTA0MjJcdTA0NDNcdTA0NDBcdTA0MzVcdTA0M0JcdTA0NEMgKDFcdTA0MTQpIFske3N0LnR1cnJldHN9LyR7TUFYX1RVUlJFVFN9XVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1kZWYtbWluZVwiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tYnJhc3NcIiAke1xuICAgICAgICAgICAgICAgIGNhbk1pbmUgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICAgICAgfSB0aXRsZT1cIlx1MDQxQVx1MDQ0M1x1MDQzRlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDM3XHUwNDMwIDEgXHUwNDE0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgKFx1MDQzQ1x1MDQzMFx1MDQzQVx1MDQ0MS4gJHtNQVhfTUlORVN9KVwiPlxuICAgICAgICAgICAgICAgIFx1RDgzRFx1RENBMyBcdTA0MUNcdTA0MzhcdTA0M0RcdTA0MzAgKDFcdTA0MTQpIFske3N0Lm1pbmVzLmxlbmd0aH0vJHtNQVhfTUlORVN9XVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjojOTRhM2I4O21hcmdpbi1sZWZ0OjRweFwiPlx1MDQxRVx1MDQzMVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0Mzg6IDxiIHN0eWxlPVwiY29sb3I6I2ZiYmYyNFwiPiR7c3QucGFydHN9PC9iPjwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1yb3dcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJyb3ctdGFnXCI+JHtzdC5kZWZlbmRlckFjdGlvbkRvbmUgPyAnXHUyNzEzIFx1MDQyMVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQzMFx1MDQzRFx1MDQzRTonIDogJ1x1MDQxMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzRVx1MDQzNTonfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1kZWYtc2hvb3RcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWRhbmdlclwiICR7XG4gICAgICAgICAgICAgICAgY2FuU2hvb3QgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICAgICAgfSB0aXRsZT1cIjEgXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDNEIFx1MDQzQlx1MDQ0RVx1MDQzMVx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0NDMgXHUwNDMyIFx1MDQxN1x1MDQzRVx1MDQzRFx1MDQzNSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NEIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzBcdTA0M0NcdTA0M0VcdTA0MzkgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDM1ICgwIFx1MDQxNFx1MDQzNVx1MDQ0Mi4pXCI+XG4gICAgICAgICAgICAgICAgXHVEODNDXHVERkFGIFx1MDQxMlx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzQiAoMFx1MDQxNClcbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tZGVmLXNhcHBlclwiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tdGVhbFwiICR7XG4gICAgICAgICAgICAgICAgc2FwcGVyLmFsbG93ZWQgPyAnJyA6ICdkaXNhYmxlZCdcbiAgICAgICAgICAgICAgfSB0aXRsZT1cIiR7c2FwcGVyLnJlYXNvbiA/PyAnXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQyXHUwNDRDIDEgXHUwNDFDXHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQzMiBcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDRCIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQzN1x1MDQzMCAwIFx1MDQxNFx1MDQzNVx1MDQ0Mi4gXHUwNDNGXHUwNDQwXHUwNDM4IDAgXHUwNDNDXHUwNDM4XHUwNDNEIFx1MDQzMiBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzUnfVwiPlxuICAgICAgICAgICAgICAgICR7c2FwcGVyTGFiZWx9XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAke3N1YlBpY2tlcn1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICAvLyA0LiBPVkVSU0VFUiBcdTIwMTQgU1BBV05cbiAgICBpZiAoc3QuYWN0aXZlUm9sZSA9PT0gJ292ZXJzZWVyJyAmJiBzdC5zdWJQaGFzZSA9PT0gJ292ZXJzZWVyX3NwYXduJykge1xuICAgICAgY29uc3Qgc3BDZWxsID0gZ2V0U3Bhd25Qb2ludENlbGwoc3QuYmFzZVBvcyk7XG4gICAgICBjb25zdCB1bml0Um93cyA9IFNXQVJNX0tJTkRTX09SREVSLm1hcCgoa2luZCkgPT4ge1xuICAgICAgICBjb25zdCB1ID0gU1dBUk1fVU5JVFNba2luZF07XG4gICAgICAgIGNvbnN0IG9rID0gY2FuT3ZlcnNlZXJTcGF3bihzdCwga2luZCk7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNwYXduLXVuaXQtcGlsbFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzcGF3bi11bml0LW5hbWVcIiB0aXRsZT1cIiR7dS5kZXNjfVwiPjxiPiR7dS5uYW1lfTwvYj4gKCR7dS5jb3N0fVx1MDQxMSk8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tc3dhcm1cIiBkYXRhLXNwYXduPVwiJHtraW5kfTowXCIgZGF0YS1wcmV2aWV3PVwic3Bhd25fbFwiICR7b2sgPyAnJyA6ICdkaXNhYmxlZCd9Plx1MDQxQiR7c3BDZWxsfTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLXN3YXJtXCIgZGF0YS1zcGF3bj1cIiR7a2luZH06MVwiIGRhdGEtcHJldmlldz1cInNwYXduX3JcIiAke29rID8gJycgOiAnZGlzYWJsZWQnfT5cdTA0MUYke3NwQ2VsbH08L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pLmpvaW4oJycpO1xuXG4gICAgICByZXR1cm4gYFxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImNvbW1hbmQtZG9jayBzdGVlbC1wbGF0ZSBodWQtaW50ZXJhY3RpdmUgc3dhcm0tZG9ja1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoYXphcmQtYmFyIHN3YXJtLWhhemFyZFwiPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjbWQtaGVhZGVyXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNtZC10aXRsZVwiIHN0eWxlPVwiY29sb3I6I2U5ZDVmZlwiPlx1RDgzRVx1REQ4MiBcdTA0MjVcdTA0M0VcdTA0MzQgMzogXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQyMFx1MDQzRVx1MDQ0RiBcdTIwMTQgXHUwNDEyXHUwNDRCXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MDQzNlx1MDQ0M1x1MDQzQVx1MDQzRVx1MDQzMiAoJHtzdC5zcGF3bnNUaGlzVHVybn0vJHtNQVhfU1BBV05TX1BFUl9UVVJOfSk8L3NwYW4+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDo4cHg7YWxpZ24taXRlbXM6Y2VudGVyXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicm91bmQtYmFkZ2VcIiBzdHlsZT1cImJvcmRlci1jb2xvcjojYTg1NWY3O2NvbG9yOiNmNWQwZmVcIj5cdUQ4M0VcdURERUMgXHUwNDExXHUwNDM4XHUwNDNFOiAke3N0LmJpb21hc3N9LyR7TUFYX0JJT01BU1N9PC9zcGFuPlxuICAgICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLW92ZXItdG8tbW92ZVwiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tYnJhc3NcIj5cdTI1QjYgXHUwNDE0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM1OiBcdTA0MTRcdTA0MzJcdTA0MzhcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUyMTkyPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3Bhd24tcm93XCI+XG4gICAgICAgICAgICAke3VuaXRSb3dzfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICBgO1xuICAgIH1cblxuICAgIC8vIDUuIE9WRVJTRUVSIFx1MjAxNCBNT1ZFICYgUlVTSFxuICAgIGlmIChzdC5hY3RpdmVSb2xlID09PSAnb3ZlcnNlZXInICYmIHN0LnN1YlBoYXNlID09PSAnb3ZlcnNlZXJfbW92ZScpIHtcbiAgICAgIGNvbnN0IHVubW92ZWQgPSBzdC5zd2FybXMuZmlsdGVyKChzKSA9PiAhcy5tb3ZlZFRoaXNUdXJuKTtcbiAgICAgIGNvbnN0IGNhblJ1c2ggPSBjYW5PdmVyc2VlclJ1c2goc3QpO1xuXG4gICAgICBjb25zdCBidWdCdG5zID0gdW5tb3ZlZFxuICAgICAgICAubWFwKChzdykgPT4ge1xuICAgICAgICAgIGNvbnN0IHUgPSBTV0FSTV9VTklUU1tzdy5raW5kXTtcbiAgICAgICAgICBjb25zdCBocFR4dCA9IHN3Lm1heEhwID4gMSA/IGAgJHtzdy5ocH0vJHtzdy5tYXhIcH1IUGAgOiAnJztcbiAgICAgICAgICByZXR1cm4gYDxidXR0b24gY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtIGJ0bi1zd2FybVwiIGRhdGEtbW92ZS1idWc9XCIke3N3LmlkfVwiIHRpdGxlPVwiXHUwNDE0XHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRDIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQ0Qlx1MDQzQyAoKyR7dS5zcGVlZH0gXHUwNDNBXHUwNDNCLilcIj4ke3Uuc2hvcnROYW1lfSR7aHBUeHR9ICR7Zm9ybWF0Q29vcmQoc3cubGFuZSwgc3cucG9zKX08L2J1dHRvbj5gO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignJyk7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY29tbWFuZC1kb2NrIHN0ZWVsLXBsYXRlIGh1ZC1pbnRlcmFjdGl2ZSBzd2FybS1kb2NrXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhhemFyZC1iYXIgc3dhcm0taGF6YXJkXCI+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNtZC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY21kLXRpdGxlXCIgc3R5bGU9XCJjb2xvcjojZTlkNWZmXCI+XHVEODNFXHVERDgyIFx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MjBcdTA0M0VcdTA0NEYgXHUyMDE0IFx1MDQxNFx1MDQzMlx1MDQzOFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0M0VcdTA0MzIgKCR7c3Quc3dhcm1zLmxlbmd0aCAtIHVubW92ZWQubGVuZ3RofS8ke3N0LnN3YXJtcy5sZW5ndGh9KTwvc3Bhbj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7Z2FwOjZweDthbGlnbi1pdGVtczpjZW50ZXI7ZmxleC13cmFwOndyYXBcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1vdmVyLW1vdmUtYWxsXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtIGJ0bi10ZWFsXCIgJHt1bm1vdmVkLmxlbmd0aCA9PT0gMCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICAgXHVEODNFXHVERDgyIFx1MDQxNFx1MDQzMlx1MDQzOFx1MDQzM1x1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0NDUgKCR7dW5tb3ZlZC5sZW5ndGh9KVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1vdmVyLXJ1c2hcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWRhbmdlclwiICR7Y2FuUnVzaCA/ICcnIDogJ2Rpc2FibGVkJ30gdGl0bGU9XCJcdTA0MTdcdTA0MzAgJHtTV0FSTV9SVVNIX0NPU1R9IFx1MDQxMVx1MDQzOFx1MDQzRSAoMSBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDM3XHUwNDMwIFx1MDQ0NVx1MDQzRVx1MDQzNCk6IFx1MDQxMlx1MDQyMVx1MDQxNSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDMwXHUwNDRFXHUwNDQyICsxIFx1MDQ0OFx1MDQzMFx1MDQzMyBcdTA0MzJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDVcIj5cbiAgICAgICAgICAgICAgICBcdTI2QTEgXHUwNDIwXHUwNDRCXHUwNDMyXHUwNDNFXHUwNDNBIFx1MDQyMFx1MDQzRVx1MDQ0RiAoJHtTV0FSTV9SVVNIX0NPU1R9XHUwNDExKVxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1vdmVyLWF0dGFja1wiIGNsYXNzPVwiYnRuLXN0ZWVsIGJ0bi1zbSBidG4tYnJhc3NcIj5cbiAgICAgICAgICAgICAgICBcdTI1QjYgXHUwNDE0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM1OiBcdTA0MTBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0MzAgXHUyMTkyXG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1yb3dcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIHVubW92ZWQubGVuZ3RoID4gMFxuICAgICAgICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwicm93LXRhZ1wiPlx1MDQxRlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNFx1MDQzRVx1MDQzQTo8L3NwYW4+JHtidWdCdG5zfWBcbiAgICAgICAgICAgICAgICA6IGA8c3BhbiBjbGFzcz1cImNtZC1zdWJcIj4ke1xuICAgICAgICAgICAgICAgICAgICBzdC5zd2FybXMubGVuZ3RoID09PSAwXG4gICAgICAgICAgICAgICAgICAgICAgPyAnXHUwNDFEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDM2XHUwNDQzXHUwNDNBXHUwNDNFXHUwNDMyLiBcdTA0MURcdTA0MzBcdTA0MzZcdTA0M0NcdTA0MzhcdTA0NDJcdTA0MzUgXHUwMEFCXHUwNDE0XHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM1OiBcdTA0MTBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0MzBcdTAwQkIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0OFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0NDBcdTA0MzBcdTA0NDNcdTA0M0RcdTA0MzRcdTA0MzAuJ1xuICAgICAgICAgICAgICAgICAgICAgIDogJ1x1MDQxMlx1MDQ0MVx1MDQzNSBcdTA0MzZcdTA0NDNcdTA0M0FcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0XHUwNDMyXHUwNDM4XHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCLiBcdTA0MUNcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDBBQlx1MDQyMFx1MDQ0Qlx1MDQzMlx1MDQzRVx1MDQzQSBcdTA0MjBcdTA0M0VcdTA0NEZcdTAwQkIgKDMgXHUwNDExXHUwNDM4XHUwNDNFKSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM5XHUwNDQyXHUwNDM4IFx1MDQzQSBcdTA0MTBcdTA0NDJcdTA0MzBcdTA0M0FcdTA0MzUuJ1xuICAgICAgICAgICAgICAgICAgfTwvc3Bhbj5gXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgLy8gNi4gT1ZFUlNFRVIgXHUyMDE0IEFUVEFDSyBSRVNPTFVUSU9OXG4gICAgcmV0dXJuIGBcbiAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY29tbWFuZC1kb2NrIHN0ZWVsLXBsYXRlIGh1ZC1pbnRlcmFjdGl2ZSBzd2FybS1kb2NrXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoYXphcmQtYmFyIHN3YXJtLWhhemFyZFwiPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY21kLWhlYWRlclwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY21kLXRpdGxlXCIgc3R5bGU9XCJjb2xvcjojZmNhNWE1XCI+XHVEODNEXHVEQ0E1IFx1MDQxMFx1MDQ0Mlx1MDQzMFx1MDQzQVx1MDQzMCBcdTA0MjBcdTA0M0VcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzNSAoXHUwNDNBXHUwNDNCLiAke3N0LmJhc2VQb3N9KTwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXNwZWVkdXBcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWJyYXNzXCI+XHUyM0U5IFx1MDQyM1x1MDQ0MVx1MDQzQVx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQ0QzwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNtZC1zdWJcIj5cdTA0MjFcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDRGXHUwNDRFXHUwNDQyIFx1MDQxRlx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzMFx1MDQzQVx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDE3XHUwNDNFXHUwNDNEXHUwNDRCIFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0QiwgXHUwNDM3XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNDIFx1MDQzMVx1MDQ0Q1x1MDQ0RVx1MDQ0MiBcdTA0MjBcdTA0M0VcdTA0MzVcdTA0MzJcdTA0MzhcdTA0M0FcdTA0MzggXHUwNDM4IFx1MDQxMVx1MDQzNVx1MDQzM1x1MDQzNVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0QiBcdTA0M0RcdTA0MzAgXHUwNDNBXHUwNDNCXHUwNDM1XHUwNDQyXHUwNDNBXHUwNDM1IFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQ0Qi4uLjwvZGl2PlxuICAgICAgPC9zZWN0aW9uPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRpdGxlT3ZlcmxheSgpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmQgc3RlZWwtcGxhdGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGF6YXJkLWJhclwiPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1oZXJvXCI+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2VuZ2luZWVyXzEucG5nXCIgYWx0PVwiXHUwNDFCXHUwNDNFXHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyXCIgLz5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxoMSBjbGFzcz1cInRpdGxlLWgxXCI+XHUwNDFGXHUwNDIwXHUwNDFFXHUwNDIyXHUwNDFFXHUwNDFBXHUwNDFFXHUwNDFCOiBcdTA0MjBcdTA0MjNcdTA0MTFcdTA0MTVcdTA0MTY8L2gxPlxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLXN1YlwiPlx1MDQxMlx1MDQ0Qlx1MDQzNlx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNSAyIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0Mlx1MDQzOFx1MDQzMiAxIFx1MjAyMiBcdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDBcdTA0NEIgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQyXHUwNDM4XHUwNDMyIFx1MDQyMFx1MDQzRVx1MDQ0RjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9zd2FybV9icnV0ZS5wbmdcIiBhbHQ9XCJcdTA0MUZcdTA0M0VcdTA0MzJcdTA0MzVcdTA0M0JcdTA0MzhcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDIwXHUwNDNFXHUwNDRGXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtc3VtbWFyeVwiPlxuICAgICAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MCAwIDZweCAwXCI+PGI+XHUwNDE4XHUwNDNEXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM1XHUwNDQwXHUwNDRCIChcdTA0MUJcdTA0M0VcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDIgKyBcdTA0MTdcdTA0MzBcdTA0NDlcdTA0MzhcdTA0NDJcdTA0M0RcdTA0MzhcdTA0M0EpOjwvYj4gXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQ0M1x1MDQ0RSBcdTA0MTFcdTA0MzBcdTA0MzdcdTA0NDMgXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzQi4gMiBcdTA0MzRcdTA0M0UgPGI+XHUwNDI4XHUwNDMwXHUwNDQ1XHUwNDQyXHUwNDRCIChcdTA0M0FcdTA0M0IuIDIwKTwvYj4gXHUwNDQxXHUwNDNBXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDRDIDxiPjMgXHUwNDFFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDMwPC9iPiAoXHUwNDNBXHUwNDNCLiA3LCAxMiwgMTcpLCBcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzUgPGI+XHUwNDFDXHUwNDNFXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIDQrPC9iPiBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ4XHUwNDM4XHUwNDQyXHUwNDM1IDxiPlx1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQVx1MDQ0MyBcdTA0MjBcdTA0MzBcdTA0M0FcdTA0MzVcdTA0NDJcdTA0NEIgNC80PC9iPiBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDM3XHUwNDM2XHUwNDM1IDxiPiR7TUFYX1JPVU5EU30tXHUwNDMzXHUwNDNFIFx1MDQ0MFx1MDQzMFx1MDQ0M1x1MDQzRFx1MDQzNFx1MDQzMDwvYj4hPC9wPlxuICAgICAgICAgICAgPHAgc3R5bGU9XCJtYXJnaW46MFwiPjxiPlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MjBcdTA0M0VcdTA0NEY6PC9iPiBcdTA0M0FcdTA0M0VcdTA0M0ZcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDExXHUwNDM4XHUwNDNFXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDQzLCBcdTA0MzJcdTA0NEJcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzlcdTA0NDJcdTA0MzUgPGI+XHUwNDIwXHUwNDNFXHUwNDM1XHUwNDMyXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDMyPC9iPiwgPGI+XHUwNDFGXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDMwXHUwNDNBPC9iPiBcdTA0MzggPGI+XHUwNDExXHUwNDM1XHUwNDMzXHUwNDM1XHUwNDNDXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyPC9iPiwgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQxQ1x1MDQzOFx1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4IFx1MjAxNCBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDExXHUwNDMwXHUwNDM3XHUwNDQzIDxiPlx1MDQzRFx1MDQzOFx1MDQzNlx1MDQzNSBcdTA0M0FcdTA0M0IuIDA8L2I+IFx1MDQxOFx1MDQxQlx1MDQxOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzVcdTA0NDFcdTA0NEMgXHUwNDMyXHUwNDQxXHUwNDM1IDxiPiR7TUFYX1JPVU5EU30gXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDNFXHUwNDMyPC9iPiE8L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6MTJweDtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO2ZsZXgtd3JhcDp3cmFwXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXN0YXJ0LWdhbWVcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tYnJhc3NcIiBzdHlsZT1cInBhZGRpbmc6MTFweCAyOHB4O2ZvbnQtc2l6ZToxNXB4XCI+XG4gICAgICAgICAgICAgIFx1RDgzRFx1REU4MCBcdTA0MURcdTA0MTBcdTA0MjdcdTA0MTBcdTA0MjJcdTA0MkMgXHUwNDFGXHUwNDEwXHUwNDIwXHUwNDIyXHUwNDE4XHUwNDJFXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tdGl0bGUtcm9sZXNcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tdGVhbFwiIHN0eWxlPVwicGFkZGluZzoxMXB4IDE4cHg7Zm9udC1zaXplOjE0cHhcIj5cbiAgICAgICAgICAgICAgXHVEODNEXHVEQ0NCIFx1MDQxRlx1MDQxMFx1MDQxQ1x1MDQyRlx1MDQyMlx1MDQxQVx1MDQxOCBcdTA0MjBcdTA0MUVcdTA0MUJcdTA0MTVcdTA0MTlcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi10aXRsZS1ydWxlc1wiIGNsYXNzPVwiYnRuLXN0ZWVsXCIgc3R5bGU9XCJwYWRkaW5nOjExcHggMThweDtmb250LXNpemU6MTRweFwiPlxuICAgICAgICAgICAgICBcdTI3NTMgXHUwNDFGXHUwNDIwXHUwNDEwXHUwNDEyXHUwNDE4XHUwNDFCXHUwNDEwIFx1MDQxOFx1MDQxM1x1MDQyMFx1MDQyQlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhhemFyZC1iYXJcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3Zlck1vZGFsKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgcmVzID0gc3QucmVzdWx0ITtcbiAgICBjb25zdCBlbmdXaW4gPSByZXMud2lubmVyID09PSAnZW5naW5lZXJzJztcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNhcmQgc3RlZWwtcGxhdGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGF6YXJkLWJhciAke2VuZ1dpbiA/ICcnIDogJ3N3YXJtLWhhemFyZCd9XCI+PC9kaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwidGl0bGUtaDFcIiBzdHlsZT1cImZvbnQtc2l6ZToyNnB4O2NvbG9yOiR7ZW5nV2luID8gJyM0YWRlODAnIDogJyNmODcxNzEnfVwiPiR7cmVzLnRpdGxlfTwvaDI+XG4gICAgICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1zdWJcIiBzdHlsZT1cImZvbnQtc2l6ZToxMy41cHg7Y29sb3I6I2YxZjVmOVwiPiR7cmVzLnJlYXNvbn08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvdW5kLWJhZGdlXCIgc3R5bGU9XCJhbGlnbi1zZWxmOmNlbnRlclwiPlx1MDQyNFx1MDQzOFx1MDQzRFx1MDQzMFx1MDQzQiBcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDQzXHUwNDNEXHUwNDM0XHUwNDM1OiAke3N0LnJvdW5kfSAvICR7TUFYX1JPVU5EU30gXHUyMDIyIFx1MDQxN1x1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzQVx1MDQzMDogJHtzdC5yb2NrZXRGdWVsfS8ke1JPQ0tFVF9GVUVMX1RBUkdFVH08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtc3VtbWFyeVwiIHN0eWxlPVwiZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyO2dhcDoxMHB4XCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8YiBzdHlsZT1cImNvbG9yOiNmYmJmMjRcIj5cdTA0MThcdTA0M0RcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzVcdTA0NDBcdTA0NEIgKFx1MDQxMVx1MDQzMFx1MDQzN1x1MDQzMCk8L2I+PGJyLz5cbiAgICAgICAgICAgICAgXHUwNDFGXHUwNDNFXHUwNDM3XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDRGOiBcdTA0M0FcdTA0M0IuICR7c3QuYmFzZVBvc30vMjA8YnIvPlxuICAgICAgICAgICAgICBcdTA0MUNcdTA0M0VcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEM6ICR7c3QucG93ZXJ9LzY8YnIvPlxuICAgICAgICAgICAgICBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0Mzg6IDxiPiR7c3QucGFydHN9PC9iPiBcdTIwMjIgXHUwNDIyXHUwNDQzXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4OiAke3N0LnR1cnJldHN9LyR7TUFYX1RVUlJFVFN9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxiIHN0eWxlPVwiY29sb3I6I2Q4YjRmZVwiPlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MjBcdTA0M0VcdTA0NEY8L2I+PGJyLz5cbiAgICAgICAgICAgICAgXHUwNDExXHUwNDM4XHUwNDNFXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDQxXHUwNDMwOiAke3N0LmJpb21hc3N9LyR7TUFYX0JJT01BU1N9PGJyLz5cbiAgICAgICAgICAgICAgXHUwNDE2XHUwNDQzXHUwNDNBXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0MzU6ICR7c3Quc3dhcm1zLmxlbmd0aH08YnIvPlxuICAgICAgICAgICAgICBcdTA0MUNcdTA0MzhcdTA0M0QgXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNTogJHtzdC5taW5lcy5sZW5ndGh9LyR7TUFYX01JTkVTfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6MTJweDtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXBsYXktYWdhaW5cIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tYnJhc3NcIiBzdHlsZT1cInBhZGRpbmc6MTFweCAyNHB4O2ZvbnQtc2l6ZToxNHB4XCI+XG4gICAgICAgICAgICAgIFx1MjFCQiBcdTA0MjFcdTA0MkJcdTA0MTNcdTA0MjBcdTA0MTBcdTA0MjJcdTA0MkMgXHUwNDE1XHUwNDI5XHUwNDAxIFx1MDQyMFx1MDQxMFx1MDQxN1xuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUnVsZXNNb2RhbCgpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIiBpZD1cInJ1bGVzLWJhY2tkcm9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1jYXJkIHN0ZWVsLXBsYXRlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNtZC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY21kLXRpdGxlXCIgc3R5bGU9XCJmb250LXNpemU6MTUuNXB4XCI+XHVEODNEXHVEQ0Q2IFx1MDQxRlx1MDQyMFx1MDQxMFx1MDQxMlx1MDQxOFx1MDQxQlx1MDQxMDogXHUwMEFCXHUwNDFGXHUwNDIwXHUwNDFFXHUwNDIyXHUwNDFFXHUwNDFBXHUwNDFFXHUwNDFCOiBcdTA0MjBcdTA0MjNcdTA0MTFcdTA0MTVcdTA0MTZcdTAwQkIgXHUyMDIyIDIgXHUwNDFGXHUwNDIwXHUwNDFFXHUwNDIyXHUwNDE4XHUwNDEyIDE8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLXJ1bGVzXCIgY2xhc3M9XCJidG4tc3RlZWwgYnRuLXNtIGJ0bi1icmFzc1wiPlx1MDQxN1x1MDQzMFx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQ0QyBcdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc2Nyb2xsXCI+JHtSVUxFU19IVE1MfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvbGVDYXJkc01vZGFsKHN0OiBCb2FyZEdhbWVTdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3Qgcm9sZXM6IFJvbGVJZFtdID0gWydsb2dpc3QnLCAnZGVmZW5kZXInLCAnb3ZlcnNlZXInXTtcbiAgICBjb25zdCBjYXJkID0gUk9MRV9ISU5UX0NBUkRTW3RoaXMuc2VsZWN0ZWRIaW50Um9sZV07XG4gICAgY29uc3QgdGFic0h0bWwgPSByb2xlc1xuICAgICAgLm1hcCgocikgPT4ge1xuICAgICAgICBjb25zdCBjID0gUk9MRV9ISU5UX0NBUkRTW3JdO1xuICAgICAgICBjb25zdCBpc1NlbCA9IHIgPT09IHRoaXMuc2VsZWN0ZWRIaW50Um9sZTtcbiAgICAgICAgY29uc3QgaXNMaXZlID0gc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgc3QuYWN0aXZlUm9sZSA9PT0gcjtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicm9sZS10YWItYnRuIHRhYi0ke3J9ICR7aXNTZWwgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtaGludC1yb2xlPVwiJHtyfVwiPlxuICAgICAgICAgICAgJHtpc0xpdmUgPyAnPHNwYW4gY2xhc3M9XCJyb2xlLWxpdmUtZG90XCI+PC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgIDxzcGFuPiR7Yy5pY29ufSAke2Muc2hvcnRMYWJlbH08L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgc2VjdGlvbnNIdG1sID0gY2FyZC5zZWN0aW9uc1xuICAgICAgLm1hcChcbiAgICAgICAgKHNlYykgPT4gYFxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLWhpbnQtc2VjLXRpdGxlXCI+JHtzZWMuaGVhZGluZ308L2Rpdj5cbiAgICAgICAgICA8dWwgY2xhc3M9XCJyb2xlLWhpbnQtbGlzdFwiPlxuICAgICAgICAgICAgJHtzZWMuaXRlbXMubWFwKChpdGVtKSA9PiBgPGxpPiR7aXRlbX08L2xpPmApLmpvaW4oJycpfVxuICAgICAgICAgIDwvdWw+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgYWN0aXZlQmFkZ2UgPVxuICAgICAgc3Quc2NyZWVuID09PSAncGxheWluZycgJiYgc3QuYWN0aXZlUm9sZSA9PT0gY2FyZC5pZFxuICAgICAgICA/IGA8c3BhbiBjbGFzcz1cInR1cm4tdGFnICR7Y2FyZC5pZCA9PT0gJ2RlZmVuZGVyJyA/ICdwMicgOiBjYXJkLmlkID09PSAnb3ZlcnNlZXInID8gJ3N3YXJtLXRhZycgOiAnJ31cIj5cdTA0MjFcdTA0MTVcdTA0MTlcdTA0MjdcdTA0MTBcdTA0MjEgXHUwNDI1XHUwNDFFXHUwNDE0XHUwNDE4XHUwNDIyPC9zcGFuPmBcbiAgICAgICAgOiAnJztcblxuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIiBpZD1cInJvbGUtY2FyZHMtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmQgc3RlZWwtcGxhdGVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY21kLWhlYWRlclwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbWQtdGl0bGVcIiBzdHlsZT1cImZvbnQtc2l6ZToxNS41cHhcIj5cdUQ4M0RcdURDQ0IgXHUwNDFGXHUwNDEwXHUwNDFDXHUwNDJGXHUwNDIyXHUwNDFBXHUwNDEwIFx1MDQyM1x1MDQyN1x1MDQxMFx1MDQyMVx1MDQyMlx1MDQxRFx1MDQxOFx1MDQxQVx1MDQxMCBcdTIwMTQgXHUwMEFCXHUwNDFGXHUwNDIwXHUwNDFFXHUwNDIyXHUwNDFFXHUwNDFBXHUwNDFFXHUwNDFCOiBcdTA0MjBcdTA0MjNcdTA0MTFcdTA0MTVcdTA0MTZcdTAwQkI8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsb3NlLXJvbGUtY2FyZHNcIiBjbGFzcz1cImJ0bi1zdGVlbCBidG4tc20gYnRuLWJyYXNzXCI+XHUwNDE3XHUwNDMwXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDRDIFx1MjcxNTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLW1vZGFsLXRhYnNcIj4ke3RhYnNIdG1sfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zY3JvbGxcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLW1vZGFsLXNoZWV0IGFjY2VudC0ke2NhcmQuYWNjZW50fVwiPlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9sZS1tb2RhbC1oZWFkZXJcIj5cbiAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvbGUtbW9kYWwtdGl0bGVcIj4ke2NhcmQuaWNvbn0gJHtjYXJkLnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJvbGUtbW9kYWwtc3ViXCI+JHtjYXJkLnN1YnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICR7YWN0aXZlQmFkZ2V9XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9sZS1oaW50LWdvYWxcIj48Yj5cdTA0MjZcdTA0MzVcdTA0M0JcdTA0NEM6PC9iPiAke2NhcmQuZ29hbH08L2Rpdj5cbiAgICAgICAgICAgICAgJHtzZWN0aW9uc0h0bWx9XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb2xlLWhpbnQtdGlwXCI+XHVEODNEXHVEQ0ExIDxiPlx1MDQyMVx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0Mjo8L2I+ICR7Y2FyZC50aXB9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IG9uID0gKGlkOiBzdHJpbmcsIGZuOiAoKSA9PiB2b2lkKSA9PiB7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40NSk7XG4gICAgICAgIGZuKCk7XG4gICAgICB9KTtcbiAgICB9O1xuXG4gICAgb24oJ2J0bi1zdGFydC1nYW1lJywgKCkgPT4gdGhpcy5lbmdpbmUuc3RhcnROZXdHYW1lKCkpO1xuICAgIG9uKCdidG4tcGxheS1hZ2FpbicsICgpID0+IHRoaXMuZW5naW5lLnN0YXJ0TmV3R2FtZSgpKTtcbiAgICBvbignYnRuLXJlc3RhcnQtdG9wJywgKCkgPT4gdGhpcy5lbmdpbmUuc3RhcnROZXdHYW1lKCkpO1xuICAgIG9uKCdidG4tdGl0bGUtcnVsZXMnLCAoKSA9PiB0aGlzLnRvZ2dsZVJ1bGVzKCkpO1xuICAgIG9uKCdidG4tdGl0bGUtcm9sZXMnLCAoKSA9PiB0aGlzLnRvZ2dsZVJvbGVDYXJkcygnbG9naXN0JykpO1xuICAgIG9uKCdidG4tcnVsZXMnLCAoKSA9PiB0aGlzLnRvZ2dsZVJ1bGVzKCkpO1xuICAgIG9uKCdidG4tY2xvc2UtcnVsZXMnLCAoKSA9PiB0aGlzLnRvZ2dsZVJ1bGVzKCkpO1xuICAgIG9uKCdidG4tcm9sZS1jYXJkcycsICgpID0+IHRoaXMudG9nZ2xlUm9sZUNhcmRzKCkpO1xuICAgIG9uKCdidG4tY2xvc2Utcm9sZS1jYXJkcycsICgpID0+IHRoaXMudG9nZ2xlUm9sZUNhcmRzKCkpO1xuICAgIG9uKCdidG4taGludC1leHBhbmQnLCAoKSA9PiB0aGlzLnRvZ2dsZVJvbGVDYXJkcyh0aGlzLnNlbGVjdGVkSGludFJvbGUpKTtcbiAgICBvbignYnRuLWhpbnQtY29sbGFwc2UnLCAoKSA9PiB7XG4gICAgICB0aGlzLmhpbnRDb2xsYXBzZWQgPSAhdGhpcy5oaW50Q29sbGFwc2VkO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1oaW50LXJvbGVdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCByID0gZWwuZGF0YXNldC5oaW50Um9sZSBhcyBSb2xlSWQgfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmICghcikgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC4zNSk7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRIaW50Um9sZSA9IHI7XG4gICAgICAgIHRoaXMuaGludENvbGxhcHNlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVsZXMtYmFja2Ryb3AnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKChlLnRhcmdldCBhcyBIVE1MRWxlbWVudCkuaWQgPT09ICdydWxlcy1iYWNrZHJvcCcpIHtcbiAgICAgICAgdGhpcy50b2dnbGVSdWxlcygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JvbGUtY2FyZHMtYmFja2Ryb3AnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKChlLnRhcmdldCBhcyBIVE1MRWxlbWVudCkuaWQgPT09ICdyb2xlLWNhcmRzLWJhY2tkcm9wJykge1xuICAgICAgICB0aGlzLnRvZ2dsZVJvbGVDYXJkcygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgb24oJ2J0bi1tdXRlJywgKCkgPT4ge1xuICAgICAgY29uc3QgbSA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5vbk11dGVDaGFuZ2VkKG0pO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIG9uKCdidG4tb3ZlcnZpZXcnLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnRvZ2dsZU92ZXJ2aWV3KCk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuXG4gICAgLy8gTG9naXN0IGNvbnRyb2xzXG4gICAgb24oJ2J0bi1yb2xsLWRpY2UnLCAoKSA9PiB0aGlzLnRyaWdnZXJEaWNlUm9sbCgpKTtcbiAgICBvbignYnRuLWxvZy1tb3ZlMScsICgpID0+IHRoaXMuZW5naW5lLmRvTG9naXN0TW92ZTEoKSk7XG4gICAgb24oJ2J0bi1sb2ctbW92ZTInLCAoKSA9PiB0aGlzLmVuZ2luZS5kb0xvZ2lzdE1vdmUyKCkpO1xuICAgIG9uKCdidG4tbG9nLXBvd2VyJywgKCkgPT4gdGhpcy5lbmdpbmUuZG9Mb2dpc3RVcGdyYWRlUG93ZXIoKSk7XG4gICAgb24oJ2J0bi1sb2ctc3RheScsICgpID0+IHRoaXMuZW5naW5lLmRvTG9naXN0RGlzbWFudGxlU3RheSgpKTtcbiAgICBvbignYnRuLWxvZy1iYWNrJywgKCkgPT4gdGhpcy5lbmdpbmUuZG9Mb2dpc3REaXNtYW50bGVCYWNrKCkpO1xuICAgIG9uKCdidG4tbG9nLXJvY2tldCcsICgpID0+IHRoaXMuZW5naW5lLmRvTG9naXN0RnVlbFJvY2tldCgpKTtcbiAgICBvbignYnRuLWxvZy1jaGFzbScsICgpID0+IHtcbiAgICAgIGNvbnN0IGNoZWNrID0gY2FuTG9naXN0SW52ZXN0Q2hhc20odGhpcy5lbmdpbmUuc3RhdGUpO1xuICAgICAgaWYgKCFjaGVjay5hbGxvd2VkKSByZXR1cm47XG4gICAgICBpZiAoY2hlY2subWF4SW52ZXN0ID09PSAxKSB7XG4gICAgICAgIHRoaXMuZW5naW5lLmRvTG9naXN0SW52ZXN0Q2hhc20oMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmNoYXNtQnVpbGRPcGVuID0gIXRoaXMuY2hhc21CdWlsZE9wZW47XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtY2hhc20tcGFydHNdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBhbXQgPSBOdW1iZXIoZWwuZGF0YXNldC5jaGFzbVBhcnRzIHx8ICcxJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40NSk7XG4gICAgICAgIHRoaXMuZW5naW5lLmRvTG9naXN0SW52ZXN0Q2hhc20oYW10KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gRGVmZW5kZXIgY29udHJvbHNcbiAgICBvbignYnRuLWRlZi10dXJyZXQnLCAoKSA9PiB0aGlzLmVuZ2luZS5kb0RlZmVuZGVyQnV5VHVycmV0KCkpO1xuICAgIG9uKCdidG4tZGVmLW1pbmUnLCAoKSA9PiB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuZW5naW5lLnN0YXRlO1xuICAgICAgaWYgKCFjYW5EZWZlbmRlckJ1eU1pbmUoc3QpKSByZXR1cm47XG4gICAgICBpZiAoc3QubWluZXMubGVuZ3RoID49IE1BWF9NSU5FUykge1xuICAgICAgICB0aGlzLmRlZmVuZGVyTW9kZSA9XG4gICAgICAgICAgdGhpcy5kZWZlbmRlck1vZGUudHlwZSA9PT0gJ2J1eV9taW5lX3BpY2tfb2xkJyA/IHsgdHlwZTogJ25vbmUnIH0gOiB7IHR5cGU6ICdidXlfbWluZV9waWNrX29sZCcgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZGVmZW5kZXJNb2RlID1cbiAgICAgICAgICB0aGlzLmRlZmVuZGVyTW9kZS50eXBlID09PSAnYnV5X21pbmVfcGxhY2UnID8geyB0eXBlOiAnbm9uZScgfSA6IHsgdHlwZTogJ2J1eV9taW5lX3BsYWNlJyB9O1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jU2NlbmVQaWNrTW9kZSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIG9uKCdidG4tZGVmLXNob290JywgKCkgPT4ge1xuICAgICAgaWYgKCFjYW5EZWZlbmRlclNob290KHRoaXMuZW5naW5lLnN0YXRlKSkgcmV0dXJuO1xuICAgICAgY29uc3QgYnVncyA9IGdldFNob290YWJsZUJ1Z3ModGhpcy5lbmdpbmUuc3RhdGUpO1xuICAgICAgaWYgKGJ1Z3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIHRoaXMuZW5naW5lLmRvRGVmZW5kZXJTaG9vdChidWdzWzBdLmlkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5kZWZlbmRlck1vZGUgPSB0aGlzLmRlZmVuZGVyTW9kZS50eXBlID09PSAnc2hvb3RfcGljaycgPyB7IHR5cGU6ICdub25lJyB9IDogeyB0eXBlOiAnc2hvb3RfcGljaycgfTtcbiAgICAgIHRoaXMuc3luY1NjZW5lUGlja01vZGUoKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICBvbignYnRuLWRlZi1zYXBwZXInLCAoKSA9PiB7XG4gICAgICBjb25zdCBjaGVjayA9IGNhbkRlZmVuZGVyU2FwcGVyKHRoaXMuZW5naW5lLnN0YXRlKTtcbiAgICAgIGlmICghY2hlY2suYWxsb3dlZCkgcmV0dXJuO1xuICAgICAgaWYgKGNoZWNrLm1vZGUgPT09ICdmcmVlX25ldycpIHtcbiAgICAgICAgdGhpcy5kZWZlbmRlck1vZGUgPVxuICAgICAgICAgIHRoaXMuZGVmZW5kZXJNb2RlLnR5cGUgPT09ICdzYXBwZXJfcGxhY2UnID8geyB0eXBlOiAnbm9uZScgfSA6IHsgdHlwZTogJ3NhcHBlcl9wbGFjZScgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHBvb2wgPVxuICAgICAgICAgIGNoZWNrLm1vZGUgPT09ICdyZWxvY2F0ZV96b25lJyA/IGdldE1pbmVzSW5CYXNlWm9uZSh0aGlzLmVuZ2luZS5zdGF0ZSkgOiB0aGlzLmVuZ2luZS5zdGF0ZS5taW5lcztcbiAgICAgICAgaWYgKHBvb2wubGVuZ3RoID09PSAxKSB7XG4gICAgICAgICAgdGhpcy5kZWZlbmRlck1vZGUgPSB7IHR5cGU6ICdzYXBwZXJfcGxhY2UnLCByZWxvY2F0ZU1pbmVJZDogcG9vbFswXS5pZCB9O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuZGVmZW5kZXJNb2RlID1cbiAgICAgICAgICAgIHRoaXMuZGVmZW5kZXJNb2RlLnR5cGUgPT09ICdzYXBwZXJfcGlja19vbGQnID8geyB0eXBlOiAnbm9uZScgfSA6IHsgdHlwZTogJ3NhcHBlcl9waWNrX29sZCcgfTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5zeW5jU2NlbmVQaWNrTW9kZSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIG9uKCdidG4tZW5kLWRlZmVuZGVyJywgKCkgPT4gdGhpcy5lbmdpbmUuZmluaXNoRGVmZW5kZXJUdXJuKCkpO1xuXG4gICAgb24oJ2J0bi1jYW5jZWwtc3ViJywgKCkgPT4ge1xuICAgICAgdGhpcy5jaGFzbUJ1aWxkT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5kZWZlbmRlck1vZGUgPSB7IHR5cGU6ICdub25lJyB9O1xuICAgICAgdGhpcy5zeW5jU2NlbmVQaWNrTW9kZSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1waWNrLW9sZC1taW5lXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgW2tpbmQsIGlkU3RyXSA9IChlbC5kYXRhc2V0LnBpY2tPbGRNaW5lIHx8ICcnKS5zcGxpdCgnOicpO1xuICAgICAgICBjb25zdCBpZCA9IE51bWJlcihpZFN0cik7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40NSk7XG4gICAgICAgIHRoaXMuZGVmZW5kZXJNb2RlID1cbiAgICAgICAgICBraW5kID09PSAnYnV5J1xuICAgICAgICAgICAgPyB7IHR5cGU6ICdidXlfbWluZV9wbGFjZScsIHJlbG9jYXRlTWluZUlkOiBpZCB9XG4gICAgICAgICAgICA6IHsgdHlwZTogJ3NhcHBlcl9wbGFjZScsIHJlbG9jYXRlTWluZUlkOiBpZCB9O1xuICAgICAgICB0aGlzLnN5bmNTY2VuZVBpY2tNb2RlKCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1wbGFjZS1taW5lXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgW2xhbmVTdHIsIHBvc1N0cl0gPSAoZWwuZGF0YXNldC5wbGFjZU1pbmUgfHwgJycpLnNwbGl0KCc6Jyk7XG4gICAgICAgIGNvbnN0IGxhbmUgPSBOdW1iZXIobGFuZVN0cikgYXMgTGFuZUlkO1xuICAgICAgICBjb25zdCBwb3MgPSBOdW1iZXIocG9zU3RyKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdzZnhfY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgaWYgKHRoaXMuZGVmZW5kZXJNb2RlLnR5cGUgPT09ICdidXlfbWluZV9wbGFjZScpIHtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5kb0RlZmVuZGVyQnV5TWluZShsYW5lLCBwb3MsIHRoaXMuZGVmZW5kZXJNb2RlLnJlbG9jYXRlTWluZUlkKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmRlZmVuZGVyTW9kZS50eXBlID09PSAnc2FwcGVyX3BsYWNlJykge1xuICAgICAgICAgIHRoaXMuZW5naW5lLmRvRGVmZW5kZXJTYXBwZXIobGFuZSwgcG9zLCB0aGlzLmRlZmVuZGVyTW9kZS5yZWxvY2F0ZU1pbmVJZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXNob290LWlkXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBOdW1iZXIoZWwuZGF0YXNldC5zaG9vdElkIHx8ICcwJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40NSk7XG4gICAgICAgIHRoaXMuZW5naW5lLmRvRGVmZW5kZXJTaG9vdChpZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIE92ZXJzZWVyIGNvbnRyb2xzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXNwYXduXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgW2tpbmQsIGxhbmVTdHJdID0gKGVsLmRhdGFzZXQuc3Bhd24gfHwgJycpLnNwbGl0KCc6Jyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40NSk7XG4gICAgICAgIHRoaXMuZW5naW5lLmRvT3ZlcnNlZXJTcGF3bihraW5kIGFzIFN3YXJtS2luZCwgTnVtYmVyKGxhbmVTdHIpIGFzIExhbmVJZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIG9uKCdidG4tb3Zlci10by1tb3ZlJywgKCkgPT4gdGhpcy5lbmdpbmUuZmluaXNoT3ZlcnNlZXJTcGF3bigpKTtcbiAgICBvbignYnRuLW92ZXItbW92ZS1hbGwnLCAoKSA9PiB0aGlzLmVuZ2luZS5kb092ZXJzZWVyTW92ZUFsbCgpKTtcbiAgICBvbignYnRuLW92ZXItcnVzaCcsICgpID0+IHRoaXMuZW5naW5lLmRvT3ZlcnNlZXJSdXNoKCkpO1xuICAgIG9uKCdidG4tb3Zlci1hdHRhY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5zdGFydE92ZXJzZWVyQXR0YWNrKCkpO1xuICAgIG9uKCdidG4tc3BlZWR1cCcsICgpID0+IHRoaXMuZW5naW5lLnNwZWVkVXBQZW5kaW5nKCkpO1xuXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLW1vdmUtYnVnXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBOdW1iZXIoZWwuZGF0YXNldC5tb3ZlQnVnIHx8ICcwJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC40KTtcbiAgICAgICAgdGhpcy5lbmdpbmUuZG9PdmVyc2Vlck1vdmVCdWcoaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBIb3ZlciBwcmV2aWV3c1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1wcmV2aWV3XScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBjb25zdCBhY3QgPSAoZWwuZGF0YXNldC5wcmV2aWV3IHx8ICdub25lJykgYXMgUHJldmlld0FjdGlvbjtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZW50ZXInLCAoKSA9PiB0aGlzLnNjZW5lLnNldFByZXZpZXdBY3Rpb24oYWN0KSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdmb2N1cycsICgpID0+IHRoaXMuc2NlbmUuc2V0UHJldmlld0FjdGlvbihhY3QpKTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlbGVhdmUnLCAoKSA9PiB0aGlzLnNjZW5lLnNldFByZXZpZXdBY3Rpb24oJ25vbmUnKSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdibHVyJywgKCkgPT4gdGhpcy5zY2VuZS5zZXRQcmV2aWV3QWN0aW9uKCdub25lJykpO1xuICAgIH0pO1xuXG4gICAgLy8gUmFkYXIgY2xpY2tzXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXJhZGFyLWNlbGxdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBjZWxsID0gTnVtYmVyKGVsLmRhdGFzZXQucmFkYXJDZWxsIHx8ICcwJyk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheSgnc2Z4X2NsaWNrJywgMC4zNSk7XG4gICAgICAgIHRoaXMuc2NlbmUuZm9jdXNDZWxsKGNlbGwpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cbn1cbiIsICJjb25zdCBtZW1vcnlGYWxsYmFjayA9IG5ldyBNYXA8c3RyaW5nLCB1bmtub3duPigpO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNhdmVkUHJlZnMge1xuICBtdXRlZDogYm9vbGVhbjtcbiAgbGF1bmNoZXM6IG51bWJlcjtcbiAgZXhwbG9zaW9uczogbnVtYmVyO1xufVxuXG5jb25zdCBERUZBVUxUX1BSRUZTOiBTYXZlZFByZWZzID0ge1xuICBtdXRlZDogZmFsc2UsXG4gIGxhdW5jaGVzOiAwLFxuICBleHBsb3Npb25zOiAwLFxufTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRQcmVmcygpOiBQcm9taXNlPFNhdmVkUHJlZnM+IHtcbiAgdHJ5IHtcbiAgICBpZiAod2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2UpIHtcbiAgICAgIGNvbnN0IHZhbCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHdpbmRvdy5waWxsb3dmb3J0LnN0b3JhZ2UuZ2V0PFNhdmVkUHJlZnM+KCdzbW9nX3N0ZWVsX3ByZWZzJywgREVGQVVMVF9QUkVGUyksXG4gICAgICAgIG5ldyBQcm9taXNlPG51bGw+KChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KCgpID0+IHJlc29sdmUobnVsbCksIDUwMCkpLFxuICAgICAgXSk7XG4gICAgICBpZiAodmFsICYmIHR5cGVvZiB2YWwgPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiB7IC4uLkRFRkFVTFRfUFJFRlMsIC4uLnZhbCB9O1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3Ntb2dfc3RlZWxfcHJlZnMnKTtcbiAgICAgICAgaWYgKHJhdykge1xuICAgICAgICAgIHJldHVybiB7IC4uLkRFRkFVTFRfUFJFRlMsIC4uLkpTT04ucGFyc2UocmF3KSB9O1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29uc3QgbWVtID0gbWVtb3J5RmFsbGJhY2suZ2V0KCdzbW9nX3N0ZWVsX3ByZWZzJykgYXMgU2F2ZWRQcmVmcyB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKG1lbSkgcmV0dXJuIHsgLi4uREVGQVVMVF9QUkVGUywgLi4ubWVtIH07XG4gICAgICB9XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBTYWZlIGZhbGxiYWNrXG4gIH1cbiAgcmV0dXJuIHsgLi4uREVGQVVMVF9QUkVGUyB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVByZWZzKHByZWZzOiBTYXZlZFByZWZzKTogUHJvbWlzZTx2b2lkPiB7XG4gIG1lbW9yeUZhbGxiYWNrLnNldCgnc21vZ19zdGVlbF9wcmVmcycsIHByZWZzKTtcbiAgdHJ5IHtcbiAgICBpZiAod2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2UpIHtcbiAgICAgIGF3YWl0IHdpbmRvdy5waWxsb3dmb3J0LnN0b3JhZ2Uuc2V0KCdzbW9nX3N0ZWVsX3ByZWZzJywgcHJlZnMpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0cnkge1xuICAgICAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oJ3Ntb2dfc3RlZWxfcHJlZnMnLCBKU09OLnN0cmluZ2lmeShwcmVmcykpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgZmFsbGJhY2sgYWxyZWFkeSBpbiBtZW1vcnlGYWxsYmFja1xuICAgICAgfVxuICAgIH1cbiAgfSBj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TSxHQUFHO0FBQUEsWUFDVCxLQUFLLEdBQUc7QUFBQSxZQUNSLE9BQU8sR0FBRztBQUFBLFlBQ1YsT0FBTyxHQUFHO0FBQUEsWUFDVixTQUFTLEdBQUc7QUFBQSxVQUNkO0FBQUEsVUFDQSxPQUFPLEdBQUc7QUFBQSxVQUNWLFlBQVksR0FBRztBQUFBLFVBQ2YsVUFBVSxHQUFHO0FBQUEsVUFDYixTQUFTLEdBQUc7QUFBQSxVQUNaLE9BQU8sR0FBRztBQUFBLFVBQ1YsT0FBTyxHQUFHO0FBQUEsVUFDVixTQUFTLEdBQUc7QUFBQSxVQUNaLFlBQVksR0FBRztBQUFBLFVBQ2YsU0FBUyxHQUFHO0FBQUEsVUFDWixRQUFRLEdBQUcsT0FBTyxJQUFJLENBQUMsT0FBTyxFQUFFLEdBQUcsRUFBRSxFQUFFO0FBQUEsVUFDdkMsT0FBTyxHQUFHLE1BQU0sSUFBSSxDQUFDLE9BQU8sRUFBRSxHQUFHLEVBQUUsRUFBRTtBQUFBLFVBQ3JDLFFBQVEsR0FBRyxPQUFPLElBQUksQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLEVBQUU7QUFBQSxVQUN2QyxRQUFRLEdBQUcsU0FBUyxFQUFFLEdBQUcsR0FBRyxPQUFPLElBQUk7QUFBQSxRQUN6QztBQUFBLFFBQ0EsSUFBSSxTQUF1QjtBQUN6QixnQkFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLElBQUksQ0FBQztBQUNuRCxnQkFBTSxLQUFLLFVBQVU7QUFDckIsbUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG1CQUFPLFNBQVMsRUFBRTtBQUNsQixnQkFBSSxXQUFXLE1BQU0sU0FBUyxHQUFHO0FBQy9CLHlCQUFXLFVBQVUsRUFBRTtBQUFBLFlBQ3pCO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLFFBQWM7QUFDWixtQkFBUztBQUNULHFCQUFXLEtBQUssTUFBTTtBQUFBLFFBQ3hCO0FBQUEsUUFDQSxTQUFlO0FBQ2IsY0FBSSxDQUFDLE9BQVE7QUFDYixtQkFBUztBQUNULHFCQUFXLEtBQUssS0FBSztBQUFBLFFBQ3ZCO0FBQUEsUUFDQSxTQUFTLFlBQTJCO0FBQ2xDLGVBQUssZ0JBQWdCLFVBQVU7QUFBQSxRQUNqQztBQUFBLFFBQ0EsWUFBa0I7QUFDaEIsaUJBQU8sYUFBYTtBQUFBLFFBQ3RCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSx5QkFBcUI7QUFBQSxFQUN2QjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJ0b3AiLCAiYm90IiwgIlBoYXNlciJdCn0K
