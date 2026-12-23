#!/usr/bin/env python3
"""
Illustrated A4 PDF Rulebook & Role Reference Cards Generator for «Сектор 20» (Команда «Периферия»).
Strictly follows the 8-part rulebook structure and design principles from Встреча №1:
- Print-friendly light background (works in color & B&W)
- From general to specific, zero synonyms (strictly «Кусака», «Плевака», «Бегемот»)
- Visual component grid, Base Zone diagram, damage-order diagram, Round 1 example, FAQ
"""

import os
from PIL import Image, ImageDraw, ImageFont

DPI = 300
MM = DPI / 25.4
W, H = int(round(210 * MM)), int(round(297 * MM))  # 2480 x 3508

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "Сектор-20_цифровая", "assets")
OUT_DIR = os.path.join(BASE_DIR, "PnP-и-Правила")
PREVIEW_DIR = None
os.makedirs(OUT_DIR, exist_ok=True)

FONT_BOLD = os.path.join(ASSETS_DIR, "fonts/DejaVuSansCondensed-Bold.ttf")
FONT_MONO = os.path.join(ASSETS_DIR, "fonts/DejaVuSansMono-Bold.ttf")
FONT_REG = os.path.join(ASSETS_DIR, "fonts/DejaVuSans.ttf")

# Light print-friendly palette
BG = (249, 250, 252, 255)
INK = (15, 23, 42, 255)
INK_SOFT = (51, 65, 85, 255)
DARK_HDR = (15, 23, 42, 255)
CARD_BG = (241, 245, 249, 255)
CARD_WHITE = (255, 255, 255, 255)
BORDER = (148, 163, 184, 255)
AMBER = (180, 83, 9, 255)
AMBER_LIGHT = (254, 243, 199, 255)
AMBER_BRIGHT = (245, 158, 11, 255)
CYAN = (3, 105, 161, 255)
CYAN_LIGHT = (224, 242, 254, 255)
PURPLE = (107, 33, 168, 255)
PURPLE_LIGHT = (243, 232, 255, 255)
RED = (185, 28, 28, 255)
RED_LIGHT = (254, 226, 226, 255)
GREEN = (21, 128, 61, 255)
GREEN_LIGHT = (220, 252, 231, 255)

MARGIN = 135  # ~11.4 mm


def fnt(path, size):
    return ImageFont.truetype(path, int(size))


def load_rgba(rel_path):
    return Image.open(os.path.join(ASSETS_DIR, rel_path)).convert("RGBA")


def draw_centered(draw, cx, cy, text, font, fill=INK):
    bb = draw.textbbox((0, 0), text, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    draw.text((cx - tw / 2 - bb[0], cy - th / 2 - bb[1]), text, font=font, fill=fill)


def draw_wrapped(draw, x, y, text, font, fill, max_w, line_gap=10):
    words = text.split(" ")
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        bb = draw.textbbox((0, 0), test, font=font)
        if bb[2] - bb[0] <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    cy = y
    for ln in lines:
        draw.text((x, cy), ln, font=font, fill=fill)
        bb = draw.textbbox((0, 0), ln, font=font)
        cy += (bb[3] - bb[1]) + line_gap
    return cy


def draw_section_hdr(draw, y, num, title, accent=DARK_HDR):
    x1, x2 = MARGIN, W - MARGIN
    draw.rounded_rectangle([x1, y, x2, y + 68], radius=10, fill=accent)
    draw.rounded_rectangle([x1 + 10, y + 10, x1 + 66, y + 58], radius=8, fill=AMBER_BRIGHT)
    draw_centered(draw, x1 + 38, y + 34, str(num), fnt(FONT_MONO, 34), DARK_HDR)
    draw.text((x1 + 84, y + 14), title, font=fnt(FONT_BOLD, 38), fill=(255, 255, 255, 255))
    return y + 86


def paste_fit(canvas, img, bx, by, bw, bh):
    sc = min(bw / img.width, bh / img.height)
    nw, nh = max(1, int(img.width * sc)), max(1, int(img.height * sc))
    im = img.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas.alpha_composite(im, (int(bx + (bw - nw) / 2), int(by + (bh - nh) / 2)))


def new_page(page_num, total_pages):
    im = Image.new("RGBA", (W, H), BG)
    d = ImageDraw.Draw(im, "RGBA")
    # Subtle top bar on pages 2+
    if page_num > 1:
        d.rectangle([0, 0, W, 88], fill=DARK_HDR)
        d.text((MARGIN, 24), "СЕКТОР 20  —  ПРАВИЛА НАСТОЛЬНОЙ ИГРЫ (РЕДАКЦИЯ 8.7)", font=fnt(FONT_BOLD, 32), fill=(251, 191, 36, 255))
        d.text((W - MARGIN - 310, 28), "Команда «Периферия»", font=fnt(FONT_REG, 26), fill=(203, 213, 225, 255))
    # Footer
    d.line([(MARGIN, H - 96), (W - MARGIN, H - 96)], fill=BORDER, width=2)
    d.text((MARGIN, H - 76), "Настольная игра «Сектор 20»  •  Команда «Периферия»  •  PnP Редакция 8.7", font=fnt(FONT_REG, 24), fill=INK_SOFT)
    d.text((W - MARGIN - 170, H - 76), f"Стр. {page_num} / {total_pages}", font=fnt(FONT_MONO, 26), fill=INK)
    return im


def build_rulebook():
    pages = []
    TOTAL = 4
    CW = W - 2 * MARGIN  # 2210 px

    # ==================== PAGE 1 ====================
    p1 = new_page(1, TOTAL)
    d = ImageDraw.Draw(p1, "RGBA")

    # Hero Title Banner
    d.rectangle([0, 0, W, 310], fill=DARK_HDR)
    for xx in range(0, W, 64):
        d.rectangle([xx, 294, min(W, xx + 32), 310], fill=AMBER_BRIGHT)
    d.text((MARGIN, 44), "СЕКТОР 20", font=fnt(FONT_BOLD, 108), fill=(251, 191, 36, 255))
    d.text((MARGIN, 172), "ПРАВИЛА НАСТОЛЬНОЙ ИГРЫ  •  РЕДАКЦИЯ 8.7  •  КОМАНДА «ПЕРИФЕРИЯ»", font=fnt(FONT_BOLD, 31), fill=(226, 232, 240, 255))
    d.text((MARGIN, 224), "Жанр: асимметричное выживание 2 против 1 (Инженеры против Роя)", font=fnt(FONT_REG, 28), fill=(148, 163, 184, 255))

    # Tech Specs badges on right side of banner
    specs = [("3 игрока", "2 против 1"), ("20–30 мин", "партия"), ("10+ лет", "сложн.: средн.")]
    sx = W - MARGIN - 690
    for s_top, s_bot in specs:
        d.rounded_rectangle([sx, 58, sx + 215, 215], radius=14, fill=(30, 41, 59, 255), outline=AMBER_BRIGHT, width=3)
        draw_centered(d, sx + 107, 114, s_top, fnt(FONT_BOLD, 34), (255, 255, 255, 255))
        draw_centered(d, sx + 107, 168, s_bot, fnt(FONT_REG, 23), (203, 213, 225, 255))
        sx += 235

    y = 350

    # 1. ОБЗОР И ЦЕЛИ
    y = draw_section_hdr(d, y, 1, "СУТЬ ИГРЫ И ЦЕЛИ СТОРОН")
    half_w = (CW - 36) // 2
    # Engineers goal box
    d.rounded_rectangle([MARGIN, y, MARGIN + half_w, y + 230], radius=14, fill=CYAN_LIGHT, outline=CYAN, width=3)
    d.text((MARGIN + 26, y + 20), "ЦЕЛЬ ИНЖЕНЕРОВ (Логист + Защитник)", font=fnt(FONT_BOLD, 31), fill=CYAN)
    draw_wrapped(d, MARGIN + 26, y + 68,
                 "К концу любого раунда (не позже 29-го) стоять Базой в Шахте (кл. 20) с Мощностью завода 4+ и полной Заправкой Ракеты 4/4. Инженеры побеждают и проигрывают вместе!",
                 fnt(FONT_REG, 27), INK, half_w - 52, line_gap=9)
    # Swarm goal box
    rx = MARGIN + half_w + 36
    d.rounded_rectangle([rx, y, rx + half_w, y + 230], radius=14, fill=PURPLE_LIGHT, outline=PURPLE, width=3)
    d.text((rx + 26, y + 20), "ЦЕЛЬ ПОВЕЛИТЕЛЯ РОЯ (1 игрок)", font=fnt(FONT_BOLD, 31), fill=PURPLE)
    draw_wrapped(d, rx + 26, y + 68,
                 "Откатить Базу Инженеров ниже клетки 0 (разрушив все Турели и обнулив Мощность) ИЛИ продержаться все 29 раундов, сорвав запуск Ракеты.",
                 fnt(FONT_REG, 27), INK, half_w - 52, line_gap=9)
    y += 265

    # 2. КОМПЛЕКТАЦИЯ
    y = draw_section_hdr(d, y, 2, "КОМПЛЕКТАЦИЯ И КОМПОНЕНТЫ")
    comp_items = [
        ("sprites/base_crawler.png", "1 фишка Базы", "Занимает обе дорожки"),
        ("sprites/chasm_ravine.png", "3 полоски Обрывов", "Кл. 7 (3Д), 12 (4Д), 17 (4Д)"),
        ("sprites/turret.png", "3 фишки Турелей", "Щиты Базы (макс. 3)"),
        ("sprites/mine.png", "4 фишки Мин", "Ловушки (макс. 4 на поле)"),
        ("sprites/part_token.png", "25 фишек Деталей", "Общая валюта Инженеров"),
        ("sprites/swarm.png", "8 фишек Кусак", "1 HP, шаг +3, 1 урон"),
        ("sprites/swarm_acid.png", "3 фишки Плевак", "1 HP, шаг +2, дальний"),
        ("sprites/swarm_brute.png", "3 фишки Бегемотов", "2 HP, шаг +3, 2 урона"),
    ]
    cw_c = (CW - 3 * 24) // 4
    ch_c = 225
    for idx, (sp, name, desc) in enumerate(comp_items):
        row, col = idx // 4, idx % 4
        cx = MARGIN + col * (cw_c + 24)
        cy = y + row * (ch_c + 22)
        d.rounded_rectangle([cx, cy, cx + cw_c, cy + ch_c], radius=12, fill=CARD_WHITE, outline=BORDER, width=2)
        # Dark badge behind light/game sprites for crisp visibility
        d.rounded_rectangle([cx + 16, cy + 14, cx + cw_c - 16, cy + 132], radius=10, fill=(24, 33, 48, 255))
        paste_fit(p1, load_rgba(sp), cx + 26, cy + 20, cw_c - 52, 106)
        d = ImageDraw.Draw(p1, "RGBA")
        draw_centered(d, cx + cw_c / 2, cy + 162, name, fnt(FONT_BOLD, 27), INK)
        draw_centered(d, cx + cw_c / 2, cy + 198, desc, fnt(FONT_REG, 22), INK_SOFT)
    y += 2 * ch_c + 56

    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 106], radius=12, fill=CARD_BG, outline=BORDER, width=2)
    draw_wrapped(d, MARGIN + 24, y + 18,
                 "Также в комплекте: 1 игровое поле (2 дорожки 0–20 + треки Мощности, Заправки, Таймера и Биомассы), 1 линейка «Зона Базы» (5 клеток), 4 маркера треков, 3 карточки-памятки ролей и 1 стандартный кубик D6.",
                 fnt(FONT_REG, 26), INK, CW - 48, line_gap=8)
    y += 140

    # 3. СЛОВАРЬ ТЕРМИНОВ
    y = draw_section_hdr(d, y, 3, "СЛОВАРЬ ТЕРМИНОВ (ПРОЧИТАЙТЕ ПЕРЕД ПАРТИЕЙ)")
    terms = [
        ("Детали (Дет.)", "Общая валюта Инженеров: Логист добывает, оба Инженера тратят из общего запаса."),
        ("Биомасса (Био)", "Валюта Повелителя Роя (макс. 9 в запасе) для выпуска жуков и «Рывка Роя»."),
        ("Мощность (0–6)", "Уровень завода: даёт бонус на броске D6, принимает урон вместо Базы, нужна 4+ для Ракеты."),
        ("Заправка Ракеты (0/4)", "Шкала победы Инженеров. Заполняется только в Шахте (кл. 20) при Мощности 4+."),
        ("Таймер раундов (1–29)", "Счётчик времени. Если после 29-го раунда Инженеры не победили — побеждает Рой."),
        ("Обрывы (кл. 7, 12, 17)", "Преграды только для Базы (на них нельзя заехать и их нельзя перепрыгнуть). Жуки проходят свободно."),
        ("Зона Базы", "3 клетки прямо под Базой (обе дорожки; сама клетка Базы не входит). Дальность Мин, Выстрела и Плевак."),
        ("Точка выпуска", "4-я клетка под Базой (если База на кл. 0–4, то кл. 0). Сюда Рой выставляет новых жуков."),
    ]
    for t_name, t_desc in terms:
        d.text((MARGIN + 12, y), f"• {t_name}:", font=fnt(FONT_BOLD, 27), fill=DARK_HDR)
        y = draw_wrapped(d, MARGIN + 380, y, t_desc, fnt(FONT_REG, 26), INK_SOFT, CW - 392, line_gap=6) + 16
    pages.append(p1)

    # ==================== PAGE 2 ====================
    p2 = new_page(2, TOTAL)
    d = ImageDraw.Draw(p2, "RGBA")
    y = 128

    # 4. ПОДГОТОВКА К ИГРЕ + СХЕМА
    y = draw_section_hdr(d, y, 4, "ПОДГОТОВКА К ИГРЕ И СХЕМА «ЗОНЫ БАЗЫ»")
    left_w = 1280
    d.rounded_rectangle([MARGIN, y, MARGIN + left_w, y + 610], radius=14, fill=CARD_WHITE, outline=BORDER, width=2)
    setup_steps = [
        ("1. Поле и треки:", "Разложите поле на столе. Поставьте маркер Таймера раундов на 1 (из 29), маркер Заправки Ракеты — на 0 (из 4)."),
        ("2. Обрывы:", "Положите 3 полоски Обрывов поперёк обеих дорожек на клетки 7 (цена 3 Дет.), 12 (4 Дет.) и 17 (4 Дет.)."),
        ("3. Инженеры:", "Поставьте фишку Базы на клетку 2 (обе дорожки), маркер Мощности — на 2, положите в общий запас 2 Детали. Турелей и Мин на старте — 0."),
        ("4. Повелитель Роя:", "Поставьте маркер Биомассы на 2. Раздайте игрокам карточки-памятки их ролей."),
        ("5. Линейка «Зона Базы»:", "Приложите линейку сбоку от поля так, чтобы верхний блок «БАЗА» совпал с клеткой Базы (кл. 2). Двигайте её вместе с Базой!"),
    ]
    sy = y + 24
    for sh, sb in setup_steps:
        d.text((MARGIN + 26, sy), sh, font=fnt(FONT_BOLD, 28), fill=CYAN)
        sy = draw_wrapped(d, MARGIN + 26, sy + 36, sb, fnt(FONT_REG, 25), INK, left_w - 52, line_gap=6) + 16

    # Right diagram: Visual Base Zone Ruler Schema
    dx = MARGIN + left_w + 36
    dw = CW - left_w - 36
    d.rounded_rectangle([dx, y, dx + dw, y + 610], radius=14, fill=(15, 23, 42, 255), outline=AMBER_BRIGHT, width=3)
    draw_centered(d, dx + dw / 2, y + 36, "СХЕМА: КАК РАБОТАЕТ ЗОНА БАЗЫ", fnt(FONT_BOLD, 28), (251, 191, 36, 255))
    draw_centered(d, dx + dw / 2, y + 72, "(пример: База стоит на клетке 6)", fnt(FONT_REG, 23), (203, 213, 225, 255))
    diag_rows = [
        ("Кл. 6", "БАЗА (обе дорожки)", (12, 74, 110, 255), (56, 189, 248, 255)),
        ("Кл. 5", "ЗОНА БАЗЫ (−1): Мины / Выстрел / Плеваки", (113, 63, 18, 255), (251, 191, 36, 255)),
        ("Кл. 4", "ЗОНА БАЗЫ (−2): Мины / Выстрел / Плеваки", (113, 63, 18, 255), (251, 191, 36, 255)),
        ("Кл. 3", "ЗОНА БАЗЫ (−3): Мины / Выстрел / Плеваки", (113, 63, 18, 255), (251, 191, 36, 255)),
        ("Кл. 2", "ТОЧКА ВЫПУСКА (−4): вход новых жуков", (88, 28, 135, 255), (192, 132, 252, 255)),
    ]
    dy_r = y + 106
    for c_lbl, r_txt, bg_r, bd_r in diag_rows:
        d.rounded_rectangle([dx + 24, dy_r, dx + dw - 24, dy_r + 84], radius=10, fill=bg_r, outline=bd_r, width=3)
        d.text((dx + 42, dy_r + 24), c_lbl, font=fnt(FONT_MONO, 28), fill=(255, 255, 255, 255))
        d.text((dx + 165, dy_r + 26), r_txt, font=fnt(FONT_BOLD, 23), fill=(248, 250, 252, 255))
        dy_r += 96
    y += 646

    # 5. ХОД ИГРЫ (ОБЩАЯ СТРУКТУРА)
    y = draw_section_hdr(d, y, 5, "ХОД ИГРЫ (СТРУКТУРА РАУНДА)")
    draw_wrapped(d, MARGIN + 10, y,
                 "Партия состоит из раундов (максимум 29). Каждый раунд состоит из 3 последовательных ходов игроков, после чего проверяется победа и сдвигается Таймер:",
                 fnt(FONT_REG, 27), INK, CW - 20, line_gap=8)
    y += 88
    flow_boxes = [
        ("1. ЛОГИСТ", "Доход (D6) + 1 действие", AMBER_LIGHT, AMBER),
        ("2. ЗАЩИТНИК", "Покупки + 1 действие", CYAN_LIGHT, CYAN),
        ("3. ПОВЕЛИТЕЛЬ РОЯ", "Био → Выпуск → Шаг → Атака", PURPLE_LIGHT, PURPLE),
        ("КОНЕЦ РАУНДА", "Проверка победы → Таймер +1", RED_LIGHT, RED),
    ]
    fb_w = (CW - 3 * 54) // 4
    fx = MARGIN
    for idx, (ft, fs, bg_f, bd_f) in enumerate(flow_boxes):
        d.rounded_rectangle([fx, y, fx + fb_w, y + 128], radius=14, fill=bg_f, outline=bd_f, width=3)
        draw_centered(d, fx + fb_w / 2, y + 44, ft, fnt(FONT_BOLD, 28), bd_f)
        draw_centered(d, fx + fb_w / 2, y + 90, fs, fnt(FONT_REG, 22), INK)
        if idx < 3:
            draw_centered(d, fx + fb_w + 27, y + 64, "→", fnt(FONT_BOLD, 42), DARK_HDR)
        fx += fb_w + 54
    y += 164

    # 6. ХОД ИГРОКА 1 — ЛОГИСТ
    y = draw_section_hdr(d, y, 6, "ХОД ИГРОКА 1 — ЛОГИСТ (ПРОИЗВОДСТВО И ДВИЖЕНИЕ)", accent=(146, 64, 14, 255))
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 195], radius=12, fill=AMBER_LIGHT, outline=AMBER, width=3)
    d.text((MARGIN + 26, y + 18), "Шаг 1. Доход Деталей (бросьте кубик D6):", font=fnt(FONT_BOLD, 30), fill=AMBER)
    draw_wrapped(d, MARGIN + 26, y + 66,
                 "• Если База на клетках 0–19: возьмите 1 Деталь (+ ещё 1 Деталь, если на D6 выпало ≤ текущей Мощности).",
                 fnt(FONT_REG, 27), INK, CW - 52, line_gap=6)
    draw_wrapped(d, MARGIN + 26, y + 126,
                 "• Если База в Шахте (кл. 20): возьмите 3 Детали (+ ещё 1 Деталь, если на D6 выпало ≤ текущей Мощности).",
                 fnt(FONT_REG, 27), INK, CW - 52, line_gap=6)
    y += 225

    d.text((MARGIN + 10, y), "Шаг 2. Выберите и выполните ровно ОДНО из 5 действий:", font=fnt(FONT_BOLD, 30), fill=DARK_HDR)
    y += 52
    logist_acts = [
        ("1) Ехать", "Сдвиньте Базу на +1 клетку вверх (0 Дет.) ИЛИ на +2 клетки вверх (1 Дет.). СТОП перед Обрывом: заехать на Обрыв или перепрыгнуть его нельзя."),
        ("2) Завод", "Поднимите Мощность на +1 (максимум 6). Уровни 1–3 стоят 0 Дет.; уровни 4–6 (включая переход 3 → 4) стоят 1 Дет."),
        ("3) Разборка (нельзя в Шахте)", "Останьтесь на месте и возьмите +1 Дет. ИЛИ отъедьте на 1 клетку вниз (не ниже кл. 0) и возьмите +2 Дет."),
        ("4) Обрыв (стоя вплотную перед ним — на кл. 6, 11 или 16)", "Выложите на полоску Обрыва 1 или больше Деталей из общего запаса (можно оплачивать частями за несколько ходов). Цены: кл. 7 — 3 Дет., кл. 12 — 4 Дет., кл. 17 — 4 Дет. Как только цена набрана — уберите Обрыв и Детали, а База СРАЗУ в этот же ход шагает на освободившуюся клетку!"),
        ("5) Ракета (только в Шахте кл. 20 при Мощности 4+)", "Сбросьте 1 Деталь → сдвиньте Заправку Ракеты на +1 (для победы нужно 4/4). Если Мощность упала ниже 4, заправка на паузе до ремонта завода."),
    ]
    for ah, ab in logist_acts:
        d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 150], radius=12, fill=CARD_WHITE, outline=BORDER, width=2)
        d.text((MARGIN + 24, y + 14), ah, font=fnt(FONT_BOLD, 28), fill=AMBER)
        end_y = draw_wrapped(d, MARGIN + 24, y + 54, ab, fnt(FONT_REG, 25), INK, CW - 48, line_gap=6)
        # Re-adjust box height? We'll leave generous fixed height for action 4!
        y = max(y + 168, end_y + 24)
    pages.append(p2)

    # ==================== PAGE 3 ====================
    p3 = new_page(3, TOTAL)
    d = ImageDraw.Draw(p3, "RGBA")
    y = 128

    # 7. ХОД ИГРОКА 2 — ЗАЩИТНИК
    y = draw_section_hdr(d, y, 7, "ХОД ИГРОКА 2 — ЗАЩИТНИК (ОБОРОНА И МИНЫ)", accent=(12, 74, 110, 255))
    draw_wrapped(d, MARGIN + 10, y,
                 "Защитник использует общий с Логистом запас Деталей и выполняет ОБА пункта по порядку:",
                 fnt(FONT_REG, 27), INK, CW - 20)
    y += 52

    # Purchases box
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 315], radius=14, fill=CYAN_LIGHT, outline=CYAN, width=3)
    d.text((MARGIN + 26, y + 18), "1. Покупки за Детали (сколько угодно покупок, можно 0):", font=fnt(FONT_BOLD, 30), fill=CYAN)
    y_in = draw_wrapped(d, MARGIN + 26, y + 68,
                        "• Турель на Базу (1 Дет., макс. 3 на Базе): поставьте Турель в слот на планшете Базы. Каждая Турель автоматически гасит 1 урон при атаке жуков и снимается (позже можно купить снова).",
                        fnt(FONT_REG, 26), INK, CW - 52, line_gap=7)
    draw_wrapped(d, MARGIN + 26, y_in + 16,
                 "• Мина (1 Дет., макс. 4 на всём поле): сразу ставится на пустую клетку (без жуков и мин) в Зоне Базы — действие «Сапёр» для этого не нужно. Взрывается при входе жука и наносит 1 урон ВСЕМ жукам на этой клетке. Старые мины остаются на поле; ставя 5-ю, просто переставьте любую старую.",
                 fnt(FONT_REG, 26), INK, CW - 52, line_gap=7)
    y += 342

    # Base action box
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 235], radius=14, fill=CARD_WHITE, outline=CYAN, width=3)
    d.text((MARGIN + 26, y + 18), "2. Выберите ОДНО бесплатное базовое действие (0 Дет.):", font=fnt(FONT_BOLD, 30), fill=CYAN)
    y_in = draw_wrapped(d, MARGIN + 26, y + 68,
                        "• Выстрел: нанесите 1 урон любому жуку на Базе, в Зоне Базы или в Точке выпуска (вся линейка — до 4 клеток под Базой).",
                        fnt(FONT_REG, 26), INK, CW - 52, line_gap=7)
    draw_wrapped(d, MARGIN + 26, y_in + 16,
                 "• Сапёр: переставьте 1 любую Мину на другую пустую клетку в Зоне Базы ИЛИ поставьте новую Мину за 0 Дет. (только если в Зоне Базы сейчас 0 мин).",
                 fnt(FONT_REG, 26), INK, CW - 52, line_gap=7)
    y += 270

    # 8. ХОД ИГРОКА 3 — ПОВЕЛИТЕЛЬ РОЯ
    y = draw_section_hdr(d, y, 8, "ХОД ИГРОКА 3 — ПОВЕЛИТЕЛЬ РОЯ", accent=(88, 28, 135, 255))

    # Step 1: Biomass
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 135], radius=12, fill=PURPLE_LIGHT, outline=PURPLE, width=3)
    d.text((MARGIN + 26, y + 16), "Шаг 1. Доход Биомассы (максимум 9 в запасе):", font=fnt(FONT_BOLD, 29), fill=PURPLE)
    d.text((MARGIN + 26, y + 66), "По клетке Базы:   кл. 0–4 → +2 Био   •   кл. 5–12 → +3 Био   •   кл. 13–19 → +4 Био   •   Шахта кл. 20 → +6 Био",
           font=fnt(FONT_BOLD, 26), fill=INK)
    y += 160

    # Step 2: Spawn table with sprites
    d.text((MARGIN + 10, y), "Шаг 2. Выпуск жуков (до 2 жуков за ход в Точку выпуска — Левую или Правую дорожку):", font=fnt(FONT_BOLD, 28), fill=DARK_HDR)
    y += 42
    d.text((MARGIN + 10, y), "Если жук выходит на клетку с Миной — она взрывается сразу! Новые жуки двигаются в этот же ход.", font=fnt(FONT_REG, 25), fill=INK_SOFT)
    y += 46

    units = [
        ("sprites/swarm.png", "КУСАКА", "2 Био", "1 HP  |  Шаг +3", "Ближний бой на клетке Базы: 1 урон, затем погибает."),
        ("sprites/swarm_acid.png", "ПЛЕВАКА", "4 Био", "1 HP  |  Шаг +2", "Останавливается в Зоне Базы и стреляет со след. хода (в ход выпуска не стреляет; 1 урон, НЕ погибает)."),
        ("sprites/swarm_brute.png", "БЕГЕМОТ", "5 Био", "2 HP  |  Шаг +3", "Ближний бой на Базе: 2 урона, погибает. Раненый (1 HP) идёт дальше и бьёт на 2 урона!"),
    ]
    for sp, un, uc, ust, ud in units:
        d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 148], radius=12, fill=CARD_WHITE, outline=PURPLE, width=2)
        d.rounded_rectangle([MARGIN + 14, y + 14, MARGIN + 134, y + 134], radius=10, fill=(28, 22, 46, 255))
        paste_fit(p3, load_rgba(sp), MARGIN + 22, y + 22, 104, 104)
        d = ImageDraw.Draw(p3, "RGBA")
        d.text((MARGIN + 158, y + 18), un, font=fnt(FONT_BOLD, 32), fill=PURPLE)
        d.rounded_rectangle([MARGIN + 370, y + 16, MARGIN + 515, y + 60], radius=8, fill=PURPLE)
        draw_centered(d, MARGIN + 442, y + 38, uc, fnt(FONT_MONO, 26), (255, 255, 255, 255))
        d.text((MARGIN + 545, y + 22), ust, font=fnt(FONT_MONO, 26), fill=INK)
        draw_wrapped(d, MARGIN + 158, y + 72, ud, fnt(FONT_REG, 25), INK_SOFT, CW - 185, line_gap=5)
        y += 164

    # Step 3: Movement + Swarm Rush
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 265], radius=12, fill=CARD_WHITE, outline=BORDER, width=2)
    d.text((MARGIN + 26, y + 16), "Шаг 3. Движение (порядок жуков выбирает Повелитель Роя):", font=fnt(FONT_BOLD, 29), fill=PURPLE)
    y_m = draw_wrapped(d, MARGIN + 26, y + 60,
                       "• Жуки идут по 1 клетке вверх по своей дорожке (Обрывы жукам не мешают; на одной клетке может стоять сколько угодно жуков). Наступив на Мину, все жуки на клетке получают 1 урон (1 HP гибнет; Бегемот становится раненым, но продолжает шаг).",
                       fnt(FONT_REG, 25), INK, CW - 52, line_gap=6)
    y_m = draw_wrapped(d, MARGIN + 26, y_m + 10,
                       "• Остановка: Кусака и Бегемот идут до самой клетки Базы; Плевака останавливается сразу при входе в Зону Базы.",
                       fnt(FONT_REG, 25), INK, CW - 52, line_gap=6)
    draw_wrapped(d, MARGIN + 26, y_m + 10,
                 "• «Рывок Роя» (3 Био за всех, 1 раз за ход): ВСЕ жуки на поле делают +1 шаг вверх (Плеваки в Зоне Базы могут остаться на месте).",
                 fnt(FONT_BOLD, 25), PURPLE, CW - 52, line_gap=6)
    y += 290

    # Step 4: Attack & Damage Chain Diagram
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 265], radius=14, fill=RED_LIGHT, outline=RED, width=3)
    d.text((MARGIN + 26, y + 18), "Шаг 4. Атака (сначала Плеваки в Зоне Базы, затем ближний бой на Базе):", font=fnt(FONT_BOLD, 29), fill=RED)
    d.text((MARGIN + 26, y + 62), "Каждый 1 урон применяется строго по цепочке:", font=fnt(FONT_REG, 26), fill=INK)

    dmg_boxes = [
        ("1. ТУРЕЛЬ", "Сжигает 1 Турель на Базе", CYAN_LIGHT, CYAN),
        ("2. МОЩНОСТЬ −1", "Если Турелей 0 — снизьте Мощность", AMBER_LIGHT, AMBER),
        ("3. ОТКАТ −1 КЛЕТКА", "Если Мощность 0 — База назад (ниже 0 = РОЙ!)", (255, 255, 255, 255), RED),
    ]
    dw_b = (CW - 52 - 2 * 56) // 3
    dx_b = MARGIN + 26
    for idx, (dt, ds, dbg, dbd) in enumerate(dmg_boxes):
        d.rounded_rectangle([dx_b, y + 110, dx_b + dw_b, y + 240], radius=12, fill=dbg, outline=dbd, width=3)
        draw_centered(d, dx_b + dw_b / 2, y + 152, dt, fnt(FONT_BOLD, 29), dbd)
        draw_centered(d, dx_b + dw_b / 2, y + 202, ds, fnt(FONT_REG, 22), INK)
        if idx < 2:
            draw_centered(d, dx_b + dw_b + 28, y + 175, "→", fnt(FONT_BOLD, 44), RED)
        dx_b += dw_b + 56
    pages.append(p3)

    # ==================== PAGE 4 ====================
    p4 = new_page(4, TOTAL)
    d = ImageDraw.Draw(p4, "RGBA")
    y = 128

    # 9. УСЛОВИЯ ОКОНЧАНИЯ ИГРЫ
    y = draw_section_hdr(d, y, 9, "УСЛОВИЯ ОКОНЧАНИЯ ИГРЫ И ПОБЕДЫ")
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 290], radius=14, fill=CARD_WHITE, outline=BORDER, width=2)
    y_e = draw_wrapped(d, MARGIN + 26, y + 22,
                       "• МГНОВЕННАЯ ПОБЕДА РОЯ: если в результате атаки База откатывается ниже клетки 0 — партия заканчивается немедленно, побеждает Повелитель Роя!",
                       fnt(FONT_BOLD, 26), RED, CW - 52, line_gap=7)
    y_e = draw_wrapped(d, MARGIN + 26, y_e + 16,
                       "• КОНЕЦ РАУНДА — ПРОВЕРКА ПОБЕДЫ ИНЖЕНЕРОВ: после атаки Роя проверьте 3 условия: База стоит в Шахте (кл. 20) + Мощность 4+ + Заправка Ракеты 4/4. Если все 3 выполнены — Ракета взлетает, Инженеры победили!",
                       fnt(FONT_BOLD, 26), GREEN, CW - 52, line_gap=7)
    draw_wrapped(d, MARGIN + 26, y_e + 16,
                 "• ЛИМИТ ВРЕМЕНИ: если Инженеры не победили, сдвиньте Таймер раундов на +1. Если закончился 29-й раунд (в хардкор-режиме — 26-й) — побеждает Повелитель Роя.",
                 fnt(FONT_REG, 26), INK, CW - 52, line_gap=7)
    y += 322

    # 10. ПРИМЕР 1-ГО РАУНДА
    y = draw_section_hdr(d, y, 10, "ПРИМЕР 1-ГО РАУНДА (КАК ЭТО ИГРАЕТСЯ)", accent=(21, 128, 61, 255))
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 365], radius=14, fill=GREEN_LIGHT, outline=GREEN, width=3)
    ex_lines = [
        ("Старт:", "База на кл. 2, Мощность 2, Детали 2, Биомасса 2, Таймер 1/29."),
        ("1. Логист:", "Бросает D6 — выпадает 2 (2 ≤ Мощности 2) → берёт +2 Детали (стало 4). Выбирает действие «Завод»: поднимает Мощность 2 → 3 (бесплатно, 0 Дет.)."),
        ("2. Защитник:", "Покупает 1 Турель (−1 Дет., осталось 3 Дет.) и выбирает базовое действие «Сапёр»: в Зоне Базы 0 мин, поэтому бесплатно кладёт 1 Мину на Л1."),
        ("3. Повелитель Роя:", "База на кл. 2 → доход +2 Био (стало 4). Выпускает Кусаку (2 Био) на П0 (Точка выпуска). Кусака делает шаг +3 по Правой дорожке: П0 → П1 → П2 (клетка Базы!), атакует на 1 урон, сжигает Турель и погибает."),
        ("Конец раунда:", "Инженеры не в Шахте → Таймер раундов сдвигается 1 → 2. Начинается 2-й раунд!"),
    ]
    ey = y + 22
    for eh, eb in ex_lines:
        d.text((MARGIN + 26, ey), eh, font=fnt(FONT_BOLD, 26), fill=GREEN)
        ey = draw_wrapped(d, MARGIN + 300, ey, eb, fnt(FONT_REG, 25), INK, CW - 326, line_gap=5) + 12
    y += 400

    # 11. ЧАСТЫЕ ВОПРОСЫ (FAQ)
    y = draw_section_hdr(d, y, 11, "ЧАСТЫЕ ВОПРОСЫ (FAQ) И СОВЕТЫ")
    faqs = [
        ("В: Сколько жуков может стоять на одной клетке?",
         "О: Сколько угодно. Если на этой клетке взрывается Мина, она наносит 1 урон ВСЕМ жукам, стоящим там (и тем, кто вошёл, и тем, кто уже был)."),
        ("В: Если Бегемот (2 HP) наступил на Мину, сколько урона он нанесёт Базе?",
         "О: Всё равно 2 урона! Раненый Бегемот (1 HP) остаётся на поле (пометьте ранение или переверните фишку) и бьёт в полную силу."),
        ("В: Что делать, если на поле уже 4 Мины, а Защитник покупает 5-ю?",
         "О: Максимум Мин на поле — 4. Просто снимите любую старую Мину с поля (даже далеко позади Базы) и поставьте её на пустую клетку в Зоне Базы."),
        ("В: Если База на кл. 20, но Рой сбил Мощность с 4 до 3, сгорает ли Заправка Ракеты?",
         "О: Нет! Накопленная Заправка сохраняется, но поставить на паузу придётся до тех пор, пока Логист не вернёт Мощность на 4+."),
        ("В: От какой клетки считается Точка выпуска, если База откатилась на кл. 0–4?",
         "О: Точка выпуска — это 4-я клетка под Базой, но не ниже клетки 0. Значит, пока База на клетках 0–4, новые жуки всегда выходят на клетку 0."),
    ]
    for fq, fa in faqs:
        d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 148], radius=10, fill=CARD_WHITE, outline=BORDER, width=2)
        d.text((MARGIN + 22, y + 14), fq, font=fnt(FONT_BOLD, 26), fill=DARK_HDR)
        draw_wrapped(d, MARGIN + 22, y + 54, fa, fnt(FONT_REG, 24), INK_SOFT, CW - 44, line_gap=6)
        y += 164

    # 12. АВТОРЫ И КОНТАКТЫ
    y += 18
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 215], radius=14, fill=DARK_HDR, outline=AMBER_BRIGHT, width=3)
    draw_centered(d, W / 2, y + 52, "АВТОРЫ И РАЗРАБОТКА: КОМАНДА «ПЕРИФЕРИЯ»", fnt(FONT_BOLD, 34), (251, 191, 36, 255))
    draw_centered(d, W / 2, y + 108, "Настольная игра «Сектор 20»  •  Редакция 8.7 (Print and Play)", fnt(FONT_REG, 27), (226, 232, 240, 255))
    draw_centered(d, W / 2, y + 160, "Спасибо всем тестерам за обратную связь и помощь в балансировке!", fnt(FONT_REG, 25), (148, 163, 184, 255))
    pages.append(p4)

    # Save rulebook PDF + preview PNGs
    rgb_pages = [p.convert("RGB") for p in pages]
    pdf_out = os.path.join(OUT_DIR, "Правила_Сектор_20.pdf")
    rgb_pages[0].save(pdf_out, "PDF", resolution=float(DPI), save_all=True, append_images=rgb_pages[1:])
    if PREVIEW_DIR:
        os.makedirs(PREVIEW_DIR, exist_ok=True)
        for i, pg in enumerate(rgb_pages, 1):
            pg.save(os.path.join(PREVIEW_DIR, f"rules_p{i}.png"), dpi=(DPI, DPI))
    print(f"Saved {pdf_out} ({len(pages)} pages)")


def build_role_cards_sheet():
    """Generate A4 300 DPI printable sheet with 3 cut-out Role Reference Cards."""
    im = Image.new("RGBA", (W, H), (246, 248, 250, 255))
    d = ImageDraw.Draw(im, "RGBA")

    # Top header
    d.rectangle([0, 0, W, 145], fill=DARK_HDR)
    draw_centered(d, W / 2, 52, "СЕКТОР 20 — КАРТОЧКИ-ПАМЯТКИ ИГРОКОВ (ВЫРЕЗАТЬ ПО КОНТУРУ)", fnt(FONT_BOLD, 40), (251, 191, 36, 255))
    draw_centered(d, W / 2, 104, "Команда «Периферия»  •  Раздайте по одной карточке каждому участнику", fnt(FONT_REG, 26), (203, 213, 225, 255))

    cards = [
        ("ИГРОК 1 — ЛОГИСТ (ПРОИЗВОДСТВО И ДВИЖЕНИЕ)", "sprites/engineer_1.png", AMBER, AMBER_LIGHT, [
            "ЦЕЛЬ КОМАНДЫ: к концу раунда (до 29-го) стоять в Шахте (кл. 20) с Мощностью 4+ и Заправкой Ракеты 4/4.",
            "СТАРТ: База на кл. 2, Мощность 2, общие Детали — 2.",
            "1. ДОХОД (брось D6): возьми 1 Дет. (в Шахте кл. 20 — 3 Дет.) и ещё +1 Дет., если на D6 ≤ Мощности.",
            "2. ВЫБЕРИ ОДНО ДЕЙСТВИЕ:",
            "   • Ехать: +1 кл. вверх (0 Дет.) или +2 кл. вверх (1 Дет.) — СТОП перед Обрывом.",
            "   • Завод: Мощность +1 (макс. 6). Уровни 1–3 стоят 0 Дет.; уровни 4–6 (включая 3→4) — 1 Дет.",
            "   • Разборка (не в Шахте): стоять (+1 Дет.) или отъехать −1 кл. вниз (+2 Дет.).",
            "   • Обрыв (кл. 6/11/16): выложи ≥1 Дет. (цены: кл. 7 — 3Д, 12 — 4Д, 17 — 4Д). Оплатил — убери Обрыв и сразу шагни на него!",
            "   • Ракета (в Шахте при Мощн. 4+): сбрось 1 Дет. → Заправка +1 (нужно 4/4).",
        ]),
        ("ИГРОК 2 — ЗАЩИТНИК (ОБОРОНА И МИНЫ)", "sprites/engineer_2.png", CYAN, CYAN_LIGHT, [
            "ЦЕЛЬ КОМАНДЫ: довести Базу до Шахты (кл. 20) с Мощностью 4+ и Заправкой 4/4 до конца 29-го раунда.",
            "СТАРТ: 0 Турелей, 0 Мин (Детали общие с Логистом). Зона Базы — 3 клетки под Базой (обе дорожки).",
            "УРОН ПО БАЗЕ: 1) Турель (снимается) → 2) Мощность −1 → 3) при Мощности 0 откат Базы на −1 клетку.",
            "1. ПОКУПКИ ЗА ДЕТАЛИ (сколько угодно или 0):",
            "   • Турель на Базу (1 Дет., макс. 3): гасит 1 урон при атаке жуков и снимается (можно купить снова).",
            "   • Мина (1 Дет., макс. 4 на поле): сразу на пустую клетку в Зоне Базы. Взрыв = 1 урон ВСЕМ жукам на клетке.",
            "     Старые мины остаются; ставя 5-ю, просто переставьте любую старую.",
            "2. ВЫБЕРИ ОДНО БАЗОВОЕ ДЕЙСТВИЕ (0 Дет.):",
            "   • Выстрел: 1 урон любому жуку на Базе, в Зоне Базы или в Точке выпуска (до 4 кл. под Базой).",
            "   • Сапёр: переставить 1 Мину в Зоне Базы ИЛИ поставить новую за 0 Дет. (если в Зоне 0 мин).",
        ]),
        ("ИГРОК 3 — ПОВЕЛИТЕЛЬ РОЯ", "sprites/swarm_brute.png", PURPLE, PURPLE_LIGHT, [
            "ЦЕЛЬ: откатить Базу ниже кл. 0 ИЛИ продержаться все 29 раундов. Старт: 2 Биомассы. Обрывы жукам не мешают.",
            "1. ДОХОД БИОМАССЫ (макс. 9) по кл. Базы: кл. 0–4 (+2), кл. 5–12 (+3), кл. 13–19 (+4), Шахта кл. 20 (+6).",
            "2. ВЫПУСК (до 2 жуков/ход в Точку выпуска — 4-я кл. под Базой, ≥0; встал на Мину — взрыв сразу; ходят сразу):",
            "   • Кусака (2 Био): 1 HP, шаг +3, ближний бой на Базе (1 урон, погибает).",
            "   • Плевака (4 Био): 1 HP, шаг +2, стоп в Зоне Базы, стреляет со след. хода (1 урон, НЕ погибает).",
            "   • Бегемот (5 Био): 2 HP, шаг +3, ближний бой на Базе (2 урона, погибает; раненый всё равно бьёт на 2).",
            "3. ДВИЖЕНИЕ (порядок ваш): жуки идут по 1 кл. вверх. На Мине — 1 урон всем жукам на клетке.",
            "   • «Рывок Роя» (3 Био за всех, 1/ход): ВСЕ жуки делают +1 шаг вверх (Плеваки в Зоне могут стоять).",
            "4. АТАКА (Плеваки → ближний бой): Турель → Мощность −1 → откат −1 кл. В конце хода: Таймер +1.",
        ]),
    ]

    cy = 188
    ch = 1045
    cw = W - 2 * 115
    for title, sp, col, bg_l, lines in cards:
        # Dashed outer cut line
        x1, y1, x2, y2 = 115, cy, W - 115, cy + ch
        d.rounded_rectangle([x1, y1, x2, y2], radius=22, fill=CARD_WHITE, outline=col, width=6)
        # Header band
        d.rounded_rectangle([x1 + 6, y1 + 6, x2 - 6, y1 + 128], radius=16, fill=col)
        d.rounded_rectangle([x1 + 20, y1 + 16, x1 + 126, y1 + 118], radius=12, fill=(15, 23, 42, 255))
        paste_fit(im, load_rgba(sp), x1 + 26, y1 + 22, 94, 90)
        d = ImageDraw.Draw(im, "RGBA")
        d.text((x1 + 150, y1 + 42), title, font=fnt(FONT_BOLD, 38), fill=(255, 255, 255, 255))

        ly = y1 + 154
        for ln in lines:
            is_bold = ln.startswith(("ЦЕЛЬ", "СТАРТ", "УРОН", "1.", "2.", "3.", "4."))
            ly = draw_wrapped(d, x1 + 34, ly, ln, fnt(FONT_BOLD if is_bold else FONT_REG, 27),
                              col if is_bold else INK, cw - 68, line_gap=7) + 12
        cy += ch + 46

    rgb = im.convert("RGB")
    pdf_out = os.path.join(OUT_DIR, "Памятки_игроков_A4.pdf")
    rgb.save(pdf_out, "PDF", resolution=float(DPI))
    if PREVIEW_DIR:
        os.makedirs(PREVIEW_DIR, exist_ok=True)
        rgb.save(os.path.join(PREVIEW_DIR, "role_cards.png"), dpi=(DPI, DPI))
    print(f"Saved {pdf_out}")


if __name__ == "__main__":
    build_rulebook()
    build_role_cards_sheet()
    print("RULES & ROLE CARDS DONE!")
