#!/usr/bin/env python3
"""
Единый скрипт пересборки всех печатных и презентационных материалов «Сектор 20».
Запуск из любой директории:
    python3 Скрипты/build_all.py
"""

import os
import shutil
import subprocess
import sys

TOOLS_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(TOOLS_DIR)
MAPS_DIR = os.path.join(REPO_ROOT, "Карта-для-печати")
PNP_DIR = os.path.join(REPO_ROOT, "PnP-и-Правила")


def run_step(script_name):
    path = os.path.join(TOOLS_DIR, script_name)
    print(f"\n=== Запуск {script_name} ===")
    subprocess.run([sys.executable, path], check=True)


def sync_pnp_pdfs():
    print("\n=== Синхронизация PDF-полей в PnP-и-Правила/ ===")
    copies = [
        ("Карта_A3_Полная.pdf", "Поле_A3_Полное.pdf"),
        ("Карта_2xA4_Крупная.pdf", "Поле_2xA4_Крупное.pdf"),
        ("Компоненты_PnP_A4.pdf", "Компоненты_PnP_A4.pdf"),
    ]
    os.makedirs(PNP_DIR, exist_ok=True)
    for src_name, dst_name in copies:
        shutil.copy2(os.path.join(MAPS_DIR, src_name), os.path.join(PNP_DIR, dst_name))
        print(f"  {src_name} -> PnP-и-Правила/{dst_name}")


if __name__ == "__main__":
    # 1. Сначала карты (их превью использует питч-презентация и папка PnP)
    run_step("generate_maps.py")
    sync_pnp_pdfs()
    # 2. Правила и памятки ролей (PDF)
    run_step("generate_rules_pdf.py")
    # 3. Питч-презентация (10 слайдов PDF + PNG)
    run_step("generate_pitch.py")
    # 4. Отчёт о тестировании (1 стр. A4 PDF)
    run_step("generate_report_pdf.py")
    print("\nГотово! Все материалы «Сектор 20» успешно пересобраны.")
