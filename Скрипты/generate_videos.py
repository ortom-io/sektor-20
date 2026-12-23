#!/usr/bin/env python3
"""
Генератор двух видеороликов для сдачи курса по «Сектор 20» (Команда «Периферия»):
  1. Видео/01_Тизер_Сектор_20_45сек.mp4      (45 сек — в рамках 30–60 сек, Встреча №3)
  2. Видео/02_Обзор_и_Правила_Сектор_20_5мин.mp4 (5 мин 20 сек — в рамках 5–7 мин, Встреча №3)

Использует реальные ассеты, слайды и саундтрек bgm_quarry.mp3 из цифровой версии + ffmpeg.
Запуск:
    python3 Скрипты/generate_videos.py
"""

import os
import shutil
import subprocess
import tempfile
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

W, H = 1920, 1080
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(REPO_ROOT, "Сектор-20_цифровая", "assets")
SLIDES_DIR = os.path.join(REPO_ROOT, "Питч-презентация", "слайды")
MAPS_DIR = os.path.join(REPO_ROOT, "Карта-для-печати")
OUT_DIR = os.path.join(REPO_ROOT, "Видео")
os.makedirs(OUT_DIR, exist_ok=True)

BGM_PATH = os.path.join(ASSETS_DIR, "audio", "bgm_quarry.mp3")
FONT_BOLD = os.path.join(ASSETS_DIR, "fonts", "DejaVuSansCondensed-Bold.ttf")
FONT_MONO = os.path.join(ASSETS_DIR, "fonts", "DejaVuSansMono-Bold.ttf")
FONT_REG = os.path.join(ASSETS_DIR, "fonts", "DejaVuSans.ttf")


def fnt(p, s):
    return ImageFont.truetype(p, int(s))


def load_rgba(rel):
    return Image.open(os.path.join(ASSETS_DIR, rel)).convert("RGBA")


def draw_centered(d, cx, cy, txt, font, fill):
    bb = d.textbbox((0, 0), txt, font=font)
    d.text((cx - (bb[2] - bb[0]) / 2 - bb[0], cy - (bb[3] - bb[1]) / 2 - bb[1]), txt, font=font, fill=fill)


def draw_wrapped_center(d, cx, y, txt, font, fill, max_w, gap=12):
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
        bb = d.textbbox((0, 0), ln, font=font)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        d.text((cx - tw / 2 - bb[0], cy - bb[1]), ln, font=font, fill=fill)
        cy += th + gap
    return cy


def paste_fit(canvas, img, bx, by, bw, bh):
    sc = min(bw / img.width, bh / img.height)
    nw, nh = max(1, int(img.width * sc)), max(1, int(img.height * sc))
    im = img.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas.alpha_composite(im, (int(bx + (bw - nw) / 2), int(by + (bh - nh) / 2)))


def make_teaser_card(bg_rel, tag, headline, subline, sprites=None, accent=(251, 191, 36, 255)):
    im = Image.new("RGBA", (W, H), (10, 15, 24, 255))
    bg = load_rgba(bg_rel).resize((W, H), Image.Resampling.LANCZOS)
    bg = ImageEnhance.Brightness(bg.convert("RGB")).enhance(0.28).convert("RGBA")
    im.alpha_composite(bg, (0, 0))
    d = ImageDraw.Draw(im, "RGBA")

    # Hazard bars top & bottom
    for y0 in (0, H - 14):
        d.rectangle([0, y0, W, y0 + 14], fill=(15, 23, 42, 255))
        for xx in range(0, W, 64):
            d.rectangle([xx, y0, min(W, xx + 32), y0 + 14], fill=(217, 119, 6, 235))

    # Central dark backdrop
    d.rounded_rectangle([120, 120, W - 120, H - 120], radius=28, fill=(12, 18, 30, 228), outline=accent, width=4)

    if tag:
        d.rounded_rectangle([W // 2 - 260, 165, W // 2 + 260, 222], radius=12, fill=(30, 41, 59, 240), outline=accent, width=2)
        draw_centered(d, W // 2, 193, tag, fnt(FONT_MONO, 26), accent)

    if sprites:
        n = len(sprites)
        slot_w = min(320, (W - 360) // n)
        start_x = (W - slot_w * n) // 2
        for i, sp in enumerate(sprites):
            img_sp = Image.open(sp).convert("RGBA") if os.path.isabs(sp) else load_rgba(sp)
            paste_fit(im, img_sp, start_x + i * slot_w + 15, 255, slot_w - 30, 290)
        d = ImageDraw.Draw(im, "RGBA")
        hy = 580
    else:
        hy = 340

    end_y = draw_wrapped_center(d, W // 2, hy, headline, fnt(FONT_BOLD, 74 if not sprites else 62), (248, 250, 252, 255), W - 340, gap=16)
    if subline:
        draw_wrapped_center(d, W // 2, end_y + 24, subline, fnt(FONT_REG, 36), (203, 213, 225, 255), W - 380, gap=12)

    return im.convert("RGB")


def overlay_caption_on_slide(slide_png_path, section_label, caption_text):
    """Take a 1920x1080 pitch slide and add a crisp bottom narration subtitle bar + top-right chapter tag."""
    im = Image.open(slide_png_path).convert("RGBA")
    d = ImageDraw.Draw(im, "RGBA")

    # Top-right chapter pill
    if section_label:
        d.rounded_rectangle([W - 560, 24, W - 48, 76], radius=10, fill=(15, 23, 42, 235), outline=(251, 191, 36, 255), width=2)
        draw_centered(d, W - 304, 50, section_label, fnt(FONT_MONO, 22), (251, 191, 36, 255))

    # Bottom readable narration bar (replaces thin footer cleanly)
    bar_h = 112
    d.rectangle([0, H - bar_h, W, H], fill=(8, 12, 20, 244))
    d.line([(0, H - bar_h), (W, H - bar_h)], fill=(251, 191, 36, 235), width=3)
    draw_wrapped_center(d, W // 2, H - bar_h + 18, caption_text, fnt(FONT_BOLD, 28), (248, 250, 252, 255), W - 140, gap=8)
    return im.convert("RGB")


def render_slideshow_mp4(scenes, out_mp4, bgm_volume=0.28):
    """
    scenes: list of (PIL.Image RGB, duration_sec)
    Encodes smooth 24fps 1920x1080 H.264 MP4 with looped BGM + fade in/out.
    """
    tmp_dir = tempfile.mkdtemp(prefix="sektor20_vid_")
    try:
        concat_path = os.path.join(tmp_dir, "list.txt")
        total_dur = 0.0
        with open(concat_path, "w", encoding="utf-8") as f:
            for idx, (img, dur) in enumerate(scenes):
                p = os.path.join(tmp_dir, f"frame_{idx:03d}.png")
                img.save(p)
                f.write(f"file '{p}'\n")
                f.write(f"duration {dur}\n")
                total_dur += dur
            # Repeat last frame for ffmpeg concat demuxer
            last_p = os.path.join(tmp_dir, f"frame_{len(scenes)-1:03d}.png")
            f.write(f"file '{last_p}'\n")

        fade_out_start = max(0.0, total_dur - 2.0)
        cmd = [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-f", "concat", "-safe", "0", "-i", concat_path,
            "-stream_loop", "-1", "-i", BGM_PATH,
            "-t", f"{total_dur:.2f}",
            "-vf", f"fps=24,format=yuv420p,fade=t=in:st=0:d=0.6,fade=t=out:st={fade_out_start:.2f}:d=1.5",
            "-af", f"volume={bgm_volume},afade=t=in:st=0:d=1.0,afade=t=out:st={fade_out_start:.2f}:d=1.8",
            "-c:v", "libx264", "-preset", "fast", "-crf", "26",
            "-c:a", "aac", "-b:a", "128k",
            "-movflags", "+faststart",
            out_mp4,
        ]
        subprocess.run(cmd, check=True)
        sz_mb = os.path.getsize(out_mp4) / (1024 * 1024)
        print(f"Saved {out_mp4} ({total_dur:.0f}s, {sz_mb:.2f} MB)")
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


def build_teaser():
    """Video 1: 45-second punchy teaser trailer (30–60 sec requirement)."""
    board_full = os.path.join(MAPS_DIR, "Карта_A3_Полная_300dpi.png")
    scenes = [
        (make_teaser_card("backgrounds/bg_sector_silo.png", "КОМАНДА «ПЕРИФЕРИЯ» ПРЕДСТАВЛЯЕТ",
                          "ВЫ ЗАСТРЯЛИ НА ВРАЖДЕБНОЙ ПЛАНЕТЕ",
                          "До ракетной Шахты — 20 клеток. Впереди 3 Обрыва. Сзади идёт Рой."), 5.5),
        (make_teaser_card("backgrounds/bg_sector_foundry.png", "НАСТОЛЬНАЯ ИГРА • 2 ПРОТИВ 1",
                          "СЕКТОР 20",
                          "Асимметричное выживание по мотивам Factorio • 3 игрока • 20–30 минут",
                          sprites=["sprites/base_crawler.png"]), 5.5),
        (make_teaser_card("backgrounds/bg_sector_quarry.png", "ИНЖЕНЕРЫ (2 ИГРОКА)",
                          "ОБЩАЯ БАЗА И ОБЩИЙ БЮДЖЕТ ДЕТАЛЕЙ",
                          "Логист тянет завод вверх и чинит Обрывы • Защитник ставит Турели и Мины",
                          sprites=["sprites/engineer_1.png", "sprites/turret.png", "sprites/mine.png", "sprites/engineer_2.png"],
                          accent=(56, 189, 248, 255)), 6.0),
        (make_teaser_card("backgrounds/bg_sector_chem.png", "ПОВЕЛИТЕЛЬ РОЯ (1 ИГРОК)",
                          "КУСАКИ, ПЛЕВАКИ И БЕГЕМОТЫ С ТЫЛА",
                          "Чем ближе База к Шахте, тем злее Рой: от +2 до +6 Биомассы каждый ход!",
                          sprites=["sprites/swarm.png", "sprites/swarm_acid.png", "sprites/swarm_brute.png"],
                          accent=(192, 132, 252, 255)), 6.0),
        (make_teaser_card("backgrounds/bg_sector_reactor.png", "НУЛЕВОЙ ФИДДЛИНГ",
                          "1 ПОЛЕ, 1 КУБИК D6 И ЛИНЕЙКА «ЗОНА БАЗЫ»",
                          "Никаких сложных формул — всё напряжение умещается на одном столе!",
                          sprites=[board_full],
                          accent=(74, 222, 128, 255)), 6.0),
        (make_teaser_card("backgrounds/bg_sector_silo.png", "КУЛЬМИНАЦИЯ В ШАХТЕ (КЛ. 20)",
                          "УДЕРЖИТЕ МОЩНОСТЬ 4+ И ЗАПРАВЬТЕ РАКЕТУ 4/4",
                          "Успеете до конца 29-го раунда — или Рой сбросит Базу ниже клетки 0?",
                          accent=(248, 113, 113, 255)), 6.0),
        (make_teaser_card("backgrounds/bg_sector_foundry.png", "РЕДАКЦИЯ 8.7 • ГОТОВО К ИГРЕ",
                          "СЕКТОР 20 — КОМАНДА «ПЕРИФЕРИЯ»",
                          "Полный комплект PnP (A3 и 2×A4) + иллюстрированные правила + цифровой прототип",
                          sprites=["sprites/engineer_1.png", "sprites/base_crawler.png", "sprites/swarm_brute.png"]), 10.0),
    ]
    # Total = 45.0 seconds!
    render_slideshow_mp4(scenes, os.path.join(OUT_DIR, "01_Тизер_Сектор_20_45сек.mp4"), bgm_volume=0.35)


def build_long_overview():
    """
    Video 2: 5 min 20 sec full overview & rules video (strictly 5–7 min, 3-part structure from Встреча №3):
      Part 1 (0:00–1:00): Intro, Concept, USP, References
      Part 2 (1:00–4:15): Components, Setup, Full Turn Loop, Key Choices
      Part 3 (4:15–5:20): Points of Fun, Escalation, Differences from References, Prototype & PnP
    """
    s = lambda name: os.path.join(SLIDES_DIR, f"{name}.png")
    scenes = [
        # --- PART 1: INTRO, USP, REFERENCES (60 sec) ---
        (overlay_caption_on_slide(s("01_Титул"), "БЛОК 1/3 • ВСТУПЛЕНИЕ (1 МИН)",
                                  "Привет! Мы команда «Периферия», и это «Сектор 20» — настольная игра на выживание 2 против 1 для 3 игроков на 20–30 минут."), 18),
        (overlay_caption_on_slide(s("02_Концепт"), "БЛОК 1/3 • СУТЬ ИГРЫ",
                                  "Вдохновлено Factorio: двое Инженеров ведут Базу с кл. 2 до Шахты (кл. 20) для запуска Ракеты, а Повелитель Роя пытается откатить их ниже кл. 0 или дотянуть до 29-го раунда."), 22),
        (overlay_caption_on_slide(s("03_УТП_и_Референсы"), "БЛОК 1/3 • УТП И РЕФЕРЕНСЫ",
                                  "Главное отличие от референсов (Чужая планета, Пандемия, Ярость Дракулы): общий банк Деталей, нулевой фиддлинг, 1 кубик D6 и линейка «Зона Базы»."), 20),

        # --- PART 2: COMPONENTS, SETUP, TURN LOOP, KEY CHOICES (195 sec = 3 min 15 sec) ---
        (overlay_caption_on_slide(s("06_Поле_и_Компоненты"), "БЛОК 2/3 • КОМПОНЕНТЫ",
                                  "Комплектация: 1 поле (2 дорожки 0–20 + треки на A3 или 2×A4), линейка «Зона Базы», 3 Обрыва (7/12/17), фишка Базы, 3 Турели, 4 Мины, 14 жуков, 25 Деталей и 1 кубик D6."), 28),
        (overlay_caption_on_slide(s("06_Поле_и_Компоненты"), "БЛОК 2/3 • СТАРТОВАЯ РАСКЛАДКА",
                                  "Подготовка за 1 минуту: Таймер на 1/29, Заправка 0/4, Обрывы на кл. 7 (3Д), 12 (4Д), 17 (4Д). База на кл. 2, Мощность 2, общие Детали 2, Биомасса Роя 2."), 27),
        (overlay_caption_on_slide(s("05_Асимметрия_Ролей"), "БЛОК 2/3 • ТРИ РОЛИ",
                                  "У каждого игрока своя задача: Логист отвечает за доход D6, движение и Обрывы; Защитник — за Турели, Мины и Выстрел; Повелитель Роя — за Биомассу и волны жуков."), 28),
        (overlay_caption_on_slide(s("07_Цикл_Раунда"), "БЛОК 2/3 • ХОД 1: ЛОГИСТ",
                                  "Шаг 1 (Логист): бросок D6 даёт 1 Дет. (в Шахте 3 Дет.) + бонус +1 Дет., если D6 ≤ Мощности. Затем 1 действие: Ехать, Завод, Разборка, оплата Обрыва или Заправка Ракеты."), 30),
        (overlay_caption_on_slide(s("07_Цикл_Раунда"), "БЛОК 2/3 • ХОД 2: ЗАЩИТНИК",
                                  "Шаг 2 (Защитник): покупает за общие Детали Турели (1Д, макс. 3) и Мины в Зону Базы (1Д, макс. 4), затем делает бесплатный Выстрел (по всей линейке) или Сапёр."), 28),
        (overlay_caption_on_slide(s("07_Цикл_Раунда"), "БЛОК 2/3 • ХОД 3: РОЙ И УРОН",
                                  "Шаг 3 (Рой): доход Био (+2..+6), выпуск до 2 жуков (Кусака 2Б, Плевака 4Б — стреляет со след. хода, Бегемот 5Б), шаг вверх, «Рывок Роя» (3Б) и атака: Турель → Мощность → откат!"), 30),
        (overlay_caption_on_slide(s("08_Ключевые_Выборы"), "БЛОК 2/3 • КЛЮЧЕВЫЕ ВЫБОРЫ",
                                  "Каждый ход — дилемма: Логист выбирает темп vs Мощность, Защитник — Турель vs Мина и цель Выстрела, а Рой — давление Кусаками vs комбо Бегемот + Плевака + Рывок."), 24),

        # --- PART 3: POINTS OF FUN, ESCALATION, PROTOTYPE (65 sec = 1 min 05 sec) ---
        (overlay_caption_on_slide(s("04_Аудитория_и_Фан"), "БЛОК 3/3 • ОСНОВНОЙ ФАН",
                                  "Главный фан: живые переговоры Инженеров вокруг общего бюджета Деталей, напряжение тикающего таймера и азарт Повелителя Роя, управляющего волнами жуков."), 22),
        (overlay_caption_on_slide(s("09_Эскалация_и_Ритм"), "БЛОК 3/3 • ЭСКАЛАЦИЯ ПАРТИИ",
                                  "Встроенный анти-снежный ком: чем ближе База к Шахте, тем выше доход Роя (+2 → +3 → +4 → +6 Био). Финальная заправка 4/4 проходит под максимальным штурмом!"), 22),
        (overlay_caption_on_slide(s("10_Прототип_и_Команда"), "БЛОК 3/3 • PnP И ПРОТОТИП",
                                  "Редакция 8.7 проверена живыми тестами и симуляцией баланса. Готовы PnP (A3 и 2×A4), PDF-правила и цифровой прототип. Команда «Периферия» — готовы к демо-партии!"), 21),
    ]
    # Total = 60 + 195 + 65 = 320 seconds = 5 min 20 sec!
    render_slideshow_mp4(scenes, os.path.join(OUT_DIR, "02_Обзор_и_Правила_Сектор_20_5мин.mp4"), bgm_volume=0.25)


if __name__ == "__main__":
    build_teaser()
    build_long_overview()
    print("ALL VIDEOS DONE!")
