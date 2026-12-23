#!/usr/bin/env python3
"""
Сборщик готовой папки для публикации на Google Диске (вне репозитория).
Собирает 5 пронумерованных папок (только .pdf и .mp4) 1-в-1 под 5 колонок таблицы сдачи курса:
  1_Видео/
  2_Питч-презентация/
  3_PnP_и_Правила/
  4_Отчет_о_тестировании/
  5_Дневники_разработки/   (автоматически рендерит 1-страничные A4 PDF из .md!)

Запуск:
    python3 Скрипты/build_gdrive_package.py
    python3 Скрипты/build_gdrive_package.py --out /путь/к/папке
"""

import os
import shutil
import sys
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUT = os.path.join(os.path.dirname(REPO_ROOT), "Для_Google_Диска_Сектор_20")
ASSETS = os.path.join(REPO_ROOT, "Сектор-20_цифровая", "assets")

FONT_BOLD = os.path.join(ASSETS, "fonts", "DejaVuSansCondensed-Bold.ttf")
FONT_REG = os.path.join(ASSETS, "fonts", "DejaVuSans.ttf")
FONT_MONO = os.path.join(ASSETS, "fonts", "DejaVuSansMono-Bold.ttf")

DPI = 300
MM = DPI / 25.4
W, H = int(round(210 * MM)), int(round(297 * MM))
MARGIN = 180
CW = W - 2 * MARGIN


def fnt(p, s):
    return ImageFont.truetype(p, int(s))


def draw_wrapped(d, x, y, txt, font, fill, max_w, gap=14):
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


def render_diary_pdf(md_path, out_pdf, name, role):
    raw = open(md_path, encoding="utf-8").read()
    paras = [p.strip() for p in raw.split("\n\n")[1:] if p.strip()]
    body_len = len("\n\n".join(paras))

    im = Image.new("RGBA", (W, H), (250, 251, 253, 255))
    d = ImageDraw.Draw(im, "RGBA")

    d.rectangle([0, 0, W, 290], fill=(15, 23, 42, 255))
    for xx in range(0, W, 64):
        d.rectangle([xx, 276, min(W, xx + 32), 290], fill=(245, 158, 11, 255))
    d.text((MARGIN, 48), f"ДНЕВНИК РАЗРАБОТКИ — {name.upper()}", font=fnt(FONT_BOLD, 66), fill=(251, 191, 36, 255))
    d.text((MARGIN, 140), "Настольная игра «Сектор 20»  •  Команда «Периферия»", font=fnt(FONT_BOLD, 34), fill=(226, 232, 240, 255))
    d.text((MARGIN, 196), f"Роль: {role}", font=fnt(FONT_REG, 27), fill=(148, 163, 184, 255))

    y = 370
    for p in paras:
        y = draw_wrapped(d, MARGIN, y, p, fnt(FONT_REG, 36), (15, 23, 42, 255), CW, gap=16) + 46

    d.line([(MARGIN, H - 120), (W - MARGIN, H - 120)], fill=(148, 163, 184, 255), width=2)
    d.text((MARGIN, H - 92), f"Команда «Периферия»  •  Настольная игра «Сектор 20»  •  Объём: {body_len} символов", font=fnt(FONT_REG, 25), fill=(71, 85, 105, 255))
    d.text((W - MARGIN - 160, H - 92), "Стр. 1 / 1", font=fnt(FONT_MONO, 25), fill=(15, 23, 42, 255))

    im.convert("RGB").save(out_pdf, "PDF", resolution=float(DPI))
    print(f"  PDF дневник: {os.path.basename(out_pdf)} ({body_len} символов)")


def build_package(out_dir=DEFAULT_OUT):
    if os.path.exists(out_dir):
        shutil.rmtree(out_dir)

    dirs = {
        "1": os.path.join(out_dir, "1_Видео"),
        "2": os.path.join(out_dir, "2_Питч-презентация"),
        "3": os.path.join(out_dir, "3_PnP_и_Правила"),
        "4": os.path.join(out_dir, "4_Отчет_о_тестировании"),
        "5": os.path.join(out_dir, "5_Дневники_разработки"),
    }
    for d in dirs.values():
        os.makedirs(d, exist_ok=True)

    # 1. Видео (.mp4)
    vid_src = os.path.join(REPO_ROOT, "Видео")
    for fn in sorted(os.listdir(vid_src)):
        if fn.endswith(".mp4"):
            shutil.copy2(os.path.join(vid_src, fn), os.path.join(dirs["1"], fn))

    # 2. Питч-презентация (.pdf)
    shutil.copy2(os.path.join(REPO_ROOT, "Питч-презентация", "Питч_Сектор_20.pdf"),
                 os.path.join(dirs["2"], "Питч_Сектор_20.pdf"))

    # 3. PnP и правила (.pdf)
    pnp_src = os.path.join(REPO_ROOT, "PnP-и-Правила")
    for fn in sorted(os.listdir(pnp_src)):
        if fn.endswith(".pdf"):
            shutil.copy2(os.path.join(pnp_src, fn), os.path.join(dirs["3"], fn))

    # 4. Отчёт о тестировании (.pdf)
    shutil.copy2(os.path.join(REPO_ROOT, "Отчет-о-тестировании", "Отчет_о_тестировании_Сектор_20.pdf"),
                 os.path.join(dirs["4"], "Отчет_о_тестировании_Сектор_20.pdf"))

    # 5. Дневники разработки (.md -> .pdf)
    diaries = [
        ("Дневник_Артём.md", "Артём", "Механика, цифровой прототип, баланс, PnP, правила и питч-презентация"),
        ("Дневник_Фёдор.md", "Фёдор", "Идея, тесты, баланс, отчёт о тестировании, дневники и демонстратор"),
        ("Дневник_Максим.md", "Максим", "Слепой тест правил и памяток, сценарий, запись и монтаж обоих видео"),
    ]
    for md_fn, name, role in diaries:
        md_p = os.path.join(REPO_ROOT, "Дневники-разработки", md_fn)
        if os.path.exists(md_p):
            render_diary_pdf(md_p, os.path.join(dirs["5"], f"Дневник_{name}.pdf"), name, role)

    print(f"\nГотово! Пакет для Google Диска собран в: {out_dir}")


if __name__ == "__main__":
    target = DEFAULT_OUT
    if len(sys.argv) >= 3 and sys.argv[1] == "--out":
        target = os.path.abspath(sys.argv[2])
    build_package(target)
