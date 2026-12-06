"""Cores da marca: conversão hex -> OKLCH e checagem de contraste WCAG AA.

Uso (só Python 3, sem dependências):
  python3 cores.py "#8C3B1E"                 converte um hex para oklch(L C H)
  python3 cores.py --check app/globals.css   confere os pares de contraste em :root e .dark

Sai com código 1 se algum par ficar abaixo de 4.5:1.

Parte da skill design-system-nova-marca, de Cristiano Zannini (licença MIT).
"""
import math, re, sys

def _lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def _gam(c):
    c = min(max(c, 0.0), 1.0)
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055

def hex_to_oklch(h):
    h = h.lstrip("#")
    r, g, b = (_lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    bb = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    C = math.hypot(a, bb)
    H = math.degrees(math.atan2(bb, a)) % 360
    return L, C, H

def oklch_to_rgb(L, C, H):
    a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bl = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return r, g, bl  # linear

def lum(L, C, H):
    r, g, b = (min(max(x, 0), 1) for x in oklch_to_rgb(L, C, H))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(c1, c2):
    a, b = sorted((lum(*c1), lum(*c2)), reverse=True)
    return (a + 0.05) / (b + 0.05)

def to_hex(L, C, H):
    return "#" + "".join(f"{round(_gam(x) * 255):02x}" for x in oklch_to_rgb(L, C, H))

PAIRS = [("primary", "primary-foreground"), ("foreground", "background"),
         ("muted-foreground", "background"), ("muted-foreground", "muted"),
         ("card-foreground", "card"), ("secondary-foreground", "secondary"),
         ("accent-foreground", "accent"), ("destructive", "background"),
         ("sidebar-primary", "sidebar-primary-foreground"), ("sidebar-foreground", "sidebar")]

def check(path):
    css = open(path).read()
    failed = False
    for block in ("root", "dark"):
        sel = ":root" if block == "root" else ".dark"
        body = re.search(re.escape(sel) + r"\s*\{(.*?)\n\}", css, re.S).group(1)
        toks = {k: tuple(float(x) for x in v.split()[:3])
                for k, v in re.findall(r"--([\w-]+):\s*oklch\(([^)/]+)", body)}
        print(f"\n{sel}")
        for fg, bg in PAIRS:
            if fg in toks and bg in toks:
                r = contrast(toks[fg], toks[bg])
                failed |= r < 4.5
                print(f"  {'ok ' if r >= 4.5 else 'FALHA'} {r:5.2f}:1  --{fg} sobre --{bg}")

    return failed

if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    if sys.argv[1] == "--check":
        sys.exit(1 if check(sys.argv[2]) else 0)
    else:
        L, C, H = hex_to_oklch(sys.argv[1])
        print(f"oklch({L:.3f} {C:.3f} {H:.1f})  -> volta: {to_hex(L, C, H)}")
