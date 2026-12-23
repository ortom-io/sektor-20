#!/usr/bin/env python3
"""
Pitch Presentation Generator for «Сектор 20» (Команда «Периферия»).
Strictly follows all rules from Встреча №3:
- Presentation for sending (self-explanatory, crystal clear)
- One slide = one main thought
- Sans-serif fonts >= 20pt equivalent, left-aligned lists, high contrast
- Real game visuals & clean industrial aesthetic (1920x1080, 16:9)
"""

import os
import textwrap
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

W, H = 1920, 1080
DPI = 150

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "Сектор-20_цифровая/assets")
MAPS_DIR = os.path.join(BASE_DIR, "Карта-для-печати")
OUT_DIR = os.path.join(BASE_DIR, "Питч-презентация")
SLIDES_DIR = os.path.join(OUT_DIR, "слайды")
os.makedirs(SLIDES_DIR, exist_ok=True)

FONT_BOLD = os.path.join(ASSETS_DIR, "fonts/DejaVuSansCondensed-Bold.ttf")
FONT_MONO = os.path.join(ASSETS_DIR, "fonts/DejaVuSansMono-Bold.ttf")
FONT_REG = os.path.join(ASSETS_DIR, "fonts/DejaVuSans.ttf")

# Palette
BG_DARK = (11, 16, 26, 255)
CARD_BG = (19, 28, 44, 242)
CARD_ALT = (26, 37, 56, 242)
BORDER = (71, 85, 105, 220)
AMBER = (251, 191, 36, 255)
AMBER_DARK = (120, 53, 15, 235)
CYAN = (56, 189, 248, 255)
CYAN_DARK = (12, 74, 110, 235)
PURPLE = (192, 132, 252, 255)
PURPLE_DARK = (88, 28, 135, 235)
RED = (248, 113, 113, 255)
RED_DARK = (127, 29, 29, 235)
GREEN = (74, 222, 128, 255)
WHITE = (248, 250, 252, 255)
TEXT = (226, 232, 240, 255)
MUTED = (148, 163, 184, 255)


def fnt(path, size):
    return ImageFont.truetype(path, int(size))


def load_rgba(rel_path):
    return Image.open(os.path.join(ASSETS_DIR, rel_path)).convert("RGBA")


def draw_hazard_bar(draw, x1, y1, x2, y2, stripe=26):
    draw.rectangle([x1, y1, x2, y2], fill=(15, 23, 42, 255))
    for xx in range(int(x1), int(x2), stripe * 2):
        draw.rectangle([xx, y1, min(x2, xx + stripe), y2], fill=(217, 119, 6, 235))


def draw_centered(draw, cx, cy, text, font, fill=WHITE):
    bb = draw.textbbox((0, 0), text, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    draw.text((cx - tw / 2 - bb[0], cy - th / 2 - bb[1]), text, font=font, fill=fill)


def draw_wrapped(draw, x, y, text, font, fill, max_w, line_gap=10):
    words = text.split(" ")
    lines = []
    cur = ""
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
    cur_y = y
    for ln in lines:
        draw.text((x, cur_y), ln, font=font, fill=fill)
        bb = draw.textbbox((0, 0), ln, font=font)
        cur_y += (bb[3] - bb[1]) + line_gap
    return cur_y


def draw_bullet_list(draw, x, y, items, font, max_w, bullet_col=AMBER, text_col=TEXT, item_gap=18, line_gap=8):
    cur_y = y
    for item in items:
        if isinstance(item, tuple):
            lead, rest = item
            draw.ellipse([x, cur_y + 11, x + 11, cur_y + 22], fill=bullet_col)
            # Draw bold lead + normal rest on same or wrapped lines
            full = f"{lead} {rest}"
            cur_y = draw_wrapped(draw, x + 26, cur_y, full, font, text_col, max_w - 26, line_gap=line_gap)
        else:
            draw.ellipse([x, cur_y + 11, x + 11, cur_y + 22], fill=bullet_col)
            cur_y = draw_wrapped(draw, x + 26, cur_y, item, font, text_col, max_w - 26, line_gap=line_gap)
        cur_y += item_gap
    return cur_y


def paste_fit(canvas, img, box_x, box_y, box_w, box_h, align="center"):
    sc = min(box_w / img.width, box_h / img.height)
    nw, nh = max(1, int(img.width * sc)), max(1, int(img.height * sc))
    im = img.resize((nw, nh), Image.Resampling.LANCZOS)
    if align == "center":
        px = int(box_x + (box_w - nw) / 2)
        py = int(box_y + (box_h - nh) / 2)
    else:
        px, py = int(box_x), int(box_y)
    canvas.alpha_composite(im, (px, py))
    return (px, py, nw, nh)


def new_slide(slide_num, total_slides, section_tag, title, bg_rel="backgrounds/bg_sector_foundry.png"):
    canvas = Image.new("RGBA", (W, H), BG_DARK)
    # Subtle dark tinted game biome background (low opacity so text is 100% crisp)
    bg = load_rgba(bg_rel).resize((W, H), Image.Resampling.LANCZOS)
    bg_rgb = ImageEnhance.Brightness(bg.convert("RGB")).enhance(0.24).convert("RGBA")
    canvas.alpha_composite(bg_rgb, (0, 0))

    draw = ImageDraw.Draw(canvas, "RGBA")
    # Top hazard strip & clean header bar
    draw_hazard_bar(draw, 0, 0, W, 10, stripe=28)
    draw.rectangle([0, 10, W, 150], fill=(12, 18, 30, 232))
    draw.line([(0, 150), (W, 150)], fill=(51, 65, 85, 220), width=2)

    if section_tag:
        draw.rounded_rectangle([72, 28, 72 + 280, 62], radius=8, fill=AMBER_DARK, outline=AMBER, width=2)
        draw_centered(draw, 72 + 140, 45, section_tag, fnt(FONT_MONO, 19), AMBER)

    if title:
        draw.text((72, 74), title, font=fnt(FONT_BOLD, 54), fill=WHITE)

    # Footer
    draw.rectangle([0, H - 52, W, H], fill=(10, 15, 24, 235))
    draw.line([(0, H - 52), (W, H - 52)], fill=(51, 65, 85, 190), width=2)
    draw.text((72, H - 38), "СЕКТОР 20  •  Команда «Периферия»  •  Настольная игра (2 против 1)", font=fnt(FONT_REG, 20), fill=MUTED)
    draw.text((W - 180, H - 38), f"{slide_num:02d} / {total_slides:02d}", font=fnt(FONT_MONO, 22), fill=AMBER)
    return canvas


def draw_pill(draw, x, y, w, h, text, bg, bd, tc=WHITE, font_size=24):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=12, fill=bg, outline=bd, width=3)
    draw_centered(draw, x + w / 2, y + h / 2, text, fnt(FONT_BOLD, font_size), tc)


def build_slides():
    slides = []
    TOTAL = 10

    # ==================== SLIDE 1: TITLE ====================
    s1 = Image.new("RGBA", (W, H), BG_DARK)
    bg1 = load_rgba("backgrounds/bg_sector_silo.png").resize((W, H), Image.Resampling.LANCZOS)
    bg1 = ImageEnhance.Brightness(bg1.convert("RGB")).enhance(0.32).convert("RGBA")
    s1.alpha_composite(bg1, (0, 0))
    d = ImageDraw.Draw(s1, "RGBA")
    draw_hazard_bar(d, 0, 0, W, 16, stripe=32)
    draw_hazard_bar(d, 0, H - 16, W, H, stripe=32)

    # Left dark hero plate
    d.rounded_rectangle([84, 110, 1140, 960], radius=24, fill=(12, 18, 30, 235), outline=AMBER, width=4)
    draw_pill(d, 134, 165, 420, 50, "КОМАНДА «ПЕРИФЕРИЯ»", AMBER_DARK, AMBER, AMBER, 24)
    d.text((134, 245), "СЕКТОР 20", font=fnt(FONT_BOLD, 128), fill=AMBER)
    d.text((134, 398), "Настольная игра на выживание 2 против 1", font=fnt(FONT_BOLD, 42), fill=WHITE)
    draw_wrapped(
        d, 134, 470,
        "Двое Инженеров ведут мобильную Базу через три Обрыва к Ракетной Шахте. Повелитель Роя пытается их смять или удержать до 29-го раунда.",
        fnt(FONT_REG, 30), TEXT, 950, line_gap=12
    )

    # 4 metric pills
    metrics = [
        ("3 ИГРОКА", "2 против 1", CYAN, CYAN_DARK),
        ("20–30 МИН", "быстрая партия", AMBER, AMBER_DARK),
        ("10+ ЛЕТ", "понятный вход", GREEN, (20, 83, 45, 235)),
        ("ВЕРСИЯ 8.7", "PnP + прототип", PURPLE, PURPLE_DARK),
    ]
    mx = 134
    for m_top, m_bot, bd, bg in metrics:
        d.rounded_rectangle([mx, 675, mx + 225, 810], radius=16, fill=bg, outline=bd, width=3)
        draw_centered(d, mx + 112, 722, m_top, fnt(FONT_BOLD, 30), WHITE)
        draw_centered(d, mx + 112, 770, m_bot, fnt(FONT_REG, 19), TEXT)
        mx += 242

    d.text((134, 868), "Вдохновлено духом Factorio  •  Питч-презентация для отправки", font=fnt(FONT_REG, 24), fill=MUTED)

    # Right visual showcase: Base + Engineers vs Swarm
    d.rounded_rectangle([1190, 110, 1836, 960], radius=24, fill=(15, 23, 38, 225), outline=BORDER, width=3)
    paste_fit(s1, load_rgba("sprites/base_crawler.png"), 1260, 165, 500, 250)
    paste_fit(s1, load_rgba("sprites/engineer_1.png"), 1245, 425, 160, 210)
    paste_fit(s1, load_rgba("sprites/engineer_2.png"), 1425, 425, 160, 210)
    d = ImageDraw.Draw(s1, "RGBA")
    draw_centered(d, 1513, 665, "VS", fnt(FONT_BOLD, 52), RED)
    paste_fit(s1, load_rgba("sprites/swarm.png"), 1220, 700, 185, 200)
    paste_fit(s1, load_rgba("sprites/swarm_brute.png"), 1420, 685, 200, 220)
    paste_fit(s1, load_rgba("sprites/swarm_acid.png"), 1630, 700, 185, 200)
    slides.append(("01_Титул", s1))

    # ==================== SLIDE 2: ELEVATOR PITCH ====================
    s2 = new_slide(2, TOTAL, "КОНЦЕПЦИЯ", "Одна дорожка, две стороны, 29 раундов до пуска", "backgrounds/bg_sector_quarry.png")
    d = ImageDraw.Draw(s2, "RGBA")

    # Big core statement box
    d.rounded_rectangle([72, 185, 1848, 355], radius=18, fill=(24, 34, 52, 245), outline=AMBER, width=3)
    draw_wrapped(
        d, 112, 215,
        "«Сектор 20» — асимметричная настольная игра (2 против 1) по мотивам Factorio: команда Инженеров прорывается к ракетной Шахте на 20-й клетке, а Рой атакует с тыла.",
        fnt(FONT_BOLD, 34), WHITE, 1690, line_gap=14
    )

    # Two competing goals cards
    d.rounded_rectangle([72, 395, 935, 975], radius=20, fill=CARD_BG, outline=CYAN, width=4)
    d.text((115, 430), "ЦЕЛЬ ИНЖЕНЕРОВ (2 ИГРОКА)", font=fnt(FONT_BOLD, 36), fill=CYAN)
    d.text((115, 480), "Логист + Защитник действуют сообща", font=fnt(FONT_REG, 24), fill=MUTED)
    draw_bullet_list(d, 115, 535, [
        "Довести общую Базу с клетки 2 до Шахты (кл. 20).",
        "Прорваться сквозь 3 Обрыва (кл. 7, 12 и 17).",
        "Удержать Мощность завода 4+ и заправить Ракету 4/4.",
        "Успеть до конца 29-го раунда — тогда побеждают оба!",
    ], fnt(FONT_REG, 28), 780, bullet_col=CYAN, item_gap=22)

    d.rounded_rectangle([985, 395, 1848, 975], radius=20, fill=CARD_BG, outline=PURPLE, width=4)
    d.text((1028, 430), "ЦЕЛЬ ПОВЕЛИТЕЛЯ РОЯ (1 ИГРОК)", font=fnt(FONT_BOLD, 36), fill=PURPLE)
    d.text((1028, 480), "Сломать оборону или затянуть время", font=fnt(FONT_REG, 24), fill=MUTED)
    draw_bullet_list(d, 1028, 535, [
        "Копить Биомассу — чем выше База, тем сильнее доход (+2..+6).",
        "Выпускать Кусак, Плевак и Бегемотов с тыла Базы.",
        "Сжечь Турели, обнулить Мощность и откатить Базу ниже кл. 0.",
        "ИЛИ просто продержаться все 29 раундов!",
    ], fnt(FONT_REG, 28), 780, bullet_col=PURPLE, item_gap=22)
    slides.append(("02_Концепт", s2))

    # ==================== SLIDE 3: USP & REFERENCES ====================
    s3 = new_slide(3, TOTAL, "УТП И РЕФЕРЕНСЫ", "Напряжение Factorio за 25 минут без фиддлинга", "backgrounds/bg_sector_chem.png")
    d = ImageDraw.Draw(s3, "RGBA")

    # Left: 3 USP blocks
    d.text((72, 185), "ТРИ ГЛАВНЫХ ОТЛИЧИЯ (USP)", font=fnt(FONT_BOLD, 34), fill=AMBER)
    usps = [
        ("1. Общий банк и асимметрия 2 vs 1", "Логист и Защитник делят одну Базу и общие Детали — каждый ход рождает живой спор: ехать вперёд или строить защиту?", CYAN),
        ("2. Ноль лишней математики", "Все числа 0–9, всего 1 кубик D6. Вместо подсчёта дальностей — физическая линейка «Зона Базы», которая едет вместе с фишкой.", AMBER),
        ("3. Эскалация до последнего хода", "Чем ближе Шахта, тем выше доход Роя (+2 → +6 Био). Финальная заправка 4/4 проходит под максимальным штурмом.", RED),
    ]
    uy = 245
    for uh, ub, ucol in usps:
        d.rounded_rectangle([72, uy, 1140, uy + 220], radius=16, fill=CARD_BG, outline=ucol, width=3)
        d.text((106, uy + 24), uh, font=fnt(FONT_BOLD, 32), fill=ucol)
        draw_wrapped(d, 106, uy + 76, ub, fnt(FONT_REG, 26), TEXT, 995, line_gap=10)
        uy += 245

    # Right: References comparison
    d.rounded_rectangle([1185, 185, 1848, 960], radius=20, fill=CARD_BG, outline=BORDER, width=3)
    d.text((1225, 220), "РЕФЕРЕНСЫ И ПОЗИЦИЯ", font=fnt(FONT_BOLD, 32), fill=WHITE)
    refs = [
        ("Factorio", "Сеттинг, завод, турели, мины, Рой и запуск Ракеты — но в формате 25-минутной настолки."),
        ("Чужая планета", "Асимметрия «команда против одного» с живым перетягиванием инициативы."),
        ("Пандемия", "Кооперативное тушение пожаров и распределение ролей без «альфа-игрока»."),
        ("Ярость Дракулы", "Ощущение охоты и таймера, но без скрытой записи и 3-часовых партий."),
    ]
    ry = 285
    for rname, rdesc in refs:
        d.text((1225, ry), f"▸ {rname}", font=fnt(FONT_BOLD, 28), fill=AMBER)
        ry = draw_wrapped(d, 1252, ry + 38, rdesc, fnt(FONT_REG, 24), TEXT, 560, line_gap=8) + 22
    slides.append(("03_УТП_и_Референсы", s3))

    # ==================== SLIDE 4: TARGET AUDIENCE & FUN ====================
    s4 = new_slide(4, TOTAL, "АУДИТОРИЯ И ФАН", "Для кого игра и почему в неё хочется сыграть ещё раз", "backgrounds/bg_sector_foundry.png")
    d = ImageDraw.Draw(s4, "RGBA")

    # Top: Target audience
    d.rounded_rectangle([72, 185, 1848, 410], radius=18, fill=CARD_BG, outline=CYAN, width=3)
    d.text((112, 215), "ЦЕЛЕВАЯ АУДИТОРИЯ И СИТУАЦИЯ ИГРЫ", font=fnt(FONT_BOLD, 34), fill=CYAN)
    draw_bullet_list(d, 112, 270, [
        "Компании из 3 человек (10+ лет): студенты, друзья, семьи, фанаты Factorio и тактических игр.",
        "Ситуация: быстрая напряжённая партия на 20–30 минут — дома, на игротеке или в антикафе (можно сыграть 2 партии подряд и поменяться ролями).",
    ], fnt(FONT_REG, 27), 1690, bullet_col=CYAN, item_gap=14)

    # Bottom: 4 Points of Fun (2x2 grid)
    d.text((72, 445), "КЛЮЧЕВЫЕ ТОЧКИ ФАНА", font=fnt(FONT_BOLD, 34), fill=AMBER)
    funs = [
        ("СОВМЕСТНОЕ РЕШЕНИЕ ЗАДАЧ", "Логист и Защитник постоянно договариваются, куда потратить 2–4 общие Детали прямо сейчас.", CYAN),
        ("АЗАРТ И ДАВЛЕНИЕ ТАЙМЕРА", "Бросок D6 на бонус от Мощности и тикающий счётчик раундов до 29-го держат в тонусе.", AMBER),
        ("ПРЕВОСХОДСТВО РОЯ", "Повелитель Роя чувствует себя «боссом»: копит Биомассу, пробивает мины Бегемотом и жмёт «Рывок Роя».", PURPLE),
        ("ВЫСОКАЯ РЕИГРАБЕЛЬНОСТЬ", "3 непохожие роли: сыграв за Логиста, сразу хочется пересесть за Повелителя Роя и обыграть друзей.", GREEN),
    ]
    positions = [(72, 505), (985, 505), (72, 745), (985, 745)]
    for (fx, fy), (ft, fd, fcol) in zip(positions, funs):
        d.rounded_rectangle([fx, fy, fx + 863, fy + 215], radius=18, fill=CARD_BG, outline=fcol, width=3)
        d.text((fx + 32, fy + 24), ft, font=fnt(FONT_BOLD, 30), fill=fcol)
        draw_wrapped(d, fx + 32, fy + 74, fd, fnt(FONT_REG, 25), TEXT, 795, line_gap=10)
    slides.append(("04_Аудитория_и_Фан", s4))

    # ==================== SLIDE 5: ROLES ASYMMETRY ====================
    s5 = new_slide(5, TOTAL, "РОЛИ ИГРОКОВ", "Три уникальные роли — никому не скучно ждать ход", "backgrounds/bg_sector_reactor.png")
    d = ImageDraw.Draw(s5, "RGBA")

    roles = [
        ("1. ЛОГИСТ", "Производство и движение", "sprites/engineer_1.png", AMBER, AMBER_DARK, [
            "Бросает D6 на доход Деталей (бонус при D6 ≤ Мощности).",
            "Двигает Базу вверх (+1 бесплатно, +2 за 1 Дет.).",
            "Качает Мощность завода (0–6) и оплачивает Обрывы.",
            "Заправляет Ракету в Шахте (4/4 для победы).",
        ]),
        ("2. ЗАЩИТНИК", "Оборона, Турели и Мины", "sprites/engineer_2.png", CYAN, CYAN_DARK, [
            "Тратит общие Детали на Турели (щиты Базы, макс. 3).",
            "Ставит Мины в Зоне Базы (1 урон ВСЕМ жукам на клетке).",
            "Делает бесплатный Выстрел (-1 HP жуку на линейке).",
            "Или чистит/переставляет минное поле Сапёром.",
        ]),
        ("3. ПОВЕЛИТЕЛЬ РОЯ", "Биомасса, волны и штурм", "sprites/swarm_brute.png", PURPLE, PURPLE_DARK, [
            "Получает +2..+6 Биомассы по позиции Базы (макс. 9).",
            "Выпускает до 2 жуков/ход: Кусака, Плевака, Бегемот.",
            "Использует «Рывок Роя» (3 Био): +1 шаг всем жукам.",
            "Пробивает Турели → Мощность → откатывает Базу!",
        ]),
    ]
    rx = 72
    cw = 564
    for r_title, r_sub, spr_p, col, bg_h, bullets in roles:
        d.rounded_rectangle([rx, 185, rx + cw, 975], radius=20, fill=CARD_BG, outline=col, width=4)
        d.rounded_rectangle([rx + 4, 189, rx + cw - 4, 345], radius=16, fill=bg_h)
        paste_fit(s5, load_rgba(spr_p), rx + 24, 200, 120, 130)
        d = ImageDraw.Draw(s5, "RGBA")
        d.text((rx + 162, 218), r_title, font=fnt(FONT_BOLD, 34), fill=WHITE)
        d.text((rx + 162, 268), r_sub, font=fnt(FONT_REG, 23), fill=TEXT)
        draw_bullet_list(d, rx + 30, 385, bullets, fnt(FONT_REG, 25), cw - 60, bullet_col=col, item_gap=20)
        rx += cw + 42
    slides.append(("05_Асимметрия_Ролей", s5))

    # ==================== SLIDE 6: BOARD & COMPONENTS ====================
    s6 = new_slide(6, TOTAL, "КОМПОНЕНТЫ И ПОЛЕ", "Компактный состав: легко напечатать и собрать за 10 минут", "backgrounds/bg_sector_quarry.png")
    d = ImageDraw.Draw(s6, "RGBA")

    # Left: Real preview of our generated A3 Full board!
    d.rounded_rectangle([72, 185, 760, 975], radius=18, fill=(10, 15, 24, 240), outline=AMBER, width=3)
    board_preview = Image.open(os.path.join(MAPS_DIR, "Карта_A3_Полная_300dpi.png")).convert("RGBA")
    paste_fit(s6, board_preview, 94, 205, 644, 710)
    d = ImageDraw.Draw(s6, "RGBA")
    draw_centered(d, 416, 944, "Реальный макет поля A3 (300 DPI) • также есть 2×A4", fnt(FONT_BOLD, 22), AMBER)

    # Right: Components list + visual icons
    d.rounded_rectangle([805, 185, 1848, 975], radius=20, fill=CARD_BG, outline=BORDER, width=3)
    d.text((848, 220), "ПОЛНАЯ КОМПЛЕКТАЦИЯ (БЕЗ ДОРОГИХ ДЕТАЛЕЙ)", font=fnt(FONT_BOLD, 32), fill=WHITE)
    draw_bullet_list(d, 848, 282, [
        "1 игровое поле (2 дорожки 0–20 + треки на листе A3 или 2×A4).",
        "1 линейка «Зона Базы» (5 клеток: База + 3 Зона + Точка выпуска).",
        "3 полоски Обрывов (кл. 7: 3 Дет., кл. 12: 4 Дет., кл. 17: 4 Дет.).",
        "1 фишка Базы, 3 Турели, 4 Мины, 25 Деталей, 4 маркера треков.",
        "14 фишек жуков: 8 Кусак, 3 Плеваки, 3 Бегемота (2 HP).",
        "1 стандартный кубик D6 и 3 карточки-памятки ролей.",
    ], fnt(FONT_REG, 27), 960, bullet_col=AMBER, item_gap=18)

    # Sprite strip at bottom right
    strip_sprites = [
        ("sprites/base_crawler.png", "База"),
        ("sprites/turret.png", "Турель"),
        ("sprites/mine.png", "Мина"),
        ("sprites/part_token.png", "Деталь"),
        ("sprites/swarm.png", "Кусака"),
        ("sprites/swarm_acid.png", "Плевака"),
        ("sprites/swarm_brute.png", "Бегемот"),
    ]
    sx = 852
    for sp_p, sp_l in strip_sprites:
        d.rounded_rectangle([sx, 770, sx + 126, 932], radius=12, fill=(14, 21, 34, 240), outline=BORDER, width=2)
        paste_fit(s6, load_rgba(sp_p), sx + 14, 782, 98, 100)
        d = ImageDraw.Draw(s6, "RGBA")
        draw_centered(d, sx + 63, 906, sp_l, fnt(FONT_BOLD, 20), TEXT)
        sx += 138
    slides.append(("06_Поле_и_Компоненты", s6))

    # ==================== SLIDE 7: ROUND LOOP ====================
    s7 = new_slide(7, TOTAL, "ХОД ИГРЫ", "Понятный цикл раунда из трёх шагов", "backgrounds/bg_sector_foundry.png")
    d = ImageDraw.Draw(s7, "RGBA")

    steps_cfg = [
        ("ШАГ 1 • ЛОГИСТ", AMBER, AMBER_DARK, [
            "1) Бросок D6 → доход Деталей",
            "   (1 Д., Шахта 3 Д.; +1 при D6 ≤ Мощн.)",
            "2) ОДНО действие на выбор:",
            "   • Ехать (+1 бесплатно / +2 за 1 Д.)",
            "   • Завод (+1 Мощность)",
            "   • Разборка (+1 Д. / −1 кл. за +2 Д.)",
            "   • Обрыв (оплата 3–4 Д. → шаг вперёд)",
            "   • Ракета (в Шахте при Мощн. 4+)",
        ]),
        ("ШАГ 2 • ЗАЩИТНИК", CYAN, CYAN_DARK, [
            "1) Покупки за общие Детали:",
            "   • Турель на Базу (1 Д., макс. 3)",
            "   • Мина в Зону Базы (1 Д., макс. 4)",
            "",
            "2) ОДНО базовое действие (0 Д.):",
            "   • Выстрел (−1 HP жуку на всей линейке)",
            "   • Сапёр (переставить Мину или",
            "     поставить бесплатно при 0 в Зоне)",
        ]),
        ("ШАГ 3 • ПОВЕЛИТЕЛЬ РОЯ", PURPLE, PURPLE_DARK, [
            "1) Доход Био (+2/+3/+4/+6, макс. 9)",
            "2) Выпуск до 2 жуков в Точку выпуска",
            "   (новые жуки ходят сразу!)",
            "3) Движение всех жуков вверх",
            "   (+ опция «Рывок Роя» за 3 Био)",
            "4) Атака (Плеваки → ближний бой)",
            "5) Проверка победы → Таймер +1",
        ]),
    ]
    sx = 72
    sw = 564
    for idx, (st_t, col, bg_h, lines) in enumerate(steps_cfg):
        d.rounded_rectangle([sx, 185, sx + sw, 780], radius=20, fill=CARD_BG, outline=col, width=4)
        d.rounded_rectangle([sx + 4, 189, sx + sw - 4, 265], radius=16, fill=bg_h)
        draw_centered(d, sx + sw / 2, 227, st_t, fnt(FONT_BOLD, 32), WHITE)
        ly = 295
        for ln in lines:
            if ln:
                d.text((sx + 28, ly), ln, font=fnt(FONT_REG, 24), fill=TEXT)
            ly += 54
        if idx < 2:
            draw_centered(d, sx + sw + 21, 480, "→", fnt(FONT_BOLD, 48), AMBER)
        sx += sw + 42

    # Bottom damage order bar
    d.rounded_rectangle([72, 815, 1848, 975], radius=18, fill=(42, 18, 24, 240), outline=RED, width=3)
    d.text((112, 840), "ПОРЯДОК УРОНА ПО БАЗЕ (КАЖДЫЙ 1 УРОН):", font=fnt(FONT_BOLD, 28), fill=RED)
    draw_pill(d, 112, 892, 460, 58, "1. СЖИГАЕТ ТУРЕЛЬ", CYAN_DARK, CYAN, WHITE, 25)
    draw_centered(d, 610, 921, "→", fnt(FONT_BOLD, 42), RED)
    draw_pill(d, 648, 892, 490, 58, "2. МОЩНОСТЬ −1", AMBER_DARK, AMBER, WHITE, 25)
    draw_centered(d, 1176, 921, "→", fnt(FONT_BOLD, 42), RED)
    draw_pill(d, 1214, 892, 594, 58, "3. ПРИ МОЩН. 0: ОТКАТ −1 КЛ. (<0 = РОЙ)", RED_DARK, RED, WHITE, 22)
    slides.append(("07_Цикл_Раунда", s7))

    # ==================== SLIDE 8: MEANINGFUL CHOICES ====================
    s8 = new_slide(8, TOTAL, "ГЛУБИНА ВЫБОРА", "Каждый ход — дилемма без «очевидно лучшего» ответа", "backgrounds/bg_sector_chem.png")
    d = ImageDraw.Draw(s8, "RGBA")

    dilemmas = [
        ("ДИЛЕММА ЛОГИСТА", AMBER, "«Сейчас или в перспективу?»",
         "Вложить Детали в Обрыв и ускориться к Шахте (но поднять доход Роя!) — ИЛИ поднять Мощность ради бонуса D6 и запаса прочности?",
         "Запасной выход: Разборка (отъехать назад за +2 Дет.), если бюджет сгорел в ноль."),
        ("ДИЛЕММА ЗАЩИТНИКА", CYAN, "«Щит или контроль поля?»",
         "Купить Турель (надёжно гасит 1 урон с любой дорожки) — ИЛИ поставить Мину (1 урон ВСЕМ жукам на клетке, но её может разминировать Бегемот)?",
         "Выстрел vs Сапёр: добить Плеваку сейчас или перестроить минное поле под новую волну?"),
        ("ДИЛЕММА ПОВЕЛИТЕЛЯ РОЯ", PURPLE, "«Давление темпом или ударный кулак?»",
         "Выпускать дешёвых Кусак (2 Био) каждый ход, выжигая Турели — ИЛИ копить 5–8 Био на связку Бегемот (2 HP) + «Рывок Роя»?",
         "Плевака (4 Био) стреляет со след. хода, заставляя Защитника выбирать цель Выстрела!"),
    ]
    dy = 190
    for d_title, col, d_sub, d_body, d_extra in dilemmas:
        d.rounded_rectangle([72, dy, 1848, dy + 240], radius=18, fill=CARD_BG, outline=col, width=4)
        d.text((112, dy + 24), d_title, font=fnt(FONT_BOLD, 34), fill=col)
        d.text((700, dy + 28), d_sub, font=fnt(FONT_BOLD, 28), fill=WHITE)
        draw_wrapped(d, 112, dy + 82, d_body, fnt(FONT_REG, 26), TEXT, 1690, line_gap=8)
        d.text((112, dy + 186), f"★ {d_extra}", font=fnt(FONT_BOLD, 23), fill=AMBER if col != AMBER else CYAN)
        dy += 265
    slides.append(("08_Ключевые_Выборы", s8))

    # ==================== SLIDE 9: ESCALATION & PACING ====================
    s9 = new_slide(9, TOTAL, "РИТМ И БАЛАНС", "Встроенная драматургия: 4 зоны эскалации и 3 Обрыва", "backgrounds/bg_sector_silo.png")
    d = ImageDraw.Draw(s9, "RGBA")

    # 4 horizontal progression stages
    stages = [
        ("ЗОНА I", "кл. 0–4", "+2 Био/ход", "Разгон завода и первые Кусаки. Старт Базы на кл. 2.", (234, 179, 8, 255), (85, 58, 12, 235)),
        ("ЗОНА II", "кл. 5–12", "+3 Био/ход", "Два Обрыва (кл. 7 за 3 Д., кл. 12 за 4 Д.). Появляются Плеваки и первые Бегемоты.", (249, 115, 22, 255), (105, 42, 12, 235)),
        ("ЗОНА III", "кл. 13–19", "+4 Био/ход", "Финальный Обрыв (кл. 17 за 4 Д.). Рой давит волнами и «Рывком Роя».", (168, 85, 247, 255), (78, 24, 118, 235)),
        ("ШАХТА ★", "кл. 20", "+6 Био / +3 Д.", "КУЛЬМИНАЦИЯ: 4 хода заправки Ракеты при Мощности 4+ под максимальным шквалом!", (239, 68, 68, 255), (127, 29, 29, 235)),
    ]
    sx = 72
    sw = 418
    for idx, (z_name, z_cells, z_inc, z_desc, col, bg) in enumerate(stages):
        d.rounded_rectangle([sx, 200, sx + sw, 685], radius=20, fill=CARD_BG, outline=col, width=4)
        d.rounded_rectangle([sx + 4, 204, sx + sw - 4, 345], radius=16, fill=bg)
        draw_centered(d, sx + sw / 2, 248, z_name, fnt(FONT_BOLD, 36), WHITE)
        draw_centered(d, sx + sw / 2, 304, f"{z_cells}  •  {z_inc}", fnt(FONT_MONO, 24), (254, 240, 138, 255) if idx == 3 else col)
        draw_wrapped(d, sx + 28, 385, z_desc, fnt(FONT_REG, 26), TEXT, sw - 56, line_gap=12)
        if idx < 3:
            draw_centered(d, sx + sw + 18, 440, "→", fnt(FONT_BOLD, 42), AMBER)
        sx += sw + 35

    # Bottom balance & math box
    d.rounded_rectangle([72, 730, 1848, 970], radius=18, fill=CARD_BG, outline=GREEN, width=3)
    d.text((112, 760), "ПОЧЕМУ БАЛАНС РАБОТАЕТ:", font=fnt(FONT_BOLD, 32), fill=GREEN)
    draw_bullet_list(d, 112, 812, [
        "Анти-снежный ком: чем быстрее Инженеры рвутся вперёд, тем сильнее доход Биомассы у Роя.",
        "Жёсткий лимит 29 раундов (хардкор — 26) не даёт Инженерам бесконечно «фармить» на старте.",
    ], fnt(FONT_REG, 26), 1690, bullet_col=GREEN, item_gap=16)
    slides.append(("09_Эскалация_и_Ритм", s9))

    # ==================== SLIDE 10: PROTOTYPE, PnP & TEAM ====================
    s10 = new_slide(10, TOTAL, "ПРОТОТИП И ССЫЛКИ", "Готово к печати, тестам и финальному показу", "backgrounds/bg_sector_foundry.png")
    d = ImageDraw.Draw(s10, "RGBA")

    # Left: What's ready
    d.rounded_rectangle([72, 185, 1120, 965], radius=20, fill=CARD_BG, outline=GREEN, width=4)
    d.text((112, 222), "ЧТО УЖЕ РЕАЛИЗОВАНО (РЕДАКЦИЯ 8.7)", font=fnt(FONT_BOLD, 34), fill=GREEN)
    draw_bullet_list(d, 112, 290, [
        "Полный комплект PnP (300 DPI): карта поля A3 с треками + крупный вариант 2×A4 для домашнего принтера.",
        "Лист компонентов A4: линейки «Зона Базы» в точном масштабе, 3 Обрыва, все фишки и 25 Деталей.",
        "Иллюстрированные PDF-правила (по 8-пунктной структуре) + 3 вырезные памятки ролей.",
        "Интерактивный цифровой прототип (HTML5 / Phaser) для быстрых прогонов баланса.",
        "Подготовлена мидгейм-раскладка для живой 5-минутной демо-партии на защите.",
    ], fnt(FONT_REG, 27), 965, bullet_col=GREEN, item_gap=22)

    # Right: Team & Links card
    d.rounded_rectangle([1165, 185, 1848, 965], radius=20, fill=(18, 25, 40, 245), outline=AMBER, width=4)
    draw_pill(d, 1215, 225, 583, 64, "КОМАНДА «ПЕРИФЕРИЯ»", AMBER_DARK, AMBER, AMBER, 32)
    paste_fit(s10, load_rgba("sprites/base_crawler.png"), 1265, 315, 480, 210)
    d = ImageDraw.Draw(s10, "RGBA")
    d.text((1215, 555), "МАТЕРИАЛЫ ПРОЕКТА:", font=fnt(FONT_BOLD, 28), fill=WHITE)
    draw_bullet_list(d, 1215, 610, [
        "PnP и правила (.pdf): папка PnP-и-Правила/",
        "Цифровой прототип: Сектор-20_цифровая/",
        "Видео-презентации: [добавить ссылку]",
        "Отчёт о тестах: [добавить ссылку]",
    ], fnt(FONT_REG, 25), 590, bullet_col=AMBER, item_gap=18)

    d.rounded_rectangle([1215, 865, 1798, 932], radius=12, fill=CYAN_DARK, outline=CYAN, width=2)
    draw_centered(d, 1506, 898, "СПАСИБО! ГОТОВЫ СЫГРАТЬ ДЕМО-ПАРТИЮ!", fnt(FONT_BOLD, 21), WHITE)
    slides.append(("10_Прототип_и_Команда", s10))

    # Save PNGs + combined PDF
    rgb_pages = []
    for name, img in slides:
        rgb = img.convert("RGB")
        rgb.save(os.path.join(SLIDES_DIR, f"{name}.png"), dpi=(DPI, DPI))
        rgb_pages.append(rgb)

    pdf_path = os.path.join(OUT_DIR, "Питч_Сектор_20.pdf")
    rgb_pages[0].save(pdf_path, "PDF", resolution=float(DPI), save_all=True, append_images=rgb_pages[1:])
    print(f"Saved {len(slides)} slides + {pdf_path}")


if __name__ == "__main__":
    build_slides()
