#!/usr/bin/env python3
"""
Генератор 1-страничного PDF-отчёта о тестировании «Сектор 20» (300 DPI, A4).
"""

import os
from PIL import Image, ImageDraw, ImageFont

DPI = 300
MM = DPI / 25.4
W, H = int(round(210 * MM)), int(round(297 * MM))  # 2480 x 3508
MARGIN = 130
CW = W - 2 * MARGIN

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(BASE_DIR, "Сектор-20_цифровая", "assets")
OUT_DIR = os.path.join(BASE_DIR, "Отчет-о-тестировании")
os.makedirs(OUT_DIR, exist_ok=True)

FONT_BOLD = os.path.join(ASSETS_DIR, "fonts/DejaVuSansCondensed-Bold.ttf")
FONT_MONO = os.path.join(ASSETS_DIR, "fonts/DejaVuSansMono-Bold.ttf")
FONT_REG = os.path.join(ASSETS_DIR, "fonts/DejaVuSans.ttf")


def fnt(p, s):
    return ImageFont.truetype(p, int(s))


def draw_centered(d, cx, cy, txt, font, fill):
    bb = d.textbbox((0, 0), txt, font=font)
    d.text((cx - (bb[2] - bb[0]) / 2 - bb[0], cy - (bb[3] - bb[1]) / 2 - bb[1]), txt, font=font, fill=fill)


def draw_wrapped(d, x, y, txt, font, fill, max_w, gap=7):
    words = txt.split(" ")
    lines, cur = [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textbbox((0, 0), t, font=font)[2] <= max_w or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    cy = y
    for ln in lines:
        d.text((x, cy), ln, font=font, fill=fill)
        bb = d.textbbox((0, 0), ln, font=font)
        cy += (bb[3] - bb[1]) + gap
    return cy


def build_report():
    im = Image.new("RGBA", (W, H), (249, 250, 252, 255))
    d = ImageDraw.Draw(im, "RGBA")

    DARK = (15, 23, 42, 255)
    INK = (15, 23, 42, 255)
    SOFT = (51, 65, 85, 255)
    AMBER = (245, 158, 11, 255)
    AMBER_D = (180, 83, 9, 255)
    BORDER = (148, 163, 184, 255)
    GREEN = (21, 128, 61, 255)
    GREEN_L = (220, 252, 231, 255)
    CYAN = (3, 105, 161, 255)
    CYAN_L = (224, 242, 254, 255)

    # Header
    d.rectangle([0, 0, W, 245], fill=DARK)
    for xx in range(0, W, 64):
        d.rectangle([xx, 231, min(W, xx + 32), 245], fill=AMBER)
    d.text((MARGIN, 38), "ОТЧЁТ О ТЕСТИРОВАНИИ — «СЕКТОР 20»", font=fnt(FONT_BOLD, 66), fill=(251, 191, 36, 255))
    d.text((MARGIN, 126), "Команда «Периферия»  •  Итерации: Редакция 8.6 → Редакция 8.7", font=fnt(FONT_BOLD, 30), fill=(226, 232, 240, 255))
    d.text((MARGIN, 174), "Живые партии + цифровой прототип + Монте-Карло симуляция баланса (500 партий на сценарий)", font=fnt(FONT_REG, 25), fill=(148, 163, 184, 255))

    y = 282

    # Section 1: Summary
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 58], radius=8, fill=DARK)
    d.text((MARGIN + 22, y + 12), "1. ОБЩИЕ ИТОГИ ТЕСТИРОВАНИЯ", font=fnt(FONT_BOLD, 32), fill=(251, 191, 36, 255))
    y += 74

    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 215], radius=12, fill=(255, 255, 255, 255), outline=BORDER, width=2)
    s_y = y + 18
    for lead, body in [
        ("Средняя партия:", "24–27 раундов (20–30 мин). Новички осваивают базовый цикл за 1–2 хода."),
        ("Что сработало:", "Общий бюджет Деталей между Логистом и Защитником сразу запускает активные переговоры за столом."),
        ("Главный баг 8.6:", "Тестеры выявили, что спам Плеваками и связка Плевака+Бегемот не контрятся (в симуляции 0% побед у Инженеров)."),
    ]:
        d.text((MARGIN + 24, s_y), f"• {lead}", font=fnt(FONT_BOLD, 25), fill=DARK)
        s_y = draw_wrapped(d, MARGIN + 305, s_y, body, fnt(FONT_REG, 24), SOFT, CW - 330, gap=5) + 12
    y += 242

    # Section 2: Changes Table
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 58], radius=8, fill=DARK)
    d.text((MARGIN + 22, y + 12), "2. ВЫЯВЛЕННЫЕ ПРОБЛЕМЫ И ВНЕСЁННЫЕ ИЗМЕНЕНИЯ (8.6 → 8.7)", font=fnt(FONT_BOLD, 32), fill=(251, 191, 36, 255))
    y += 74

    rows = [
        ("1. Спам Плеваками (3 Био)",
         "В Зоне II (+3 Био) Рой ставил Плеваку каждый ход, в Шахте (+6) — по 2/ход; обе сразу стреляли в ход выпуска.",
         "Цена Плеваки повышена 3 → 4 Био; Плевака НЕ стреляет в ход выпуска (стреляет со след. хода)."),
        ("2. «Неуязвимая Плевака»",
         "Логист двигал Базу +1 до хода Защитника — Плевака с края Зоны (−3) выпадала в Точку выпуска (−4), вне Выстрела.",
         "Выстрел Защитника расширен на всю линейку «Зона Базы» (База, Зона и Точка выпуска — до 4 кл.)."),
        ("3. Безлимит жуков в цифре",
         "В PnP 8 Кусак / 3 Плеваки / 3 Бегемота, а в цифровой версии лимита не было — Рой плодил 10+ Плевак.",
         "В цифровой версии (rules.ts / bundle.js) введён точный лимит комплектации PnP: 8 / 3 / 3."),
        ("4. Тесные клетки на 1×A4",
         "На одном A4 клетка была ~12,5 мм — несколько жуков, мины и Детали на Обрывах не помещались.",
         "Сделаны поля A3 (28,8×17,4 мм) и 2×A4 (37,3×24,0 мм); фишки 15×15 мм + шкала контроля 50 мм."),
        ("5. Путаница с дальностью",
         "Игроки тратили время на подсчёт клеток для Мин, Выстрела и Точки выпуска.",
         "Добавлена физическая линейка «Зона Базы» (5 клеток в точном масштабе под A3 и 2×A4)."),
    ]

    # Table header
    c1, c2, c3 = 440, 865, CW - 440 - 865
    d.rectangle([MARGIN, y, W - MARGIN, y + 54], fill=(30, 41, 59, 255))
    d.text((MARGIN + 18, y + 12), "Проблема с тестов", font=fnt(FONT_BOLD, 25), fill=(255, 255, 255, 255))
    d.text((MARGIN + c1 + 18, y + 12), "Причина", font=fnt(FONT_BOLD, 25), fill=(255, 255, 255, 255))
    d.text((MARGIN + c1 + c2 + 18, y + 12), "Что изменили (Редакция 8.7)", font=fnt(FONT_BOLD, 25), fill=(251, 191, 36, 255))
    y += 54

    for idx, (p_t, p_c, p_f) in enumerate(rows):
        rh = 185
        bg = (255, 255, 255, 255) if idx % 2 == 0 else (241, 245, 249, 255)
        d.rectangle([MARGIN, y, W - MARGIN, y + rh], fill=bg, outline=BORDER, width=2)
        d.line([(MARGIN + c1, y), (MARGIN + c1, y + rh)], fill=BORDER, width=2)
        d.line([(MARGIN + c1 + c2, y), (MARGIN + c1 + c2, y + rh)], fill=BORDER, width=2)
        draw_wrapped(d, MARGIN + 16, y + 16, p_t, fnt(FONT_BOLD, 24), AMBER_D, c1 - 32, gap=6)
        draw_wrapped(d, MARGIN + c1 + 16, y + 16, p_c, fnt(FONT_REG, 23), SOFT, c2 - 32, gap=6)
        draw_wrapped(d, MARGIN + c1 + c2 + 16, y + 16, p_f, fnt(FONT_BOLD, 23), INK, c3 - 32, gap=6)
        y += rh

    y += 28

    # Section 3: Balance Verification Metrics
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 58], radius=8, fill=GREEN)
    d.text((MARGIN + 22, y + 12), "3. РЕЗУЛЬТАТЫ ПРОВЕРКИ БАЛАНСА ПОСЛЕ ПРАВОК (Скрипты/sim_balance.py)", font=fnt(FONT_BOLD, 30), fill=(255, 255, 255, 255))
    y += 74

    bw = (CW - 40) // 3
    cards = [
        ("Новички vs Новички", "58.8% Инж. / 41.2% Рой", "Стандарт (29 р., ср. 25.7 р.)\nХардкор (26 р.): 50.2% / 49.8%", GREEN_L, GREEN),
        ("Сильные vs Комбо-Рой", "57.6% Инж. / 42.4% Рой", "Стандарт (29 р., ср. 26.5 р.)\nХардкор (26 р.): 39.2% / 60.8%", CYAN_L, CYAN),
        ("Скилл и анти-эксплойт", "Спам Плевак закрыт", "Сильный Рой наказывает ошибки,\nавто-вина одной кнопкой нет.", (254, 243, 199, 255), AMBER_D),
    ]
    cx = MARGIN
    for ct, cm, cs, cbg, cbd in cards:
        d.rounded_rectangle([cx, y, cx + bw, y + 215], radius=14, fill=cbg, outline=cbd, width=3)
        draw_centered(d, cx + bw / 2, y + 36, ct, fnt(FONT_BOLD, 26), cbd)
        draw_centered(d, cx + bw / 2, y + 92, cm, fnt(FONT_BOLD, 32), INK)
        for i, ln in enumerate(cs.split("\n")):
            draw_centered(d, cx + bw / 2, y + 146 + i * 32, ln, fnt(FONT_REG, 22), SOFT)
        cx += bw + 20
    y += 242

    # Section 4: Next steps
    d.rounded_rectangle([MARGIN, y, W - MARGIN, y + 150], radius=12, fill=(255, 255, 255, 255), outline=DARK, width=2)
    d.text((MARGIN + 24, y + 16), "4. ПЛАН ДАЛЬНЕЙШИХ ДОРАБОТОК:", font=fnt(FONT_BOLD, 27), fill=DARK)
    draw_wrapped(d, MARGIN + 24, y + 58,
                 "• Провести серию слепых тестов редакции 8.7 (игроки читают PDF-правила самостоятельно без подсказок авторов).\n"
                 "• Собрать фидбек с финального показа по удобству карточек-памяток и складного стыка поля 2×A4.",
                 fnt(FONT_REG, 24), SOFT, CW - 48, gap=8)

    # Footer
    d.line([(MARGIN, H - 90), (W - MARGIN, H - 90)], fill=BORDER, width=2)
    d.text((MARGIN, H - 70), "Настольная игра «Сектор 20»  •  Команда «Периферия»  •  Отчёт о тестировании (Редакция 8.7)", font=fnt(FONT_REG, 23), fill=SOFT)
    d.text((W - MARGIN - 150, H - 70), "Стр. 1 / 1", font=fnt(FONT_MONO, 24), fill=INK)

    out_pdf = os.path.join(OUT_DIR, "Отчет_о_тестировании_Сектор_20.pdf")
    im.convert("RGB").save(out_pdf, "PDF", resolution=float(DPI))
    print(f"Saved {out_pdf}")


if __name__ == "__main__":
    build_report()
