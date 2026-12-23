#!/usr/bin/env python3
"""
Монте-Карло симулятор баланса для настольной игры «Сектор 20» (Редакция 8.7).
Точно воспроизводит механику из Сектор-20_цифровая/src/engine.ts и src/rules.ts:
  - D6 доход, 3 Обрыва (7/12/17), Мощность 0..6, Заправка 0..4
  - Турели (макс. 3), Мины (макс. 4, 1 урон ВСЕМ жукам на клетке), Сапёр, Выстрел (0..4 кл. под Базой)
  - Лимит фишек Роя (8 Кусак, 3 Плеваки, 3 Бегемота), Плевака (4 Био, не стреляет в ход выпуска), Рывок Роя (3 Био)

Запуск:
    python3 Скрипты/sim_balance.py
"""

import random
from dataclasses import dataclass


@dataclass
class BalanceConfig:
    name: str
    spitter_cost: int = 4
    spitter_shoots_on_spawn: bool = False
    shoot_range: int = 4          # 4 = вся линейка (База + Зона Базы + Точка выпуска)
    biter_cost: int = 2
    brute_cost: int = 5
    max_rounds: int = 29
    cap_biters: int = 8
    cap_spitters: int = 3
    cap_brutes: int = 3
    chasm_costs: tuple = (3, 4, 4)


def bio_income(base_pos: int) -> int:
    if base_pos >= 20:
        return 6
    if base_pos >= 13:
        return 4
    if base_pos >= 5:
        return 3
    return 2


def simulate_game(cfg: BalanceConfig, eng_lvl: str, sw_lvl: str, rng: random.Random):
    base_pos, power, parts, turrets, fuel, bio = 2, 2, 2, 0, 0, 2
    chasms = {7: cfg.chasm_costs[0], 12: cfg.chasm_costs[1], 17: cfg.chasm_costs[2]}
    mines = set()  # (lane, pos)
    bugs = []      # [kind, lane, pos, hp, just_spawned]

    def in_bz(c: int) -> bool:
        return max(0, base_pos - 3) <= c <= base_pos - 1 and c >= 0

    def in_shoot(c: int) -> bool:
        return max(0, base_pos - cfg.shoot_range) <= c <= base_pos and c >= 0

    def spawn_cell() -> int:
        return max(0, base_pos - 4)

    def detonate(ln: int, c: int):
        if (ln, c) not in mines:
            return
        mines.remove((ln, c))
        for b in list(bugs):
            if b[1] == ln and b[2] == c:
                b[3] -= 1
                if b[3] <= 0:
                    bugs.remove(b)

    def damage_base(dmg: int) -> bool:
        nonlocal turrets, power, base_pos
        for _ in range(dmg):
            if turrets > 0:
                turrets -= 1
            elif power > 0:
                power -= 1
            else:
                base_pos -= 1
                if base_pos < 0:
                    return True
        return False

    for rnd in range(1, cfg.max_rounds + 1):
        # ==================== 1. ЛОГИСТ ====================
        parts += (3 if base_pos == 20 else 1) + (1 if rng.randint(1, 6) <= power else 0)
        ahead = base_pos + 1 if (base_pos + 1) in chasms else None

        if base_pos == 20:
            if power < 4 and parts >= 1:
                power += 1; parts -= 1
            elif power >= 4 and parts >= 1:
                fuel += 1; parts -= 1
            elif power < 6 and parts >= 1:
                power += 1; parts -= 1
        elif eng_lvl == "casual":
            if power < 2:
                power += 1
            elif ahead:
                inv = min(chasms[ahead], parts)
                if inv >= 1:
                    parts -= inv; chasms[ahead] -= inv
                    if chasms[ahead] <= 0:
                        del chasms[ahead]; base_pos = ahead
                else:
                    parts += 1
            else:
                can_m2 = parts >= 1 and (base_pos + 1) not in chasms and (base_pos + 2) not in chasms and base_pos + 2 <= 20
                if can_m2 and parts >= 3 and rng.random() < 0.5:
                    base_pos += 2; parts -= 1
                elif base_pos + 1 <= 20 and (base_pos + 1) not in chasms:
                    base_pos += 1
                else:
                    parts += 1
        else:
            if power < 3:
                power += 1
            elif ahead:
                res = 1 if (eng_lvl == "pro" and turrets == 0 and len(bugs) > 0 and parts > chasms[ahead]) else 0
                inv = min(chasms[ahead], max(0, parts - res))
                if inv >= 1:
                    parts -= inv; chasms[ahead] -= inv
                    if chasms[ahead] <= 0:
                        del chasms[ahead]; base_pos = ahead
                else:
                    parts += 1
            else:
                can_m2 = parts >= 1 and (base_pos + 1) not in chasms and (base_pos + 2) not in chasms and base_pos + 2 <= 20
                if power < 4 and parts >= 2 and base_pos >= 12 and rnd <= 20:
                    power += 1; parts -= 1
                elif can_m2 and (parts >= 3 if eng_lvl == "average" else (parts >= 2 or rnd >= 16)):
                    base_pos += 2; parts -= 1
                elif base_pos + 1 <= 20 and (base_pos + 1) not in chasms:
                    base_pos += 1
                else:
                    parts += 1

        # ==================== 2. ЗАЩИТНИК ====================
        bz = [c for c in (base_pos - 1, base_pos - 2, base_pos - 3) if c >= 0]
        shootable = [b for b in bugs if in_shoot(b[2])]

        if eng_lvl == "casual":
            max_t = 3 if (base_pos >= 18 or parts >= 5) else 2
            while turrets < max_t and parts >= 1 and not (ahead and parts <= 1):
                turrets += 1; parts -= 1
            if shootable:
                t = max(shootable, key=lambda b: (b[2], 1 if b[0] == "p" else 0)) if rng.random() < 0.7 else rng.choice(shootable)
                t[3] -= 1
                if t[3] <= 0:
                    bugs.remove(t)
            elif not any(in_bz(m[1]) for m in mines) and bz:
                c = rng.choice(bz); ln = rng.randint(0, 1)
                if (ln, c) not in mines and not any(b[1] == ln and b[2] == c for b in bugs):
                    if len(mines) >= 4:
                        mines.pop()
                    mines.add((ln, c))
        else:
            if shootable:
                shootable.sort(key=lambda b: (
                    4 if (b[0] == "p" and not b[4]) else (3 if b[0] == "p" else (2 if b[0] == "b" else 1)),
                    -b[3], b[2],
                ), reverse=True)
                t = shootable[0]; t[3] -= 1
                if t[3] <= 0:
                    bugs.remove(t)
            elif not any(in_bz(m[1]) for m in mines) and bz:
                c = bz[0]
                for ln in (0, 1):
                    if (ln, c) not in mines and not any(b[1] == ln and b[2] == c for b in bugs):
                        if len(mines) >= 4:
                            outside = [m for m in mines if not in_bz(m[1])]
                            mines.remove(outside[0] if outside else next(iter(mines)))
                        mines.add((ln, c)); break

            approaching = (base_pos + 1 in chasms) or (base_pos + 2 in chasms)
            exp_dmg = sum(1 for b in bugs if b[0] == "p" and in_bz(b[2]))
            exp_dmg += sum(2 if b[0] == "b" else 1 for b in bugs if b[0] != "p" and b[2] >= base_pos - 3)
            des_t = min(3, max(2 if base_pos == 20 else 1, exp_dmg + (1 if base_pos == 20 else 0)))
            while turrets < des_t and parts >= 1:
                if eng_lvl == "pro" and approaching and turrets >= 1 and exp_dmg == 0 and parts <= 2:
                    break
                turrets += 1; parts -= 1
            if not approaching and parts >= 3 and len(mines) < 4 and bz:
                c = bz[0]
                for ln in (0, 1):
                    if parts >= 3 and len(mines) < 4 and (ln, c) not in mines and not any(b[1] == ln and b[2] == c for b in bugs):
                        mines.add((ln, c)); parts -= 1

        # ==================== 3. ПОВЕЛИТЕЛЬ РОЯ ====================
        bio = min(9, bio + bio_income(base_pos))
        for b in bugs:
            b[4] = False

        sc = spawn_cell()
        caps = {"r": cfg.cap_biters, "p": cfg.cap_spitters, "b": cfg.cap_brutes}
        costs = {"r": cfg.biter_cost, "p": cfg.spitter_cost, "b": cfg.brute_cost}

        def can_sp(k: str) -> bool:
            return bio >= costs[k] and sum(1 for b in bugs if b[0] == k) < caps[k]

        def do_sp(k: str, ln: int) -> bool:
            nonlocal bio
            if not can_sp(k):
                return False
            bio -= costs[k]
            bugs.append([k, ln, sc, 2 if k == "b" else 1, True])
            if (ln, sc) in mines:
                detonate(ln, sc)
            return True

        def best_ln(k: str) -> int:
            m0 = sum(1 for (l, c) in mines if l == 0 and sc <= c <= base_pos)
            m1 = sum(1 for (l, c) in mines if l == 1 and sc <= c <= base_pos)
            return (0 if m0 >= m1 else 1) if k == "b" else (0 if m0 <= m1 else 1)

        sp = 0
        while sp < 2:
            if sw_lvl == "casual":
                ch = [k for k in ("r", "p", "b") if can_sp(k)]
                if not ch:
                    break
                do_sp(rng.choice(ch), rng.randint(0, 1)); sp += 1
            else:  # smart_combo
                if bio >= cfg.brute_cost + cfg.spitter_cost and can_sp("b") and can_sp("p") and sp == 0:
                    do_sp("b", best_ln("b")); do_sp("p", best_ln("p")); sp += 2; break
                if bio >= cfg.spitter_cost * 2 and sum(1 for b in bugs if b[0] == "p") <= 1 and can_sp("p") and sp == 0:
                    do_sp("p", 0); do_sp("p", 1); sp += 2; break
                if can_sp("p"):
                    do_sp("p", best_ln("p")); sp += 1; continue
                if can_sp("b"):
                    do_sp("b", best_ln("b")); sp += 1; continue
                if can_sp("r"):
                    do_sp("r", best_ln("r")); sp += 1; continue
                break

        # Движение жуков
        if sw_lvl != "casual":
            bugs.sort(key=lambda b: 0 if b[0] == "b" else 1)
        bz_min = max(0, base_pos - 3)
        for b in list(bugs):
            if b not in bugs:
                continue
            for _ in range(2 if b[0] == "p" else 3):
                if b not in bugs:
                    break
                if b[0] == "p" and b[2] >= bz_min:
                    break
                if b[0] != "p" and b[2] >= base_pos:
                    break
                b[2] = min(20, b[2] + 1)
                if (b[1], b[2]) in mines:
                    detonate(b[1], b[2])
                    if b not in bugs:
                        break
                if b[0] == "p" and b[2] >= bz_min:
                    break
                if b[0] != "p" and b[2] >= base_pos:
                    break

        # Рывок Роя (3 Био)
        if bio >= 3 and bugs:
            reach = sum(1 for b in bugs if b[0] != "p" and b[2] == base_pos - 1)
            use_rush = (reach >= 1 and rng.random() < 0.5) if sw_lvl == "casual" else (reach >= 2 or (reach >= 1 and base_pos >= 16))
            if use_rush:
                bio -= 3
                for b in list(bugs):
                    if b not in bugs or b[0] == "p" or b[2] >= base_pos:
                        continue
                    b[2] = min(20, b[2] + 1)
                    if (b[1], b[2]) in mines:
                        detonate(b[1], b[2])

        # Атака (Плеваки -> ближний бой)
        for b in list(bugs):
            if b[0] == "p" and (cfg.spitter_shoots_on_spawn or not b[4]) and (in_bz(b[2]) or b[2] == base_pos):
                if damage_base(1):
                    return ("rollback", rnd)
        for b in list(bugs):
            if b[0] != "p" and b[2] == base_pos:
                bugs.remove(b)
                if damage_base(2 if b[0] == "b" else 1):
                    return ("rollback", rnd)

        if base_pos == 20 and power >= 4 and fuel >= 4:
            return ("eng", rnd)

    return ("timeout", cfg.max_rounds)


def run_report(cfg: BalanceConfig, n=500):
    print(f"\n=== {cfg.name} (n={n} партий на ячейку) ===")
    for eng in ["casual", "average", "pro"]:
        cols = []
        for sw in ["casual", "smart_combo"]:
            rng = random.Random(2026)
            wins, rnds = 0, []
            for _ in range(n):
                outcome, r = simulate_game(cfg, eng, sw, rng)
                if outcome == "eng":
                    wins += 1
                rnds.append(r)
            cols.append(f"{sw}: Eng {wins*100/n:5.1f}% (avg {sum(rnds)/n:4.1f}r)")
        print(f"  Eng {eng:7s} | " + " | ".join(cols))


if __name__ == "__main__":
    run_report(BalanceConfig("Редакция 8.7 — Стандарт (29 раундов)", max_rounds=29), n=500)
    run_report(BalanceConfig("Редакция 8.7 — Хардкор (26 раундов)", max_rounds=26), n=500)
