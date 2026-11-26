"""Generate the social share image and the Apple touch icon, and normalise the
captured project screenshot. Run with the bundled Python (Pillow is available).
"""

import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = r"E:\Rasel_Portfolio_NextJS"
PUBLIC_IMG = os.path.join(ROOT, "public", "images")
PROJECT_IMG = os.path.join(PUBLIC_IMG, "projects")

BG = (6, 17, 31)
INK = (241, 245, 252)
ACCENT = (96, 165, 250)
MUTED = (165, 180, 200)
SOLID = (37, 99, 235)
LINE = (30, 51, 80)


def pick(candidates):
    for path in candidates:
        if os.path.exists(path):
            return path
    raise SystemExit("No usable TrueType font found in %s" % candidates)


REGULAR = pick([r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"])
BOLD = pick([r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"])


def font(path, size):
    return ImageFont.truetype(path, size)


def glow(img, box, blur, alpha):
    """Overlay a soft accent glow so the flat background reads as designed."""
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).ellipse(box, fill=alpha)
    mask = mask.filter(ImageFilter.GaussianBlur(blur))
    layer = Image.new("RGB", img.size, SOLID)
    img.paste(layer, (0, 0), mask)


def build_og():
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), BG)
    glow(img, (700, -260, 1480, 380), 150, 110)
    glow(img, (-300, 420, 320, 900), 160, 45)

    d = ImageDraw.Draw(img)

    # Monogram tile
    d.rounded_rectangle([88, 92, 172, 176], radius=20, fill=SOLID)
    f_mono = font(BOLD, 40)
    d.text((130, 134), "RB", font=f_mono, fill=(255, 255, 255), anchor="mm")

    f_name = font(BOLD, 76)
    f_role = font(REGULAR, 31)
    f_tag = font(REGULAR, 27)
    f_foot = font(REGULAR, 21)

    name = "Rasel Bepari"
    role = "Senior Software Engineer & Full-Stack Web Developer"
    tag = "Building dependable web applications for businesses since 2012."
    foot = "Dhaka, Bangladesh   \u00b7   raselbepari88@gmail.com   \u00b7   github.com/rasel530"

    for label, f, text in (
        ("name", f_name, name),
        ("role", f_role, role),
        ("tagline", f_tag, tag),
        ("footer", f_foot, foot),
    ):
        w = d.textlength(text, font=f)
        print("  %-8s width=%4d  (limit 1024)" % (label, w))
        assert w <= 1024, "%s overflows the 1200px canvas" % label

    d.text((88, 214), name, font=f_name, fill=INK)
    d.text((88, 320), role, font=f_role, fill=ACCENT)
    d.line([88, 396, 1112, 396], fill=LINE, width=2)
    d.text((88, 432), tag, font=f_tag, fill=MUTED)
    d.text((88, 522), foot, font=f_foot, fill=MUTED)

    d.rounded_rectangle([88, 570, 160, 575], radius=2, fill=SOLID)

    out = os.path.join(ROOT, "app", "opengraph-image.png")
    img.save(out, "PNG", optimize=True)
    print("  wrote", out, os.path.getsize(out), "bytes")


def build_apple_icon():
    size = 180
    img = Image.new("RGB", (size, size), SOLID)
    d = ImageDraw.Draw(img)
    d.text((size / 2, size / 2 + 2), "RB", font=font(BOLD, 74), fill=(255, 255, 255), anchor="mm")
    out = os.path.join(ROOT, "app", "apple-icon.png")
    img.save(out, "PNG", optimize=True)
    print("  wrote", out, os.path.getsize(out), "bytes")


def normalise_screenshot():
    src = r"C:\Users\User\.dsh\profiles\desktop\.dsh-browser\screenshots\wc-predictor-raw.png"
    dst = os.path.join(PROJECT_IMG, "wc-bracket-predictor.jpg")
    img = Image.open(src).convert("RGB")
    print("  source size:", img.size)
    # Already 16:10 (1280x800); resize straight to the card ratio.
    img = img.resize((1200, 750), Image.LANCZOS)
    # JPEG rather than PNG: a full-colour screenshot compresses ~5x smaller and
    # carries no transparency, so there is nothing to lose.
    img.save(dst, "JPEG", quality=88, optimize=True, progressive=True)
    print("  wrote", dst, os.path.getsize(dst), "bytes", img.size)


if __name__ == "__main__":
    print("OG image:")
    build_og()
    print("Apple icon:")
    build_apple_icon()
    print("Project screenshot:")
    normalise_screenshot()
    print("DONE")
