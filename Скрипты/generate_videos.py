#!/usr/bin/env python3
"""
Генератор двух динамичных видеороликов с русской озвучкой (gTTS), субтитрами,
плавными переходами (xfade) и саундтреком bgm_quarry.mp3 для «Сектор 20» (Команда «Периферия»):
  1. Видео/01_Тизер_Сектор_20_45сек.mp4       (~45 сек — требование: 30–60 сек, Встреча №3)
  2. Видео/02_Обзор_и_Правила_Сектор_20_5мин.mp4 (~5.5 мин — требование: 5–7 мин, Встреча №3)

Зависимости: Pillow, gTTS, ffmpeg.
Запуск:
    python3 Скрипты/generate_videos.py
"""

import os
import shutil
import subprocess
import tempfile
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
from gtts import gTTS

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

AMBER = (251, 191, 36, 255)
CYAN = (56, 189, 248, 255)
PURPLE = (192, 132, 252, 255)
RED = (248, 113, 113, 255)
GREEN = (74, 222, 128, 255)
WHITE = (248, 250, 252, 255)
MUTED = (203, 213, 225, 255)


def fnt(p, s):
    return ImageFont.truetype(p, int(s))


def load_rgba(rel):
    return Image.open(os.path.join(ASSETS_DIR, rel)).convert("RGBA")


def draw_centered(d, cx, cy, txt, font, fill):
    bb = d.textbbox((0, 0), txt, font=font)
    d.text((cx - (bb[2] - bb[0]) / 2 - bb[0], cy - (bb[3] - bb[1]) / 2 - bb[1]), txt, font=font, fill=fill)


def draw_wrapped_center(d, cx, y, txt, font, fill, max_w, gap=10):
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


def make_scene_card(bg_rel, tag, headline, subline, sprites=None, accent=AMBER, caption=None):
    im = Image.new("RGBA", (W, H), (10, 15, 24, 255))
    bg = load_rgba(bg_rel).resize((W, H), Image.Resampling.LANCZOS)
    bg = ImageEnhance.Brightness(bg.convert("RGB")).enhance(0.28).convert("RGBA")
    im.alpha_composite(bg, (0, 0))
    d = ImageDraw.Draw(im, "RGBA")

    # Top hazard bar
    d.rectangle([0, 0, W, 12], fill=(15, 23, 42, 255))
    for xx in range(0, W, 64):
        d.rectangle([xx, 0, min(W, xx + 32), 12], fill=(217, 119, 6, 235))

    box_bot = H - 140 if caption else H - 90
    d.rounded_rectangle([100, 70, W - 100, box_bot], radius=24, fill=(12, 18, 30, 230), outline=accent, width=4)

    if tag:
        d.rounded_rectangle([W // 2 - 310, 105, W // 2 + 310, 158], radius=12, fill=(30, 41, 59, 240), outline=accent, width=2)
        draw_centered(d, W // 2, 131, tag, fnt(FONT_MONO, 24), accent)

    if sprites:
        n = len(sprites)
        slot_w = min(330, (W - 320) // n)
        start_x = (W - slot_w * n) // 2
        for i, sp in enumerate(sprites):
            img_sp = Image.open(sp).convert("RGBA") if os.path.isabs(sp) else load_rgba(sp)
            paste_fit(im, img_sp, start_x + i * slot_w + 14, 190, slot_w - 28, 310)
        d = ImageDraw.Draw(im, "RGBA")
        hy = 535
    else:
        hy = 290

    end_y = draw_wrapped_center(d, W // 2, hy, headline, fnt(FONT_BOLD, 68 if not sprites else 58), WHITE, W - 300, gap=14)
    if subline:
        draw_wrapped_center(d, W // 2, end_y + 22, subline, fnt(FONT_REG, 34), MUTED, W - 340, gap=10)

    if caption:
        bar_h = 114
        d.rectangle([0, H - bar_h, W, H], fill=(8, 12, 20, 245))
        d.line([(0, H - bar_h), (W, H - bar_h)], fill=accent, width=3)
        draw_wrapped_center(d, W // 2, H - bar_h + 18, caption, fnt(FONT_BOLD, 27), WHITE, W - 140, gap=8)

    return im.convert("RGB")


def slide_with_caption(slide_name, chapter, caption, accent=AMBER):
    im = Image.open(os.path.join(SLIDES_DIR, f"{slide_name}.png")).convert("RGBA")
    d = ImageDraw.Draw(im, "RGBA")
    if chapter:
        d.rounded_rectangle([W - 560, 22, W - 46, 74], radius=10, fill=(15, 23, 42, 238), outline=accent, width=2)
        draw_centered(d, W - 303, 48, chapter, fnt(FONT_MONO, 22), accent)
    bar_h = 114
    d.rectangle([0, H - bar_h, W, H], fill=(8, 12, 20, 245))
    d.line([(0, H - bar_h), (W, H - bar_h)], fill=accent, width=3)
    draw_wrapped_center(d, W // 2, H - bar_h + 18, caption, fnt(FONT_BOLD, 27), WHITE, W - 140, gap=8)
    return im.convert("RGB")


def make_board_zoom_card(crop_y_frac, tag, title, bullets, caption, accent=AMBER):
    """Focused close-up of a specific zone of the real A3 board map + right-side callout panel."""
    im = Image.new("RGBA", (W, H), (10, 15, 24, 255))
    d = ImageDraw.Draw(im, "RGBA")
    d.rectangle([0, 0, W, 12], fill=(15, 23, 42, 255))
    for xx in range(0, W, 64):
        d.rectangle([xx, 0, min(W, xx + 32), 12], fill=(217, 119, 6, 235))

    board = Image.open(os.path.join(MAPS_DIR, "Карта_A3_Чистая_300dpi.png")).convert("RGBA")
    bw, bh = board.size
    crop_h = int(bh * 0.42)
    y0 = int((bh - crop_h) * crop_y_frac)
    cropped = board.crop((int(bw * 0.14), y0, int(bw * 0.86), y0 + crop_h))
    d.rounded_rectangle([64, 52, 870, H - 145], radius=18, fill=(15, 23, 42, 255), outline=accent, width=4)
    paste_fit(im, cropped, 78, 66, 778, H - 225)

    d = ImageDraw.Draw(im, "RGBA")
    d.rounded_rectangle([910, 52, W - 64, H - 145], radius=20, fill=(18, 26, 42, 242), outline=accent, width=3)
    d.rounded_rectangle([950, 88, 1460, 138], radius=10, fill=(30, 41, 59, 240), outline=accent, width=2)
    draw_centered(d, 1205, 113, tag, fnt(FONT_MONO, 22), accent)
    d.text((950, 165), title, font=fnt(FONT_BOLD, 48), fill=WHITE)

    by = 255
    for b_txt in bullets:
        d.ellipse([956, by + 13, 968, by + 25], fill=accent)
        words = b_txt.split(" ")
        lines, cur = [], ""
        for w in words:
            t = (cur + " " + w).strip()
            if d.textbbox((0, 0), t, font=fnt(FONT_REG, 30))[2] <= (W - 64 - 1015) or not cur:
                cur = t
            else:
                lines.append(cur)
                cur = w
        if cur:
            lines.append(cur)
        for ln in lines:
            d.text((986, by), ln, font=fnt(FONT_REG, 30), fill=MUTED)
            by += 42
        by += 20

    bar_h = 114
    d.rectangle([0, H - bar_h, W, H], fill=(8, 12, 20, 245))
    d.line([(0, H - bar_h), (W, H - bar_h)], fill=accent, width=3)
    draw_wrapped_center(d, W // 2, H - bar_h + 18, caption, fnt(FONT_BOLD, 27), WHITE, W - 140, gap=8)
    return im.convert("RGB")


def get_audio_dur(path):
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        text=True,
    ).strip()
    return float(out)


def synth_voice(text, out_wav, tempo=1.10):
    """Synthesize Russian voiceover via gTTS and speed up slightly for lively pacing."""
    raw_mp3 = out_wav + ".raw.mp3"
    gTTS(text=text, lang="ru").save(raw_mp3)
    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", raw_mp3,
            "-af", f"atempo={tempo},aresample=44100,apad=pad_dur=0.45",
            "-ac", "2", "-ar", "44100",
            out_wav,
        ],
        check=True,
    )
    os.remove(raw_mp3)
    return get_audio_dur(out_wav)


def render_voiced_video(segments, out_mp4, tempo=1.10, bgm_vol=0.13):
    """
    segments: list of (PIL.Image RGB, voiceover_text, optional_sfx_rel)
    Generates voiced segments with smooth fade-in/out between clips, mixes ducked BGM + SFX.
    """
    tmp = tempfile.mkdtemp(prefix="sektor20_v_")
    try:
        clip_paths = []
        total_dur = 0.0
        for idx, seg in enumerate(segments):
            img, voice_text = seg[0], seg[1]
            sfx_rel = seg[2] if len(seg) > 2 else None

            img_p = os.path.join(tmp, f"img_{idx:03d}.png")
            wav_p = os.path.join(tmp, f"vox_{idx:03d}.wav")
            clip_p = os.path.join(tmp, f"clip_{idx:03d}.mp4")

            img.save(img_p)
            dur = synth_voice(voice_text, wav_p, tempo=tempo)
            total_dur += dur

            # Render individual segment with subtle fade in/out (0.25s) so transitions feel crisp & dynamic
            fade_out = max(0.1, dur - 0.28)
            vf = f"fps=24,format=yuv420p,fade=t=in:st=0:d=0.25,fade=t=out:st={fade_out:.2f}:d=0.25"

            if sfx_rel and os.path.exists(os.path.join(ASSETS_DIR, sfx_rel)):
                sfx_p = os.path.join(ASSETS_DIR, sfx_rel)
                cmd = [
                    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-loop", "1", "-t", f"{dur:.3f}", "-i", img_p,
                    "-i", wav_p,
                    "-i", sfx_p,
                    "-filter_complex", f"[2:a]volume=0.22,aresample=44100[sfx];[1:a][sfx]amix=inputs=2:duration=first:dropout_transition=0[aout]",
                    "-map", "0:v", "-map", "[aout]",
                    "-vf", vf,
                    "-c:v", "libx264", "-preset", "fast", "-crf", "24",
                    "-c:a", "aac", "-b:a", "128k",
                    "-shortest", clip_p,
                ]
            else:
                cmd = [
                    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-loop", "1", "-t", f"{dur:.3f}", "-i", img_p,
                    "-i", wav_p,
                    "-map", "0:v", "-map", "1:a",
                    "-vf", vf,
                    "-c:v", "libx264", "-preset", "fast", "-crf", "24",
                    "-c:a", "aac", "-b:a", "128k",
                    "-shortest", clip_p,
                ]
            subprocess.run(cmd, check=True)
            clip_paths.append(clip_p)

        # Concatenate all voiced clips
        list_p = os.path.join(tmp, "concat.txt")
        with open(list_p, "w", encoding="utf-8") as f:
            for cp in clip_paths:
                f.write(f"file '{cp}'\n")
        merged_p = os.path.join(tmp, "merged.mp4")
        subprocess.run(
            ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list_p, "-c", "copy", merged_p],
            check=True,
        )

        # Mix ducked background music under the voiceover
        actual_dur = get_audio_dur(merged_p)
        fade_bgm_out = max(0.5, actual_dur - 2.0)
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", merged_p,
                "-stream_loop", "-1", "-i", BGM_PATH,
                "-filter_complex",
                f"[1:a]atrim=0:{actual_dur:.2f},volume={bgm_vol},afade=t=in:st=0:d=1.0,afade=t=out:st={fade_bgm_out:.2f}:d=1.8[bgm];"
                f"[0:a]volume=1.18[vox];"
                f"[vox][bgm]amix=inputs=2:duration=first:normalize=0[aout]",
                "-map", "0:v", "-map", "[aout]",
                "-c:v", "copy",
                "-c:a", "aac", "-b:a", "160k",
                "-movflags", "+faststart",
                out_mp4,
            ],
            check=True,
        )
        sz_mb = os.path.getsize(out_mp4) / (1024 * 1024)
        print(f"Saved {out_mp4} ({actual_dur:.1f}s, {sz_mb:.2f} MB)")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def build_teaser():
    """Video 1: Dynamic ~45-second voiced teaser trailer (strictly 30–60 sec)."""
    board_full = os.path.join(MAPS_DIR, "Карта_A3_Полная_300dpi.png")
    segments = [
        (make_scene_card("backgrounds/bg_sector_silo.png", "КОМАНДА «ПЕРИФЕРИЯ»",
                         "ВЫ ЗАСТРЯЛИ НА ВРАЖДЕБНОЙ ПЛАНЕТЕ",
                         "До ракетной Шахты — 20 клеток. Впереди 3 Обрыва. Сзади идёт Рой.",
                         caption="До ракетной Шахты — 20 клеток, впереди 3 Обрыва, а сзади уже идёт Рой."),
         "Вы застряли на враждебной планете. До ракетной шахты двадцать клеток, впереди три обрыва, а сзади уже идёт рой.",
         "audio/sfx_alarm.wav"),

        (make_scene_card("backgrounds/bg_sector_foundry.png", "НАСТОЛЬНАЯ ИГРА • 2 ПРОТИВ 1",
                         "СЕКТОР 20",
                         "Асимметричное выживание по мотивам Factorio • 3 игрока • 25 минут",
                         sprites=["sprites/base_crawler.png"],
                         caption="«Сектор 20» — асимметричное выживание 2 против 1 на 25 минут."),
         "Сектор двадцать — быстрая настольная игра на выживание два против одного по мотивам Факторио.",
         "audio/sfx_move.wav"),

        (make_scene_card("backgrounds/bg_sector_quarry.png", "ИНЖЕНЕРЫ (2 ИГРОКА)",
                         "ОБЩАЯ БАЗА И ОБЩИЙ БЮДЖЕТ",
                         "Логист тянет завод вверх • Защитник ставит Турели и Мины",
                         sprites=["sprites/engineer_1.png", "sprites/turret.png", "sprites/mine.png", "sprites/engineer_2.png"],
                         accent=CYAN,
                         caption="Логист и Защитник делят общую Базу и бюджет Деталей."),
         "Двое инженеров — Логист и Защитник — делят общую базу и бюджет деталей. Один чинит обрывы, второй держит оборону.",
         "audio/sfx_turret.wav"),

        (make_scene_card("backgrounds/bg_sector_chem.png", "ПОВЕЛИТЕЛЬ РОЯ (1 ИГРОК)",
                         "КУСАКИ, ПЛЕВАКИ И БЕГЕМОТЫ",
                         "Чем ближе Шахта, тем злее Рой: от +2 до +6 Биомассы за ход!",
                         sprites=["sprites/swarm.png", "sprites/swarm_acid.png", "sprites/swarm_brute.png"],
                         accent=PURPLE,
                         caption="Против них — Повелитель Роя с волнами жуков и «Рывком Роя»."),
         "Против них — Повелитель Роя. Чем ближе база к шахте, тем больше биомассы он получает и тем жестче волны жуков.",
         "audio/sfx_swarm.wav"),

        (make_scene_card("backgrounds/bg_sector_reactor.png", "НОЛЬ ФИДДЛИНГА",
                         "1 ПОЛЕ, 1 КУБИК D6 И ЛИНЕЙКА «ЗОНА БАЗЫ»",
                         "Минимум расчётов — максимум тактического напряжения!",
                         sprites=[board_full],
                         accent=GREEN,
                         caption="Успеете заправить Ракету 4/4 до 29-го раунда — или Рой сбросит вас?"),
         "Всего один кубик и удобная линейка зоны базы. Успеете заправить ракету до двадцать девятого раунда, или рой сбросит вас вниз?",
         "audio/sfx_explosion.wav"),

        (make_scene_card("backgrounds/bg_sector_silo.png", "РЕДАКЦИЯ 8.7 • КОМАНДА «ПЕРИФЕРИЯ»",
                         "СЕКТОР 20 — ГОТОВО К ИГРЕ!",
                         "PnP (A3 и 2×A4) • PDF-правила • Цифровой прототип",
                         sprites=["sprites/engineer_1.png", "sprites/base_crawler.png", "sprites/swarm_brute.png"],
                         accent=AMBER,
                         caption="«Сектор 20» от команды «Периферия» — распечатай и играй!"),
         "Сектор двадцать от команды Периферия. Готовый комплект для печати и цифровой прототип!",
         "audio/sfx_launch.wav"),
    ]
    render_voiced_video(segments, os.path.join(OUT_DIR, "01_Тизер_Сектор_20_45сек.mp4"), tempo=1.12, bgm_vol=0.16)


def build_long_overview():
    """
    Video 2: Dynamic ~5m 20s voiced overview & rules video (strictly 5–7 min, 3-part structure from Встреча №3).
    24 fast-paced scenes (~12–15 sec each) with real board close-ups, slides, voiceover, and SFX!
    """
    segments = [
        # ==================== PART 1: INTRO, USP, REFERENCES (~1 min) ====================
        (slide_with_caption("01_Титул", "БЛОК 1/3 • ПРЕДСТАВЛЕНИЕ",
                            "Команда «Периферия» (Артём, Фёдор, Максим) представляет настольную игру «Сектор 20»."),
         "Всем привет! Мы команда Периферия — Артём, Фёдор и Максим. Сегодня покажем нашу настольную игру Сектор двадцать — асимметричное выживание два против одного для трёх игроков на двадцать тридцать минут.",
         "audio/sfx_click.wav"),

        (slide_with_caption("02_Концепт", "БЛОК 1/3 • ИДЕЯ И ЦЕЛИ",
                            "Инженеры прорываются к Шахте (кл. 20) для запуска Ракеты • Рой атакует с тыла.", CYAN),
         "Мы вдохновлялись атмосферой Факторио, но убрали весь тяжёлый фиддлинг. Двое инженеров — Логист и Защитник — ведут общую мобильную базу от второй клетки до ракетной шахты на двадцатой клетке. Их цель — удержать мощность четыре и выше и заправить ракету четыре из четырёх не позже двадцать девятого раунда.",
         None),

        (slide_with_caption("02_Концепт", "БЛОК 1/3 • ЦЕЛЬ РОЯ",
                            "Повелитель Роя побеждает, если откатит Базу ниже кл. 0 ИЛИ продержится 29 раундов.", PURPLE),
         "Третий игрок — Повелитель Роя — играет против них один. Его цель — пробить турели, обнулить мощность завода и откатить базу ниже нулевой клетки. Либо просто затянуть партию и продержаться все двадцать девять раундов.",
         None),

        (slide_with_caption("03_УТП_и_Референсы", "БЛОК 1/3 • УТП И РЕФЕРЕНСЫ",
                            "Главные отличия от «Чужой планеты», «Пандемии» и «Ярости Дракулы».", AMBER),
         "Наши главные референсы — Чужая планета, Пандемия и Ярость Дракулы. Но в отличие от них, у нас нет скрытых записей и долгих партий на два часа. Вся игра живёт на одной вертикальной дорожке, с одним кубиком и общим бюджетом деталей, который постоянно заставляет инженеров договариваться.",
         None),

        # ==================== PART 2: COMPONENTS, SETUP, TURN LOOP, CHOICES (~3.5 min) ====================
        (slide_with_caption("06_Поле_и_Компоненты", "БЛОК 2/3 • КОМПОНЕНТЫ",
                            "Компактный набор: 1 поле (A3 или 2×A4), линейка «Зона Базы», 3 Обрыва, фишки и 1 кубик D6.", GREEN),
         "Перейдём к тому, как устроена игра. В комплекте одно поле на две дорожки от нуля до двадцати — мы сделали печатный вариант на один лист А три и крупный складной на два листа А четыре. Плюс линейка зоны базы, три полоски обрывов, фишка базы, три турели, четыре мины, четырнадцать жуков, двадцать пять деталей и один обычный кубик.",
         "audio/sfx_part.wav"),

        (make_board_zoom_card(0.95, "БЛОК 2/3 • СТАРТОВАЯ РАСКЛАДКА", "Подготовка за 1 минуту", [
            "Таймер раундов на 1/29, Заправка Ракеты на 0/4.",
            "3 полоски Обрывов: кл. 7 (3 Дет.), кл. 12 (4 Дет.), кл. 17 (4 Дет.).",
            "Инженеры: База на кл. 2, Мощность 2, общие Детали — 2.",
            "Повелитель Роя: Биомасса на 2. Линейка «Зона Базы» сбоку от Базы!",
        ], "Подготовка занимает меньше минуты — и сразу можно начинать первый раунд.", CYAN),
         "Стартовая раскладка занимает минуту. Таймер ставим на единицу, заправку на ноль, кладём три обрыва на седьмую, двенадцатую и семнадцатую клетки. База стартует на второй клетке с мощностью два и двумя общими деталями. У Роя на старте две биомассы. Сбоку прикладываем линейку зоны базы.",
         None),

        (make_board_zoom_card(0.60, "БЛОК 2/3 • ЛИНЕЙКА «ЗОНА БАЗЫ»", "Никаких сложных подсчётов", [
            "Верх линейки — клетка Базы (обе дорожки).",
            "3 клетки под Базой — Зона Базы (дальность Мин и Плевак).",
            "4-я клетка под Базой — Точка выпуска новых жуков.",
            "Выстрел Защитника бьёт по всей линейке (до 4 клеток под Базой)!",
        ], "Линейка едет вместе с Базой — игроки сразу видят все зоны без математики.", AMBER),
         "Линейка зоны базы полностью убирает фиддлинг. Верхний блок совпадает с базой. Три клетки под ней — зона базы, куда ставятся мины и откуда стреляют плеваки. Четвёртая клетка — точка выпуска новых жуков. А выстрел защитника достаёт по всей длине линейки.",
         None),

        (slide_with_caption("05_Асимметрия_Ролей", "БЛОК 2/3 • ТРИ РОЛИ",
                            "Логист (производство и путь) → Защитник (оборона) → Повелитель Роя (волны жуков).", AMBER),
         "Каждый раунд состоит из трёх последовательных ходов. Первым ходит Логист, вторым — Защитник, и третьим — Повелитель Роя. После этого проверяется победа инженеров и сдвигается таймер раундов.",
         None),

        (slide_with_caption("07_Цикл_Раунда", "БЛОК 2/3 • ХОД 1: ЛОГИСТ",
                            "Шаг 1: бросок D6 → 1 Дет. (в Шахте 3 Дет.) + бонус +1 Дет., если D6 ≤ Мощности.", AMBER),
         "Ход Логиста начинается с броска кубика. Он всегда получает одну деталь, а в шахте три. И если на кубике выпало меньше или равно текущей мощности завода, команда берёт ещё одну бонусную деталь. Поэтому качать мощность выгодно с самого старта.",
         "audio/sfx_dice.wav"),

        (make_board_zoom_card(0.45, "БЛОК 2/3 • ДЕЙСТВИЯ ЛОГИСТА", "Ровно ОДНО действие из пяти", [
            "Ехать: +1 кл. бесплатно или +2 кл. за 1 Дет. (СТОП перед Обрывом).",
            "Завод: Мощность +1 (ур. 1–3 бесплатно, ур. 4–6 за 1 Дет.).",
            "Разборка: стоять (+1 Дет.) или −1 кл. назад (+2 Дет.).",
            "Обрыв (кл. 6/11/16): вложите Детали — оплатили, сразу шаг на него!",
            "Ракета (в Шахте при Мощности 4+): 1 Дет. → Заправка +1 (нужно 4/4).",
        ], "Логист выбирает темп: пробивать Обрыв, качать Мощность или спасать бюджет Разборкой.", AMBER),
         "После дохода Логист выбирает ровно одно действие из пяти. Можно ехать вверх, качать завод, разобрать часть базы ради экстренных деталей, оплатить обрыв и сразу шагнуть на него, или в шахте заправить ракету на одно деление.",
         "audio/sfx_move.wav"),

        (slide_with_caption("07_Цикл_Раунда", "БЛОК 2/3 • ХОД 2: ЗАЩИТНИК",
                            "Покупки за общие Детали (Турели 1Д, Мины 1Д) + 1 бесплатное действие (Выстрел или Сапёр).", CYAN),
         "Вторым ходит Защитник, и он тратит те же самые общие детали. Сначала он может купить сколько угодно турелей на базу — максимум три, каждая гасит один урон — и мин в зону базы, максимум четыре на поле. Мина при взрыве наносит один урон всем жукам на клетке.",
         "audio/sfx_turret.wav"),

        (make_board_zoom_card(0.30, "БЛОК 2/3 • ВЫСТРЕЛ И САПЁР", "Бесплатное действие Защитника", [
            "Выстрел (0 Дет.): −1 HP любому жуку на всей линейке (База, Зона, Точка выпуска).",
            "Сапёр (0 Дет.): переставить 1 Мину в Зоне Базы.",
            "Если в Зоне Базы сейчас 0 мин — Сапёр ставит новую Мину БЕСПЛАТНО!",
        ], "Защитник выбирает: добить опасного жука Выстрелом или выставить бесплатную Мину.", CYAN),
         "Затем Защитник делает одно бесплатное базовое действие: либо стреляет на один урон по любому жуку в пределах линейки, либо действием Сапёр переставляет мину — а если мин в зоне базы нет, вообще ставит новую бесплатно.",
         None),

        (make_scene_card("backgrounds/bg_sector_chem.png", "БЛОК 2/3 • ХОД 3: ПОВЕЛИТЕЛЬ РОЯ",
                         "ДОХОД БИОМАССЫ И ТРИ ВИДА ЖУКОВ",
                         "Кусака (2 Био, шаг +3, 1 урон)  •  Плевака (4 Био, шаг +2, стреляет со след. хода)  •  Бегемот (5 Био, 2 HP, 2 урона)",
                         sprites=["sprites/swarm.png", "sprites/swarm_acid.png", "sprites/swarm_brute.png"],
                         accent=PURPLE,
                         caption="До 2 жуков за ход в Точку выпуска (лимит фишек: 8 Кусак, 3 Плеваки, 3 Бегемота)."),
         "Третьим ходит Повелитель Роя. Сначала он берёт биомассу по позиции базы — от двух внизу до шести в шахте, максимум девять в запасе. Затем выпускает до двух жуков в точку выпуска: дешёвого кусаку за два, дальнобойную плеваку за четыре — она стреляет со следующего хода — или мощного бегемота за пять с двумя жизнями.",
         "audio/sfx_swarm.wav"),

        (slide_with_caption("07_Цикл_Раунда", "БЛОК 2/3 • ДВИЖЕНИЕ, РЫВОК И УРОН",
                            "Жуки шагают вверх • «Рывок Роя» (3 Био): +1 шаг ВСЕМ • Урон: Турель → Мощность → откат −1 кл.", RED),
         "Новые жуки двигаются сразу в этот же ход. За три биомассы Рой может один раз за ход объявить Рывок Роя — и все жуки делают дополнительный шаг вверх. Затем идёт атака: сначала стреляют плеваки, потом бьют жуки на базе. Каждый урон сперва сжигает турель, потом снижает мощность, а при нулевой мощности откатывает базу на клетку назад.",
         "audio/sfx_explosion.wav"),

        (slide_with_caption("08_Ключевые_Выборы", "БЛОК 2/3 • ЗНАЧИМЫЕ ВЫБОРЫ",
                            "Нет «очевидно лучшего» хода: риск vs безопасность, темп vs экономика.", AMBER),
         "Главное достоинство игры — постоянные неравнозначные выборы. Логист решает, прорваться ли через обрыв сейчас, усилив доход Роя, или поднять мощность. Защитник выбирает между надёжной турелью и миной по площади. А Рой решает, давить ли кусаками каждый ход или накопить на бегемота, который переживёт мину и расчистит дорогу.",
         None),

        # ==================== PART 3: FUN, ESCALATION, BALANCE, PROTOTYPE (~1 min 15 sec) ====================
        (slide_with_caption("04_Аудитория_и_Фан", "БЛОК 3/3 • ОСНОВНОЙ ФАН",
                            "Живые споры за общий банк Деталей, давление таймера и азарт Повелителя Роя.", CYAN),
         "Почему в Сектор двадцать действительно интересно играть? Инженеры постоянно спорят над общим бюджетом деталей — здесь нет альфа-игрока, потому что роли жёстко разделены. А игрок за Рой получает кайф настоящего босса, планируя волны и подлавливая команду на ошибках.",
         None),

        (slide_with_caption("09_Эскалация_и_Ритм", "БЛОК 3/3 • ЭСКАЛАЦИЯ И ДРАМА",
                            "4 зоны Биомассы (+2 → +3 → +4 → +6) и финал в Шахте кл. 20 под максимальным штурмом!", RED),
         "В игру встроен естественный анти-снежный ком: чем выше поднимается база, тем больше биомассы получает Рой. В шахте на двадцатой клетке инженерам нужно выстоять четыре раунда заправки при мощности четыре плюс под максимальным штурмом по шесть биомассы за ход. Почти каждая партия решается на последних раундах.",
         "audio/sfx_alarm.wav"),

        (make_board_zoom_card(0.05, "БЛОК 3/3 • ТЕСТЫ И БАЛАНС 8.7", "Проверено на людях и симуляции", [
            "На тестах 8.6 выявили спам Плеваками и баг дальности при движении Базы.",
            "В редакции 8.7: Плевака 4 Био (не стреляет в ход выпуска) + Выстрел на всю линейку.",
            "Симуляция 500 партий: 58.8% / 41.2% (новички) и 57.6% / 42.4% (сильные).",
            "Есть хардкор-режим на 26 раундов для опытных компаний!",
        ], "Баланс редакции 8.7 выверен и для новичков, и для опытных игроков.", GREEN),
         "После живых тестов мы поправили баланс в редакции восемь точка семь: закрыли спам плеваками, расширили выстрел на всю линейку и проверили это сотнями симуляций. В итоге и новички, и опытные игроки играют примерно пятьдесят на пятьдесят, а финал стабильно приходит на двадцать пятый двадцать седьмой раунд.",
         None),

        (slide_with_caption("10_Прототип_и_Команда", "БЛОК 3/3 • ГОТОВО К ЗАЩИТЕ",
                            "Сектор 20 • Команда «Периферия» — PnP (A3 и 2×A4), PDF-правила и цифровой прототип!", AMBER),
         "У нас уже полностью готов комплект для печати в трёхстах дипиай — поля А три и два А четыре, вырезные памятки, иллюстрированные правила и цифровой прототип в браузере. Спасибо за внимание! Мы команда Периферия и готовы сыграть с вами живую демо-партию.",
         "audio/sfx_launch.wav"),
    ]
    render_voiced_video(segments, os.path.join(OUT_DIR, "02_Обзор_и_Правила_Сектор_20_5мин.mp4"), tempo=1.10, bgm_vol=0.12)


def build_live_teaser(src_video):
    """Подгоняет живой геймплейный исходник под 58 сек (1.13x) и перекрывает старый заголовок на «⚙ СЕКТОР 20»."""
    tmp = tempfile.mkdtemp(prefix="sektor20_live_")
    try:
        patch_png = os.path.join(tmp, "hud_patch.png")
        patch = Image.new("RGBA", (220, 28), (26, 30, 32, 255))
        d = ImageDraw.Draw(patch)
        d.text((8, 4), "⚙ СЕКТОР 20", font=fnt(FONT_BOLD, 17), fill=AMBER)
        patch.save(patch_png)

        out_mp4 = os.path.join(OUT_DIR, "01_Тизер_Сектор_20_58сек.mp4")
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-t", "65.2", "-i", src_video,
                "-i", patch_png,
                "-filter_complex",
                "[0:v]setpts=PTS/1.13[vfast];"
                "[vfast][1:v]overlay=4:79:enable='between(t,0,34.7)+between(t,47.4,60)'[vout];"
                "[0:a]atempo=1.13[aout]",
                "-map", "[vout]", "-map", "[aout]",
                "-c:v", "libx264", "-preset", "fast", "-crf", "23", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "160k",
                "-movflags", "+faststart",
                out_mp4,
            ],
            check=True,
        )
        print(f"Saved {out_mp4} ({get_audio_dur(out_mp4):.1f}s)")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    import sys
    if len(sys.argv) >= 3 and sys.argv[1] == "--live-teaser":
        build_live_teaser(sys.argv[2])
    elif "--all" in sys.argv:
        build_teaser()
        build_long_overview()
    else:
        build_long_overview()
    print("VIDEOS DONE!")
