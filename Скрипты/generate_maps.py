#!/usr/bin/env python3
"""
Generator for clean printable tabletop maps & PnP sheets for «Сектор 20» (Команда «Периферия»).
Extracts and composites authentic assets from the digital game at 300 DPI.
"""

import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

DPI = 300
MM_TO_PX = DPI / 25.4  # 11.8110236 px/mm

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME_DIR = os.path.join(REPO_ROOT, "Сектор-20_цифровая")
ASSETS_DIR = os.path.join(GAME_DIR, "assets")
OUT_DIR = os.path.join(REPO_ROOT, "Карта-для-печати")
os.makedirs(OUT_DIR, exist_ok=True)

FONT_BOLD = os.path.join(ASSETS_DIR, "fonts/DejaVuSansCondensed-Bold.ttf")
FONT_MONO = os.path.join(ASSETS_DIR, "fonts/DejaVuSansMono-Bold.ttf")
FONT_REG = os.path.join(ASSETS_DIR, "fonts/DejaVuSans.ttf")


def fnt(path, size):
    return ImageFont.truetype(path, int(round(size)))


def load_rgba(rel_path):
    return Image.open(os.path.join(ASSETS_DIR, rel_path)).convert("RGBA")


def tile_vertical_biome(img, target_w, target_h, tile_scale=1.0, brighten=1.18):
    """Tile a seamless texture horizontally & vertically to fill target_w x target_h."""
    tw = max(1, int(round(img.width * tile_scale)))
    th = max(1, int(round(img.height * tile_scale)))
    tile = img.resize((tw, th), Image.Resampling.LANCZOS)
    if brighten != 1.0:
        rgb = tile.convert("RGB")
        rgb = ImageEnhance.Brightness(rgb).enhance(brighten)
        tile = rgb.convert("RGBA")
    canvas = Image.new("RGBA", (target_w, target_h))
    for y in range(0, target_h, th):
        for x in range(0, target_w, tw):
            canvas.paste(tile, (x, y))
    return canvas


def vertical_feather_mask(w, h, top_frac=0.18, bot_frac=0.18):
    """Create a vertical gradient alpha mask for seamless biome transitions."""
    mask = Image.new("L", (1, h), 255)
    top_px = int(h * top_frac)
    bot_px = int(h * bot_frac)
    for y in range(top_px):
        val = int(255 * (y / max(1, top_px)))
        mask.putpixel((0, y), val)
    for y in range(h - bot_px, h):
        val = int(255 * ((h - 1 - y) / max(1, bot_px)))
        mask.putpixel((0, y), val)
    return mask.resize((w, h), Image.Resampling.BILINEAR)


def build_biome_background(w, h, y_cell_fn, brighten=1.22):
    """Composite the 5 authentic game biome sectors smoothly across the full canvas."""
    bg_foundry = load_rgba("backgrounds/bg_sector_foundry.png")
    bg_reactor = load_rgba("backgrounds/bg_sector_reactor.png")
    bg_chem = load_rgba("backgrounds/bg_sector_chem.png")
    bg_quarry = load_rgba("backgrounds/bg_sector_quarry.png")
    bg_silo = load_rgba("backgrounds/bg_sector_silo.png")

    # Base: Foundry on upper 65%, Reactor on lower 45%
    canvas = tile_vertical_biome(bg_foundry, w, h, tile_scale=0.9, brighten=brighten)

    # Reactor foundation (lower section)
    y_react_top = max(0, int(y_cell_fn(2) - h * 0.08))
    react_h = max(1, h - y_react_top)
    react_layer = tile_vertical_biome(bg_reactor, w, react_h, tile_scale=0.9, brighten=brighten)
    react_mask = vertical_feather_mask(w, react_h, top_frac=0.35, bot_frac=0.0)
    canvas.paste(react_layer, (0, y_react_top), react_mask)

    # Chemical sector (cells 5..12)
    y_chem_top = max(0, int(y_cell_fn(13)))
    y_chem_bot = min(h, int(y_cell_fn(4)))
    if y_chem_bot > y_chem_top + 40:
        chem_h = y_chem_bot - y_chem_top
        chem_layer = tile_vertical_biome(bg_chem, w, chem_h, tile_scale=0.9, brighten=brighten)
        chem_mask = vertical_feather_mask(w, chem_h, top_frac=0.22, bot_frac=0.22)
        canvas.paste(chem_layer, (0, y_chem_top), chem_mask)

    # Quarry canyon (cells 1..4)
    y_quarry_top = max(0, int(y_cell_fn(5)))
    y_quarry_bot = min(h, int(y_cell_fn(0) + (y_cell_fn(0) - y_cell_fn(1)) * 0.8))
    if y_quarry_bot > y_quarry_top + 40:
        qh = y_quarry_bot - y_quarry_top
        q_layer = tile_vertical_biome(bg_quarry, w, qh, tile_scale=0.9, brighten=brighten * 1.05)
        q_mask = vertical_feather_mask(w, qh, top_frac=0.24, bot_frac=0.24)
        canvas.paste(q_layer, (0, y_quarry_top), q_mask)

    # Rocket Silo blast-pad aura at cell 20
    y_silo = int(y_cell_fn(20))
    if -400 <= y_silo <= h + 200:
        silo_w = int(w * 0.72)
        silo_h = int(silo_w * 0.5)
        silo_img = bg_silo.resize((silo_w, silo_h), Image.Resampling.LANCZOS)
        silo_rgb = ImageEnhance.Brightness(silo_img.convert("RGB")).enhance(brighten * 1.05).convert("RGBA")
        # Radial/edge feather mask for silo pad
        smask = vertical_feather_mask(silo_w, silo_h, top_frac=0.18, bot_frac=0.28)
        # Also feather left/right edges
        hmask = Image.new("L", (silo_w, 1), 255)
        edge = int(silo_w * 0.18)
        for x in range(edge):
            v = int(255 * (x / max(1, edge)))
            hmask.putpixel((x, 0), v)
            hmask.putpixel((silo_w - 1 - x, 0), v)
        hmask = hmask.resize((silo_w, silo_h), Image.Resampling.BILINEAR)
        # Multiply masks
        from PIL import ImageChops
        comb_mask = ImageChops.multiply(smask, hmask)
        canvas.paste(silo_rgb, (w // 2 - silo_w // 2, y_silo - silo_h // 2), comb_mask)

    # Subtle dark atmospheric vignette for print contrast
    overlay = Image.new("RGBA", (w, h), (8, 12, 18, 42))
    canvas = Image.alpha_composite(canvas, overlay)
    return canvas


def draw_hazard_rect(draw, x1, y1, x2, y2, stripe_w=18, col_a=(15, 23, 42, 245), col_b=(217, 119, 6, 230)):
    draw.rectangle([x1, y1, x2, y2], fill=col_a)
    h = y2 - y1
    w = x2 - x1
    # Diagonal yellow/amber stripes clipped to box
    step = stripe_w * 2
    for offset in range(-h, w + h, step):
        pts = [
            (x1 + offset, y1),
            (x1 + offset + stripe_w, y1),
            (x1 + offset + stripe_w - h, y2),
            (x1 + offset - h, y2),
        ]
        # Simple horizontal scanline clip or polygon in temp image
        # Faster: horizontal stripes if narrow vertical strip, diagonal if wide bar
    if h > w * 2:
        # Vertical hazard strip: horizontal angled blocks
        for yy in range(y1, y2, stripe_w * 2):
            yy2 = min(y2, yy + stripe_w)
            draw.rectangle([x1 + 2, yy, x2 - 2, yy2], fill=col_b)
    else:
        # Horizontal hazard bar
        for xx in range(x1, x2, stripe_w * 2):
            xx2 = min(x2, xx + stripe_w)
            draw.rectangle([xx, y1 + 2, xx2, y2 - 2], fill=col_b)
    draw.rectangle([x1, y1, x2, y2], outline=(71, 85, 105, 220), width=2)


def draw_rounded_panel(draw, box, fill=(15, 23, 42, 232), outline=(100, 116, 139, 220), radius=18, width=4):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_text_centered(draw, cx, cy, text, font, fill=(248, 250, 252, 255), stroke_width=0, stroke_fill=(0, 0, 0, 255)):
    bbox = draw.textbbox((0, 0), text, font=font, stroke_width=stroke_width)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((cx - tw / 2 - bbox[0], cy - th / 2 - bbox[1]), text, font=font, fill=fill,
              stroke_width=stroke_width, stroke_fill=stroke_fill)


def draw_text_box(draw, cx, cy, text, font, text_col, bg_col, border_col=None, pad_x=14, pad_y=6, radius=8, align="center"):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    if align == "center":
        x1 = cx - tw / 2 - pad_x
    elif align == "left":
        x1 = cx
    else:
        x1 = cx - tw - pad_x * 2
    y1 = cy - th / 2 - pad_y
    x2 = x1 + tw + pad_x * 2
    y2 = y1 + th + pad_y * 2
    draw.rounded_rectangle([x1, y1, x2, y2], radius=radius, fill=bg_col, outline=border_col, width=2 if border_col else 0)
    draw.text((x1 + pad_x - bbox[0], y1 + pad_y - bbox[1]), text, font=font, fill=text_col)
    return (x1, y1, x2, y2)


def place_prop(canvas, sprite, cx, cy, target_h, flip_x=False, alpha=0.92):
    scale = target_h / sprite.height
    nw = max(1, int(round(sprite.width * scale)))
    nh = max(1, int(round(sprite.height * scale)))
    im = sprite.resize((nw, nh), Image.Resampling.LANCZOS)
    if flip_x:
        im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    if alpha < 1.0:
        r, g, b, a = im.split()
        a = a.point(lambda p: int(p * alpha))
        im = Image.merge("RGBA", (r, g, b, a))
    # Subtle drop shadow
    shadow = Image.new("RGBA", (nw + 24, nh + 24), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse([8, int(nh * 0.55), nw + 16, nh + 18], fill=(4, 7, 12, 130))
    shadow = shadow.filter(ImageFilter.GaussianBlur(8))
    canvas.alpha_composite(shadow, (int(cx - nw / 2 - 8), int(cy - nh / 2 - 4)))
    canvas.alpha_composite(im, (int(cx - nw / 2), int(cy - nh / 2)))


def draw_board_track(canvas, board_img, cx, top_y, track_w, track_h, cells_range, show_props=True, compact_labels=False):
    """
    Draw the steel embankment, pipes, board_tower slice, grid lines, cell numbers,
    biomass zones, chasm tags, and lane headers.
    cells_range: (min_cell, max_cell) inclusive, e.g. (0, 20) or (11, 20) or (0, 10).
    """
    min_c, max_c = cells_range
    # Compute raw pixel bounds in board_tower.png (240 x 1980)
    # cell 20: 0..176; cell c (0..19): 176 + (19-c)*88 .. 176 + (20-c)*88; bottom overhang 44px below cell 0
    raw_top = 0 if max_c == 20 else 176 + (19 - max_c) * 88
    raw_bot = 1980 if min_c == 0 else 176 + (20 - min_c) * 88
    raw_h = raw_bot - raw_top
    sy = track_h / raw_h
    cell_h_px = 88.0 * sy
    silo_h_px = 176.0 * sy

    def cell_bounds_y(c):
        if c == 20:
            y0 = top_y + (0 - raw_top) * sy
            y1 = top_y + (176 - raw_top) * sy
        elif c == 0:
            r0 = 176 + 19 * 88
            y0 = top_y + (r0 - raw_top) * sy
            y1 = top_y + (1980 - raw_top) * sy
        else:
            r0 = 176 + (19 - c) * 88
            r1 = r0 + 88
            y0 = top_y + (r0 - raw_top) * sy
            y1 = top_y + (r1 - raw_top) * sy
        return y0, y1

    def cell_center_y(c):
        y0, y1 = cell_bounds_y(c)
        return (y0 + y1) * 0.5

    # Flanking props if requested
    if show_props:
        p_rig = load_rgba("sprites/base_rig.png")
        p_steam = load_rgba("sprites/module_steam.png")
        p_chem = load_rgba("sprites/module_chem.png")
        p_tower = load_rgba("sprites/power_tower.png")
        prop_specs = [
            (0, -1, p_rig, 1.9, True),
            (1, 1, p_steam, 1.5, True),
            (4, -1, p_steam, 1.65, False),
            (7, 1, p_chem, 1.75, False),
            (12, 1, p_tower, 1.9, False),
            (14, -1, p_chem, 1.65, False),
            (18, -1, p_tower, 1.75, True),
            (17, 1, p_steam, 1.55, True),
            (20, -1, p_rig, 1.65, True),
            (20, 1, p_rig, 1.65, False),
        ]
        for c, side, spr, h_mult, flp in prop_specs:
            if min_c <= c <= max_c:
                px = cx + side * (track_w * 0.5 + cell_h_px * 1.45)
                py = cell_center_y(c)
                if 80 < px < canvas.width - 80 and 80 < py < canvas.height - 80:
                    place_prop(canvas, spr, px, py, cell_h_px * h_mult, flip_x=flp, alpha=0.88)

    draw = ImageDraw.Draw(canvas, "RGBA")
    half_w = track_w / 2.0
    emb_pad = max(36, int(track_w * 0.09))
    emb_top = top_y - (26 if max_c == 20 else 0)
    emb_bot = top_y + track_h + (26 if min_c == 0 else 0)

    # Drop shadow + steel embankment
    draw.rounded_rectangle(
        [cx - half_w - emb_pad - 14, emb_top - 8, cx + half_w + emb_pad + 14, emb_bot + 12],
        radius=20, fill=(3, 6, 12, 175)
    )
    draw.rounded_rectangle(
        [cx - half_w - emb_pad, emb_top, cx + half_w + emb_pad, emb_bot],
        radius=14, fill=(27, 34, 44, 245), outline=(71, 85, 105, 235), width=4
    )

    # Industrial side pipes
    pipe_l1 = cx - half_w - emb_pad - 18
    pipe_r1 = cx + half_w + emb_pad + 18
    draw.rectangle([pipe_l1 - 6, emb_top + 10, pipe_l1 + 6, emb_bot - 10], fill=(71, 85, 105, 240), outline=(15, 23, 42, 220), width=2)
    draw.rectangle([pipe_r1 - 6, emb_top + 10, pipe_r1 + 6, emb_bot - 10], fill=(51, 65, 85, 240), outline=(15, 23, 42, 220), width=2)

    # Hazard curbs at cell 0, chasms (7, 12, 17), and Silo (20)
    hazard_w = max(14, int(emb_pad * 0.42))
    for hc in [0, 7, 12, 17, 20]:
        if min_c <= hc <= max_c:
            y0, y1 = cell_bounds_y(hc)
            draw_hazard_rect(draw, int(cx - half_w - emb_pad + 4), int(y0 + 4),
                             int(cx - half_w - emb_pad + 4 + hazard_w), int(y1 - 4), stripe_w=12)
            draw_hazard_rect(draw, int(cx + half_w + emb_pad - 4 - hazard_w), int(y0 + 4),
                             int(cx + half_w + emb_pad - 4), int(y1 - 4), stripe_w=12)

    # Crop & paste authentic board_tower.png
    cropped = board_img.crop((0, raw_top, board_img.width, raw_bot))
    # Slightly brighten board_tower for crisp paper print visibility
    r, g, b, a = cropped.split()
    rgb = ImageEnhance.Brightness(Image.merge("RGB", (r, g, b))).enhance(1.16)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.08)
    r2, g2, b2 = rgb.split()
    cropped = Image.merge("RGBA", (r2, g2, b2, a))
    resized = cropped.resize((int(round(track_w)), int(round(track_h))), Image.Resampling.LANCZOS)
    canvas.alpha_composite(resized, (int(round(cx - half_w)), int(round(top_y))))

    # Crisp playable grid lines over the track (clean separation of every cell & lane)
    draw = ImageDraw.Draw(canvas, "RGBA")
    # Center lane divider (cells 0..19)
    lane_div_top = cell_bounds_y(min(19, max_c))[0] if min_c <= 19 else top_y
    lane_div_bot = cell_bounds_y(min_c)[1] if min_c <= 19 else top_y
    if min_c <= 19:
        draw.line([(cx, lane_div_top), (cx, lane_div_bot)], fill=(250, 204, 21, 140), width=4)
        draw.line([(cx, lane_div_top), (cx, lane_div_bot)], fill=(15, 23, 42, 200), width=2)

    # Biomass zones definition
    zones = [
        (0, 4, "+2 Био", (234, 179, 8, 235)),
        (5, 12, "+3 Био", (249, 115, 22, 235)),
        (13, 19, "+4 Био", (168, 85, 247, 235)),
        (20, 20, "+6 Био", (239, 68, 68, 240)),
    ]

    # Horizontal cell dividers + subtle chasm frame + start marker
    chasm_costs = {7: "ОБРЫВ • 3 Дет.", 12: "ОБРЫВ • 4 Дет.", 17: "ОБРЫВ • 4 Дет."}
    font_cell = fnt(FONT_MONO, max(26, int(cell_h_px * 0.21)))
    font_cell_big = fnt(FONT_MONO, max(30, int(cell_h_px * 0.24)))
    font_tag = fnt(FONT_BOLD, max(20, int(cell_h_px * 0.155)))
    font_bio = fnt(FONT_MONO, max(22, int(cell_h_px * 0.175)))
    font_lane = fnt(FONT_BOLD, max(24, int(cell_h_px * 0.17)))

    for c in range(min_c, max_c + 1):
        y0, y1 = cell_bounds_y(c)
        ym = (y0 + y1) * 0.5
        # Cell border line
        draw.line([(cx - half_w, y0), (cx + half_w, y0)], fill=(226, 232, 240, 110), width=2)
        if c == min_c:
            draw.line([(cx - half_w, y1), (cx + half_w, y1)], fill=(226, 232, 240, 125), width=2)

        # Subtle chasm cell outline + label on left side
        if c in chasm_costs:
            draw.rectangle([cx - half_w + 3, y0 + 3, cx + half_w - 3, y1 - 3],
                           outline=(245, 158, 11, 215), width=4)
            tag_x = cx - half_w - emb_pad - 28
            draw_text_box(draw, tag_x, ym, chasm_costs[c], font_tag,
                          (254, 243, 199, 255), (120, 53, 15, 235), (245, 158, 11, 255),
                          pad_x=12, pad_y=6, align="right")

        # Subtle start marker on cell 2
        if c == 2:
            draw.rectangle([cx - half_w + 3, y0 + 3, cx + half_w - 3, y1 - 3],
                           outline=(56, 189, 248, 210), width=4)
            tag_x = cx - half_w - emb_pad - 28
            draw_text_box(draw, tag_x, ym, "СТАРТ БАЗЫ", font_tag,
                          (224, 242, 254, 255), (12, 74, 110, 235), (56, 189, 248, 255),
                          pad_x=12, pad_y=6, align="right")

        # Silo label on cell 20
        if c == 20:
            draw.rectangle([cx - half_w + 3, y0 + 3, cx + half_w - 3, y1 - 3],
                           outline=(239, 68, 68, 225), width=5)
            draw_text_box(draw, cx, y0 + 28, "★ ШАХТА • ПУСК РАКЕТЫ (+3 Дет.)", font_tag,
                          (254, 226, 226, 255), (127, 29, 29, 235), (248, 113, 113, 255),
                          pad_x=14, pad_y=5, align="center")

        # Cell number pill on right rail
        num_x = cx + half_w + emb_pad + 26
        num_txt = "20★" if c == 20 else str(c)
        num_col = (252, 165, 165, 255) if c == 20 else ((148, 163, 184, 255) if c == 0 else (241, 245, 249, 255))
        draw_text_box(draw, num_x, ym, num_txt, font_cell_big if c in (0, 20) else font_cell,
                      num_col, (15, 23, 42, 235), (71, 85, 105, 220),
                      pad_x=11, pad_y=4, align="left")

    # Color-coded Biomass Zone bars & badges
    bar_w = 12
    bio_offset = 178 if not compact_labels else 172
    for z_min, z_max, z_lbl, z_col in zones:
        ov_min = max(min_c, z_min)
        ov_max = min(max_c, z_max)
        if ov_min <= ov_max:
            top_z = cell_bounds_y(ov_max)[0] + 4
            bot_z = cell_bounds_y(ov_min)[1] - 4
            draw.rectangle([cx - half_w - bar_w - 4, top_z, cx - half_w - 4, bot_z], fill=z_col)
            draw.rectangle([cx + half_w + 4, top_z, cx + half_w + bar_w + 4, bot_z], fill=z_col)
            mid_z = (top_z + bot_z) * 0.5
            bio_x = cx + half_w + emb_pad + bio_offset
            draw_text_box(draw, bio_x, mid_z, z_lbl, font_bio,
                          (248, 250, 252, 255), (30, 27, 75, 238), z_col,
                          pad_x=11, pad_y=6, align="left")

    # Lane headers (ЛЕВАЯ / ПРАВАЯ)
    lane_l_x = cx - half_w * 0.5
    lane_r_x = cx + half_w * 0.5
    if max_c == 20:
        y_hdr = cell_bounds_y(19)[0] - 4
        draw_text_box(draw, lane_l_x, y_hdr, "ЛЕВАЯ (Л)", font_lane, (253, 230, 138, 255), (15, 23, 42, 240), (217, 119, 6, 220), pad_x=12, pad_y=4)
        draw_text_box(draw, lane_r_x, y_hdr, "ПРАВАЯ (П)", font_lane, (186, 230, 253, 255), (15, 23, 42, 240), (56, 189, 248, 220), pad_x=12, pad_y=4)
    if min_c == 0:
        y_ftr = top_y + track_h + 16
        draw_text_box(draw, lane_l_x, y_ftr, "ЛЕВАЯ (Л)", font_lane, (253, 230, 138, 255), (15, 23, 42, 240), (217, 119, 6, 220), pad_x=12, pad_y=4)
        draw_text_box(draw, lane_r_x, y_ftr, "ПРАВАЯ (П)", font_lane, (186, 230, 253, 255), (15, 23, 42, 240), (56, 189, 248, 220), pad_x=12, pad_y=4)

    return cell_h_px, track_w / 2.0


def draw_header_banner(canvas, title="СЕКТОР 20", subtitle="КОМАНДА «ПЕРИФЕРИЯ»  •  ВЫЖИВАНИЕ 2 ПРОТИВ 1: ИНЖЕНЕРЫ ПРОТИВ РОЯ", h=190):
    draw = ImageDraw.Draw(canvas, "RGBA")
    w = canvas.width
    draw.rectangle([0, 0, w, h], fill=(12, 18, 28, 242))
    draw_hazard_rect(draw, 0, 0, w, 16, stripe_w=28)
    draw_hazard_rect(draw, 0, h - 16, w, h, stripe_w=28)
    f_title = fnt(FONT_BOLD, int(h * 0.44))
    f_sub = fnt(FONT_BOLD, int(h * 0.155))
    draw_text_centered(draw, w / 2, h * 0.40, title, f_title, (251, 191, 36, 255), stroke_width=3, stroke_fill=(15, 23, 42, 255))
    draw_text_centered(draw, w / 2, h * 0.75, subtitle, f_sub, (203, 213, 225, 255))


def draw_a3_side_panels(canvas, track_cx, track_w, top_y, bot_y):
    """Draw high-utility Engineers (left) and Timer + Swarm (right) panels on A3."""
    draw = ImageDraw.Draw(canvas, "RGBA")
    w = canvas.width

    # Left panel bounds (leave generous clearance for left ОБРЫВ / СТАРТ БАЗЫ tags)
    lx1, lx2 = 60, int(track_cx - track_w * 0.5 - 355)
    # Right panel bounds (leave generous clearance for right cell numbers + Био badges)
    rx1, rx2 = int(track_cx + track_w * 0.5 + 415), w - 60

    f_sec = fnt(FONT_BOLD, 35)
    f_sub = fnt(FONT_BOLD, 25)
    f_txt = fnt(FONT_REG, 22)
    f_mono_lg = fnt(FONT_MONO, 38)
    f_mono_md = fnt(FONT_MONO, 28)
    f_mono_sm = fnt(FONT_MONO, 22)

    # ================= LEFT PANEL: ENGINEERS =================
    cur_y = top_y + 10

    # 1. ROCKET FUEL (0/4)
    p1_h = 440
    draw_rounded_panel(draw, [lx1, cur_y, lx2, cur_y + p1_h], outline=(239, 68, 68, 230))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 48, "ЗАПРАВКА РАКЕТЫ (0/4)", f_sec, (252, 165, 165, 255))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 94, "В Шахте (кл. 20) при Мощности 4+: 1 Дет. = +1", f_txt, (203, 213, 225, 255))

    slot_gap = 20
    slot_w = int((lx2 - lx1 - 60 - slot_gap * 4) / 5)
    slot_h = 155
    sy1 = cur_y + 135
    fuel_labels = ["0", "1/4", "2/4", "3/4", "4/4★"]
    for i, lbl in enumerate(fuel_labels):
        sx1 = lx1 + 30 + i * (slot_w + slot_gap)
        is_win = (i == 4)
        draw.rounded_rectangle(
            [sx1, sy1, sx1 + slot_w, sy1 + slot_h], radius=14,
            fill=(127, 29, 29, 225) if is_win else (30, 41, 59, 235),
            outline=(248, 113, 113, 255) if is_win else (100, 116, 139, 220), width=4
        )
        draw_text_centered(draw, sx1 + slot_w / 2, sy1 + slot_h * 0.45, lbl, f_mono_md,
                           (254, 226, 226, 255) if is_win else (226, 232, 240, 255))
        if i == 0:
            draw_text_centered(draw, sx1 + slot_w / 2, sy1 + slot_h * 0.80, "старт", f_txt, (148, 163, 184, 255))
        elif is_win:
            draw_text_centered(draw, sx1 + slot_w / 2, sy1 + slot_h * 0.80, "ПУСК!", f_sub, (253, 224, 71, 255))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + p1_h - 58, "Победа Инженеров: Шахта (кл. 20) +", f_txt, (134, 239, 172, 255))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + p1_h - 26, "Мощность 4+ и Заправка 4/4 до конца 29-го раунда", f_txt, (134, 239, 172, 255))

    cur_y += p1_h + 45

    # 2. FACTORY POWER (0..6)
    p2_h = 680
    draw_rounded_panel(draw, [lx1, cur_y, lx2, cur_y + p2_h], outline=(251, 191, 36, 230))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 48, "МОЩНОСТЬ ЗАВОДА (0–6)", f_sec, (253, 224, 71, 255))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 94, "Бонус D6 <= Мощности  •  Щит после Турелей", f_txt, (203, 213, 225, 255))

    pw_cols = 4
    pw_gap = 20
    pw_w = int((lx2 - lx1 - 60 - pw_gap * 3) / 4)
    pw_h = 185
    power_notes = [
        ("0", "откат!", (127, 29, 29, 220), (248, 113, 113, 255)),
        ("1", "0 Дет.", (30, 41, 59, 235), (148, 163, 184, 220)),
        ("2", "СТАРТ", (12, 74, 110, 235), (56, 189, 248, 255)),
        ("3", "0 Дет.", (30, 41, 59, 235), (148, 163, 184, 220)),
        ("4★", "1 Дет. / Ракета", (113, 63, 18, 235), (251, 191, 36, 255)),
        ("5", "1 Дет.", (30, 41, 59, 235), (251, 191, 36, 220)),
        ("6", "1 Дет. / макс", (20, 83, 45, 230), (74, 222, 128, 255)),
    ]
    for idx, (num, note, bg, bd) in enumerate(power_notes):
        row = 0 if idx < 4 else 1
        col = idx if idx < 4 else (idx - 4)
        if row == 1:
            # Center 3 boxes on second row
            row_w = 3 * pw_w + 2 * pw_gap
            start_x = int((lx1 + lx2 - row_w) / 2)
            bx = start_x + col * (pw_w + pw_gap)
        else:
            bx = lx1 + 30 + col * (pw_w + pw_gap)
        by = cur_y + 135 + row * (pw_h + 26)
        draw.rounded_rectangle([bx, by, bx + pw_w, by + pw_h], radius=14, fill=bg, outline=bd, width=4)
        draw_text_centered(draw, bx + pw_w / 2, by + pw_h * 0.42, num, f_mono_lg, (248, 250, 252, 255))
        draw_text_centered(draw, bx + pw_w / 2, by + pw_h * 0.78, note, fnt(FONT_BOLD, 21), (226, 232, 240, 255))

    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + p2_h - 46, "Уровни 1–3: 0 Дет.   •   Уровни 4–6 (3->4): 1 Дет.", f_txt, (253, 230, 138, 255))

    cur_y += p2_h + 45

    # 3. TURRET SLOTS (MAX 3)
    p3_h = 440
    draw_rounded_panel(draw, [lx1, cur_y, lx2, cur_y + p3_h], outline=(56, 189, 248, 230))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 48, "ТУРЕЛИ НА БАЗЕ (макс. 3)", f_sec, (125, 211, 252, 255))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 94, "Цена: 1 Дет.  •  Каждая гасит 1 урон и снимается", f_txt, (203, 213, 225, 255))

    turret_spr = load_rgba("sprites/turret.png")
    ts_w = 240
    ts_h = 240
    ts_gap = 32
    ts_start_x = int((lx1 + lx2 - (3 * ts_w + 2 * ts_gap)) / 2)
    tsy = cur_y + 140
    for i in range(3):
        tx = ts_start_x + i * (ts_w + ts_gap)
        draw.rounded_rectangle([tx, tsy, tx + ts_w, tsy + ts_h], radius=16, fill=(15, 23, 42, 235), outline=(56, 189, 248, 220), width=4)
        # Subtle watermark turret sprite inside slot
        tw_s = turret_spr.resize((130, 185), Image.Resampling.LANCZOS)
        r, g, b, a = tw_s.split()
        a = a.point(lambda p: int(p * 0.28))
        tw_s = Image.merge("RGBA", (r, g, b, a))
        canvas.alpha_composite(tw_s, (tx + (ts_w - 130) // 2, tsy + 18))
        draw = ImageDraw.Draw(canvas, "RGBA")
        draw_text_centered(draw, tx + ts_w / 2, tsy + ts_h - 26, f"СЛОТ {i + 1}", f_mono_sm, (125, 211, 252, 255))

    cur_y += p3_h + 45

    # 4. ENGINEERS QUICK REFERENCE
    p4_h = 840
    draw_rounded_panel(draw, [lx1, cur_y, lx2, cur_y + p4_h], outline=(100, 116, 139, 220))
    draw_text_centered(draw, (lx1 + lx2) / 2, cur_y + 46, "ПАМЯТКА ИНЖЕНЕРОВ", f_sec, (253, 230, 138, 255))
    eng_lines = [
        ("СТАРТ:", "База кл. 2 • Мощность 2 • Детали 2", (125, 211, 252, 255)),
        ("1. ЛОГИСТ — Доход (D6):", "1 Дет. (в Шахте 3 Дет.) +1 при D6 <= Мощн.", (253, 224, 71, 255)),
        ("   • Ехать:", "+1 кл. (0 Дет.) или +2 кл. (1 Дет.), СТОП перед Обрывом", (226, 232, 240, 255)),
        ("   • Завод:", "Мощность +1 (1–3: 0 Дет., 4–6: 1 Дет.)", (226, 232, 240, 255)),
        ("   • Разборка:", "стоять (+1 Дет.) или -1 кл. назад (+2 Дет.)", (226, 232, 240, 255)),
        ("   • Обрыв:", "клади Дет. перед ним (7: 3, 12: 4, 17: 4) -> шаг", (226, 232, 240, 255)),
        ("   • Ракета:", "в Шахте при Мощн. 4+: 1 Дет. -> Заправка +1", (226, 232, 240, 255)),
        ("2. ЗАЩИТНИК — Покупки:", "Турель (1 Д, макс 3) • Мина (1 Д, макс 4)", (125, 211, 252, 255)),
        ("   • Выстрел (0 Д):", "1 урон жуку на Базе, в Зоне или в Точке выпуска", (226, 232, 240, 255)),
        ("   • Сапёр (0 Д):", "переставить 1 Мину (или новую, если 0 в зоне)", (226, 232, 240, 255)),
        ("УРОН ПО БАЗЕ:", "Турель -> Мощность -1 -> откат -1 клетка", (252, 165, 165, 255)),
    ]
    ey = cur_y + 92
    line_step = 65
    for hdr, body, col in eng_lines:
        draw.text((lx1 + 26, ey), hdr, font=fnt(FONT_BOLD, 22), fill=col)
        draw.text((lx1 + 26, ey + 26), body, font=fnt(FONT_REG, 20), fill=(226, 232, 240, 255))
        ey += line_step

    # ================= RIGHT PANEL: TIMER & SWARM =================
    ry = top_y + 10

    # 1. ROUND TIMER (1..29 + 30)
    t_h = 1180
    draw_rounded_panel(draw, [rx1, ry, rx2, ry + t_h], outline=(245, 158, 11, 230))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 48, "ТАЙМЕР РАУНДОВ (1–29)", f_sec, (251, 191, 36, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 92, "После 29-го раунда побеждает Рой (хардкор: 26)", f_txt, (203, 213, 225, 255))

    cols, rows = 5, 6
    gap = 16
    cw = int((rx2 - rx1 - 60 - gap * (cols - 1)) / cols)
    ch = int((t_h - 165 - gap * (rows - 1)) / rows)
    for idx in range(30):
        r_idx = idx // cols
        c_idx = idx % cols
        bx = rx1 + 30 + c_idx * (cw + gap)
        by = ry + 130 + r_idx * (ch + gap)
        rnd = idx + 1
        if rnd == 30:
            bg, bd, tc, lbl = (127, 29, 29, 235), (248, 113, 113, 255), (254, 226, 226, 255), "РОЙ"
        elif rnd == 29:
            bg, bd, tc, lbl = (153, 27, 27, 230), (251, 191, 36, 255), (253, 224, 71, 255), "29!"
        elif rnd == 26:
            bg, bd, tc, lbl = (120, 53, 15, 230), (245, 158, 11, 255), (254, 243, 199, 255), "26★"
        elif rnd == 1:
            bg, bd, tc, lbl = (12, 74, 110, 230), (56, 189, 248, 255), (224, 242, 254, 255), "1"
        else:
            bg, bd, tc, lbl = (30, 41, 59, 235), (100, 116, 139, 210), (241, 245, 249, 255), str(rnd)
        draw.rounded_rectangle([bx, by, bx + cw, by + ch], radius=12, fill=bg, outline=bd, width=3)
        draw_text_centered(draw, bx + cw / 2, by + ch / 2, lbl, f_mono_md, tc)

    ry += t_h + 45

    # 2. BIOMASS TRACK (0..9)
    b_h = 540
    draw_rounded_panel(draw, [rx1, ry, rx2, ry + b_h], outline=(168, 85, 247, 235))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 48, "БИОМАССА РОЯ (0–9)", f_sec, (216, 180, 254, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 92, "Старт: 2  •  Макс. 9 в запасе", f_txt, (203, 213, 225, 255))

    b_cols = 5
    b_gap = 18
    bw = int((rx2 - rx1 - 60 - b_gap * (b_cols - 1)) / b_cols)
    bh = 165
    for val in range(10):
        rr = val // 5
        cc = val % 5
        bx = rx1 + 30 + cc * (bw + b_gap)
        by = ry + 130 + rr * (bh + 20)
        is_start = (val == 2)
        is_max = (val == 9)
        bg = (88, 28, 135, 235) if is_start else ((107, 33, 168, 220) if is_max else (30, 27, 55, 235))
        bd = (216, 180, 254, 255) if (is_start or is_max) else (126, 34, 206, 210)
        draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=14, fill=bg, outline=bd, width=4)
        draw_text_centered(draw, bx + bw / 2, by + bh * 0.44, str(val), f_mono_lg, (243, 232, 255, 255))
        if is_start:
            draw_text_centered(draw, bx + bw / 2, by + bh * 0.80, "СТАРТ", fnt(FONT_BOLD, 20), (233, 213, 255, 255))
        elif is_max:
            draw_text_centered(draw, bx + bw / 2, by + bh * 0.80, "МАКС", fnt(FONT_BOLD, 20), (253, 224, 71, 255))

    ry += b_h + 45

    # 3. SWARM SPAWN MENU & RULES
    s_h = 960
    draw_rounded_panel(draw, [rx1, ry, rx2, ry + s_h], outline=(168, 85, 247, 230))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 48, "ПОВЕЛИТЕЛЬ РОЯ — ВЫПУСК", f_sec, (216, 180, 254, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, ry + 92, "До 2 жуков/ход в Точку выпуска (4-я кл. под Базой)", f_txt, (203, 213, 225, 255))

    unit_cards = [
        ("sprites/swarm.png", "КУСАКА", "2 Био", "1 HP • шаг +3 • ближний (1 урон, гибнет)"),
        ("sprites/swarm_acid.png", "ПЛЕВАКА", "4 Био", "1 HP • шаг +2 • со след. хода (1 урон, жив)"),
        ("sprites/swarm_brute.png", "БЕГЕМОТ", "5 Био", "2 HP • шаг +3 • ближний (2 урона, гибнет)"),
    ]
    uy = ry + 132
    card_h = 148
    for spr_p, uname, ucost, udesc in unit_cards:
        draw.rounded_rectangle([rx1 + 24, uy, rx2 - 24, uy + card_h], radius=14, fill=(24, 20, 44, 235), outline=(147, 51, 234, 215), width=3)
        spr = load_rgba(spr_p).resize((104, 104), Image.Resampling.LANCZOS)
        canvas.alpha_composite(spr, (rx1 + 38, uy + 22))
        draw = ImageDraw.Draw(canvas, "RGBA")
        draw.text((rx1 + 158, uy + 22), uname, font=fnt(FONT_BOLD, 30), fill=(243, 232, 255, 255))
        draw_text_box(draw, rx2 - 42, uy + 38, ucost, f_mono_sm, (253, 224, 71, 255), (88, 28, 135, 240), (216, 180, 254, 255), pad_x=12, pad_y=5, align="right")
        draw.text((rx1 + 158, uy + 72), udesc, font=fnt(FONT_REG, 20), fill=(226, 232, 240, 255))
        uy += card_h + 16

    # Swarm Rush & Income summary
    draw.rounded_rectangle([rx1 + 24, uy + 4, rx2 - 24, uy + 106], radius=14, fill=(88, 28, 135, 210), outline=(232, 121, 249, 235), width=3)
    draw_text_centered(draw, (rx1 + rx2) / 2, uy + 36, "РЫВОК РОЯ (3 Био, 1 раз/ход)", f_sub, (253, 224, 71, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, uy + 74, "ВСЕ жуки делают +1 шаг вверх (Плеваки могут стоять)", fnt(FONT_REG, 20), (243, 232, 255, 255))

    uy += 128
    draw_text_centered(draw, (rx1 + rx2) / 2, uy + 22, "ДОХОД БИО ПО КЛЕТКЕ БАЗЫ:", f_sub, (216, 180, 254, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, uy + 58, "кл. 0–4: +2  •  5–12: +3  •  13–19: +4  •  Шахта 20: +6", fnt(FONT_REG, 20), (241, 245, 249, 255))
    draw_text_centered(draw, (rx1 + rx2) / 2, uy + 96, "Цель Роя: откатить Базу ниже кл. 0 ИЛИ дожить до 29-го", fnt(FONT_REG, 20), (252, 165, 165, 255))


def generate_a3_maps():
    W, H = int(round(297 * MM_TO_PX)), int(round(420 * MM_TO_PX))  # 3508 x 4961
    board_img = load_rgba("sprites/board_tower.png")

    header_h = 195
    top_y = header_h + 45
    bot_margin = 95
    track_h = H - top_y - bot_margin  # ~4626 px
    # Track width: 680 px -> 340 px per lane = 28.8 mm wide x 17.4 mm tall!
    # Leaves generous clearance for left ОБРЫВ tags, right cell nums + Био badges, and both side panels!
    track_w = 680
    cx = W // 2 - 20

    sy = track_h / 1980.0
    def y_cell_a3(c):
        if c >= 20:
            return top_y + 88 * sy
        return top_y + (176 + (19 - c + 0.5) * 88) * sy

    # --- 1. A3 FULL (with integrated side tracks) ---
    bg_full = build_biome_background(W, H, y_cell_a3, brighten=1.20)
    cell_h_px, lane_w_px = draw_board_track(bg_full, board_img, cx, top_y, track_w, track_h, (0, 20), show_props=False)
    draw_a3_side_panels(bg_full, cx, track_w, top_y, H - bot_margin)
    draw_header_banner(bg_full, h=header_h)

    p_full_png = os.path.join(OUT_DIR, "Карта_A3_Полная_300dpi.png")
    p_full_pdf = os.path.join(OUT_DIR, "Карта_A3_Полная.pdf")
    bg_full.convert("RGB").save(p_full_png, dpi=(DPI, DPI))
    bg_full.convert("RGB").save(p_full_pdf, "PDF", resolution=float(DPI))
    print(f"Saved A3 Full: {W}x{H} px | cell = {lane_w_px/MM_TO_PX:.1f} x {cell_h_px/MM_TO_PX:.1f} mm")

    # --- 2. A3 PURE CLEAN MAP (no side tracks, full digital canyon art + flanking machinery) ---
    bg_pure = build_biome_background(W, H, y_cell_a3, brighten=1.24)
    # Wider track for pure map: 860 px -> 36.4 mm wide x 17.4 mm tall!
    pure_track_w = 860
    ch_p, lw_p = draw_board_track(bg_pure, board_img, cx, top_y, pure_track_w, track_h, (0, 20), show_props=True)
    draw_header_banner(bg_pure, h=header_h)

    p_pure_png = os.path.join(OUT_DIR, "Карта_A3_Чистая_300dpi.png")
    p_pure_pdf = os.path.join(OUT_DIR, "Карта_A3_Чистая.pdf")
    bg_pure.convert("RGB").save(p_pure_png, dpi=(DPI, DPI))
    bg_pure.convert("RGB").save(p_pure_pdf, "PDF", resolution=float(DPI))
    print(f"Saved A3 Pure: {W}x{H} px | cell = {lw_p/MM_TO_PX:.1f} x {ch_p/MM_TO_PX:.1f} mm")

    return cell_h_px / MM_TO_PX, lane_w_px / MM_TO_PX


def generate_2xa4_large():
    """
    Generate 2 Portrait A4 sheets (210 x 297 mm each -> assembled ~210 x 560 mm)
    with HUGE, ultra-comfortable cells (~36 x 23.5 mm)!
    Top sheet: Header + Cells 20..11
    Bottom sheet: Cells 10..0
    """
    W, H = int(round(210 * MM_TO_PX)), int(round(297 * MM_TO_PX))  # 2480 x 3508
    board_img = load_rgba("sprites/board_tower.png")

    # Target uniform cell height across both sheets!
    # Top sheet has Silo (2 cells = 176 raw) + cells 19..11 (9 cells = 792 raw) = 968 raw px
    # Bottom sheet has cells 10..0 (11 cells = 968 raw) + 44 bottom overhang = 1012 raw px
    # Let's pick exact cell_h = 24.0 mm = 283.46 px!
    # Then sy = 283.46 / 88 = 3.2212
    # Top sheet track_h = 968 * 3.2212 = 3118 px (+ header 180 + top pad 40 + seam pad 170 = 3508 px!)
    # Bottom sheet track_h = 1012 * 3.2212 = 3260 px (+ top seam pad 90 + bottom pad 158 = 3508 px!)
    cell_h_mm = 24.0
    cell_h_px = cell_h_mm * MM_TO_PX
    sy = cell_h_px / 88.0

    # Track width: 880 px -> 440 px per lane = 37.3 mm wide x 24.0 mm tall!!
    track_w = 880
    cx = W // 2

    # --- TOP SHEET (Cells 20 down to 11) ---
    header_h = 185
    top_y_1 = header_h + 45
    track_h_1 = int(round(968 * sy))

    def y_cell_top(c):
        if c >= 20:
            return top_y_1 + 88 * sy
        return top_y_1 + (176 + (19 - c + 0.5) * 88) * sy

    top_canvas = build_biome_background(W, H, y_cell_top, brighten=1.22)
    draw_board_track(top_canvas, board_img, cx, top_y_1, track_w, track_h_1, (11, 20), show_props=True, compact_labels=True)
    draw_header_banner(top_canvas, subtitle="КОМАНДА «ПЕРИФЕРИЯ»  •  ЛИСТ 1 ИЗ 2 (ВЕРХ: КЛ. 11–20)", h=header_h)

    # Cut / join guide at bottom of Top sheet
    d1 = ImageDraw.Draw(top_canvas, "RGBA")
    seam_y1 = top_y_1 + track_h_1
    for xx in range(40, W - 40, 36):
        d1.line([(xx, seam_y1), (min(W - 40, xx + 20), seam_y1)], fill=(251, 191, 36, 220), width=4)
    draw_text_box(d1, W // 2, min(H - 55, seam_y1 + 52),
                  "✂ ЛИНИЯ СТЫКА С ЛИСТОМ 2 (кл. 10 ниже) ✂",
                  fnt(FONT_BOLD, 24), (254, 243, 199, 255), (15, 23, 42, 235), (251, 191, 36, 220), pad_x=18, pad_y=8)

    # --- BOTTOM SHEET (Cells 10 down to 0) ---
    top_y_2 = 95
    track_h_2 = int(round(1012 * sy))

    def y_cell_bot(c):
        # cell 10 starts at raw 176 + 9*88 = 968
        if c >= 20:
            return top_y_2 + (88 - 968) * sy
        return top_y_2 + (176 + (19 - c + 0.5) * 88 - 968) * sy

    bot_canvas = build_biome_background(W, H, y_cell_bot, brighten=1.22)
    draw_board_track(bot_canvas, board_img, cx, top_y_2, track_w, track_h_2, (0, 10), show_props=True, compact_labels=True)

    # Cut / join guide at top of Bottom sheet
    d2 = ImageDraw.Draw(bot_canvas, "RGBA")
    for xx in range(40, W - 40, 36):
        d2.line([(xx, top_y_2), (min(W - 40, xx + 20), top_y_2)], fill=(251, 191, 36, 220), width=4)
    draw_text_box(d2, W // 2, 46,
                  "✂ ЛИНИЯ СТЫКА С ЛИСТОМ 1 (кл. 11 выше) — «СЕКТОР 20» • КОМАНДА «ПЕРИФЕРИЯ» ✂",
                  fnt(FONT_BOLD, 24), (254, 243, 199, 255), (15, 23, 42, 235), (251, 191, 36, 220), pad_x=18, pad_y=8)

    p_top_png = os.path.join(OUT_DIR, "Карта_2xA4_Крупная_Верх_300dpi.png")
    p_bot_png = os.path.join(OUT_DIR, "Карта_2xA4_Крупная_Низ_300dpi.png")
    p_2a4_pdf = os.path.join(OUT_DIR, "Карта_2xA4_Крупная.pdf")

    top_rgb = top_canvas.convert("RGB")
    bot_rgb = bot_canvas.convert("RGB")
    top_rgb.save(p_top_png, dpi=(DPI, DPI))
    bot_rgb.save(p_bot_png, dpi=(DPI, DPI))
    top_rgb.save(p_2a4_pdf, "PDF", resolution=float(DPI), save_all=True, append_images=[bot_rgb])

    print(f"Saved 2xA4 Large: 2x {W}x{H} px | cell = {(track_w/2)/MM_TO_PX:.1f} x {cell_h_mm:.1f} mm")
    return cell_h_mm, (track_w / 2) / MM_TO_PX


def generate_pnp_sheet(a3_cell_h_mm, a4_cell_h_mm):
    """
    Generate an A4 300-DPI cutout sheet with:
    - 2 Base Zone Rulers (exact scale for A3 and 2xA4!)
    - 3 Chasm strips (cells 7, 12, 17)
    - Base token, 3 Turrets, 4 Mines, 8 Biters, 3 Spitters, 3 Behemoths, 4 Track markers, 25 Parts!
    """
    W, H = int(round(210 * MM_TO_PX)), int(round(297 * MM_TO_PX))  # 2480 x 3508
    canvas = Image.new("RGBA", (W, H), (244, 246, 249, 255))
    draw = ImageDraw.Draw(canvas, "RGBA")

    # Header
    draw.rectangle([0, 0, W, 145], fill=(15, 23, 42, 255))
    draw_hazard_rect(draw, 0, 133, W, 145, stripe_w=24)
    draw_text_centered(draw, W / 2, 52, "СЕКТОР 20 — ЛИСТ КОМПОНЕНТОВ ДЛЯ ВЫРЕЗАНИЯ (PnP, A4)", fnt(FONT_BOLD, 42), (251, 191, 36, 255))
    draw_text_centered(draw, W / 2, 102, "Команда «Периферия»  •  Печатать в масштабе 100% (без полей/подгонки)", fnt(FONT_REG, 26), (203, 213, 225, 255))

    # --- SECTION 1: BASE ZONE RULERS (Left column) ---
    def draw_ruler(x, y, cell_mm, label):
        rw = int(round(36 * MM_TO_PX))
        ch = int(round(cell_mm * MM_TO_PX))
        rh = ch * 5
        draw.rectangle([x, y, x + rw, y + rh], fill=(15, 23, 42, 255), outline=(15, 23, 42, 255), width=4)
        rows_cfg = [
            ("БАЗА", (12, 74, 110, 255), (224, 242, 254, 255)),
            ("ЗОНА БАЗЫ -1", (113, 63, 18, 255), (254, 243, 199, 255)),
            ("ЗОНА БАЗЫ -2", (113, 63, 18, 255), (254, 243, 199, 255)),
            ("ЗОНА БАЗЫ -3", (113, 63, 18, 255), (254, 243, 199, 255)),
            ("ТОЧКА ВЫПУСКА", (88, 28, 135, 255), (243, 232, 255, 255)),
        ]
        for idx, (txt, bg, tc) in enumerate(rows_cfg):
            ry0 = y + idx * ch
            draw.rectangle([x + 3, ry0 + 3, x + rw - 3, ry0 + ch - 3], fill=bg, outline=(251, 191, 36, 255), width=2)
            draw_text_centered(draw, x + rw / 2, ry0 + ch / 2, txt, fnt(FONT_BOLD, max(20, int(ch * 0.14))), tc)
        draw_text_centered(draw, x + rw / 2, y - 24, label, fnt(FONT_BOLD, 24), (15, 23, 42, 255))
        return x + rw

    x_after_r1 = draw_ruler(90, 225, a3_cell_h_mm, f"Линейка для A3 ({a3_cell_h_mm:.1f}мм)")
    x_after_r2 = draw_ruler(x_after_r1 + 45, 225, a4_cell_h_mm, f"Линейка для 2×A4 ({a4_cell_h_mm:.1f}мм)")

    # --- SECTION 2: CHASM STRIPS & BASE TOKEN (Top-right) ---
    rx = x_after_r2 + 65
    chasm_spr = load_rgba("sprites/chasm_ravine.png")
    draw.text((rx, 185), "ПОЛОСКИ ОБРЫВОВ (кл. 7, 12, 17):", font=fnt(FONT_BOLD, 28), fill=(15, 23, 42, 255))
    cy = 235
    cw_strip = int(round(57 * MM_TO_PX))
    ch_strip = int(round(17 * MM_TO_PX))
    for lbl in ["ОБРЫВ кл. 7  •  Цена: 3 Дет.", "ОБРЫВ кл. 12 •  Цена: 4 Дет.", "ОБРЫВ кл. 17 •  Цена: 4 Дет."]:
        draw.rectangle([rx, cy, rx + cw_strip, cy + ch_strip], fill=(24, 24, 27, 255), outline=(217, 119, 6, 255), width=4)
        cs = chasm_spr.resize((cw_strip - 10, ch_strip - 10), Image.Resampling.LANCZOS)
        canvas.alpha_composite(cs, (rx + 5, cy + 5))
        draw = ImageDraw.Draw(canvas, "RGBA")
        draw_text_box(draw, rx + cw_strip / 2, cy + ch_strip / 2, lbl, fnt(FONT_BOLD, 23),
                      (254, 243, 199, 255), (15, 23, 42, 225), (245, 158, 11, 255), pad_x=12, pad_y=5)
        cy += ch_strip + 24

    # BASE TOKEN (57 x 17 mm — fits cleanly inside A3 57.6x17.4 mm AND spans both lanes on 2xA4!)
    draw.text((rx, cy + 16), "ФИШКА БАЗЫ (57×17 мм, обе дорожки):", font=fnt(FONT_BOLD, 26), fill=(15, 23, 42, 255))
    by = cy + 58
    bw_tok = int(round(57 * MM_TO_PX))
    bh_tok = int(round(17 * MM_TO_PX))
    base_spr = load_rgba("sprites/base_crawler.png")
    draw.rounded_rectangle([rx, by, rx + bw_tok, by + bh_tok], radius=16, fill=(15, 23, 42, 255), outline=(56, 189, 248, 255), width=5)
    bs = base_spr.resize((int(bh_tok * 1.9), int(bh_tok * 0.90)), Image.Resampling.LANCZOS)
    canvas.alpha_composite(bs, (rx + (bw_tok - bs.width) // 2, by + (bh_tok - bs.height) // 2))
    draw = ImageDraw.Draw(canvas, "RGBA")
    draw_text_box(draw, rx + bw_tok / 2, by + bh_tok - 20, "БАЗА ИНЖЕНЕРОВ", fnt(FONT_BOLD, 19),
                  (254, 243, 199, 255), (15, 23, 42, 230), (56, 189, 248, 255), pad_x=10, pad_y=2)

    # --- SECTION 3: TOKENS GRID (Bottom half) ---
    ty = 1710
    draw.line([(60, ty - 28), (W - 60, ty - 28)], fill=(148, 163, 184, 255), width=3)
    draw.text((90, ty - 10), "ФИШКИ ЖУКОВ, ТУРЕЛЕЙ, МИН И МАРКЕРЫ (вырезать по контуру):", font=fnt(FONT_BOLD, 28), fill=(15, 23, 42, 255))

    def draw_token_row(start_y, items, tok_mm=18.5, gap_mm=3.0):
        ts = int(round(tok_mm * MM_TO_PX))
        gp = int(round(gap_mm * MM_TO_PX))
        x = 90
        y = start_y
        for spr_path, title, sub, bg, bd in items:
            if x + ts > W - 80:
                x = 90
                y += ts + gp
            draw.rounded_rectangle([x, y, x + ts, y + ts], radius=16, fill=bg, outline=bd, width=4)
            if spr_path:
                sp = load_rgba(spr_path)
                max_s = int(ts * 0.62)
                sc = min(max_s / sp.width, max_s / sp.height)
                sp = sp.resize((int(sp.width * sc), int(sp.height * sc)), Image.Resampling.LANCZOS)
                canvas.alpha_composite(sp, (x + (ts - sp.width) // 2, y + 10))
                draw_local = ImageDraw.Draw(canvas, "RGBA")
                draw_text_centered(draw_local, x + ts / 2, y + ts - 40, title, fnt(FONT_BOLD, 20), (248, 250, 252, 255))
                if sub:
                    draw_text_centered(draw_local, x + ts / 2, y + ts - 18, sub, fnt(FONT_MONO, 17), (253, 224, 71, 255))
            else:
                draw_text_centered(draw, x + ts / 2, y + ts * 0.42, title, fnt(FONT_BOLD, 24), (248, 250, 252, 255))
                draw_text_centered(draw, x + ts / 2, y + ts * 0.72, sub, fnt(FONT_MONO, 19), (253, 224, 71, 255))
            x += ts + gp
        return y + ts + gp

    row1 = (
        [("sprites/swarm.png", "КУСАКА", "1HP +3", (45, 18, 66, 255), (192, 132, 252, 255))] * 8 +
        [("sprites/swarm_acid.png", "ПЛЕВАКА", "1HP +2", (20, 62, 42, 255), (74, 222, 128, 255))] * 3 +
        [("sprites/swarm_brute.png", "БЕГЕМОТ", "2HP +3", (127, 29, 45, 255), (252, 165, 165, 255))] * 3 +
        [("sprites/turret.png", "ТУРЕЛЬ", "щит 1", (12, 54, 88, 255), (56, 189, 248, 255))] * 3 +
        [("sprites/mine.png", "МИНА", "1 урон", (85, 42, 12, 255), (251, 191, 36, 255))] * 4 +
        [
            (None, "МОЩН.", "маркер", (113, 63, 18, 255), (251, 191, 36, 255)),
            (None, "ТАЙМЕР", "раунд", (15, 23, 42, 255), (245, 158, 11, 255)),
            (None, "РАКЕТА", "0/4", (127, 29, 29, 255), (248, 113, 113, 255)),
            (None, "БИО", "0–9", (88, 28, 135, 255), (216, 180, 254, 255)),
        ]
    )
    next_y = draw_token_row(ty + 40, row1, tok_mm=15.0, gap_mm=2.5)

    # --- SECTION 4: 25 PARTS TOKENS ---
    draw = ImageDraw.Draw(canvas, "RGBA")
    draw.text((90, next_y + 16), "ДЕТАЛИ (25 шт., 13×13 мм):", font=fnt(FONT_BOLD, 28), fill=(15, 23, 42, 255))
    parts_items = [("sprites/part_token.png", "1 ДЕТ.", "", (30, 41, 59, 255), (245, 158, 11, 255))] * 25
    after_parts_y = draw_token_row(next_y + 60, parts_items, tok_mm=13.0, gap_mm=2.2)

    # --- CALIBRATION RULER (exact 50 mm = 5 cm scale check!) ---
    draw = ImageDraw.Draw(canvas, "RGBA")
    cal_y = min(H - 135, after_parts_y + 40)
    cal_x = 90
    cal_w = int(round(50.0 * MM_TO_PX))
    draw.rectangle([cal_x, cal_y, cal_x + cal_w, cal_y + 38], fill=(15, 23, 42, 255), outline=(15, 23, 42, 255), width=2)
    for mm_i in range(0, 51, 10):
        tx = cal_x + int(round(mm_i * MM_TO_PX))
        draw.line([(tx, cal_y), (tx, cal_y + 38)], fill=(251, 191, 36, 255), width=3)
    draw_text_centered(draw, cal_x + cal_w / 2, cal_y + 19, "КОНТРОЛЬ МАСШТАБА: РОВНО 50 мм (5 см)", fnt(FONT_BOLD, 21), (255, 255, 255, 255))
    draw.text((cal_x + cal_w + 30, cal_y + 6), "Фишки жуков/мин/турелей: 15×15 мм (подходят и для A3, и для 2×A4!)", font=fnt(FONT_REG, 24), fill=(51, 65, 85, 255))

    p_png = os.path.join(OUT_DIR, "Компоненты_PnP_A4_300dpi.png")
    p_pdf = os.path.join(OUT_DIR, "Компоненты_PnP_A4.pdf")
    canvas.convert("RGB").save(p_png, dpi=(DPI, DPI))
    canvas.convert("RGB").save(p_pdf, "PDF", resolution=float(DPI))
    print(f"Saved PnP Sheet: {W}x{H} px")


if __name__ == "__main__":
    a3_ch, a3_cw = generate_a3_maps()
    a4_ch, a4_cw = generate_2xa4_large()
    generate_pnp_sheet(a3_ch, a4_ch)
    print("ALL DONE!")
