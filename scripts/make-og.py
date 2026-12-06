from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#080b0a")
d = ImageDraw.Draw(img)

# subtle radial glow
for i in range(220, 0, -1):
    a = int(14 * (1 - i / 220))
    d.ellipse([W - 260 - i * 3, -220 - i * 2, W - 260 + i * 3, 220 + i * 2], fill=(8 + a, 11 + a * 4, 10 + a * 3))

fonts = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]
mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

def load(path, size, fallback_size=None):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

h1 = load(fonts[0], 92)
h1b = load(fonts[1], 92)
big = h1
sub = load(fonts[0], 30)
small = ImageFont.truetype(mono, 22)

# badge
d.rounded_rectangle([72, 74, 452, 124], radius=25, fill="#0f1a15", outline="#2c4a3a", width=2)
d.text((98, 88), "ANDROID TOOLBOX", font=small, fill="#3ddc84")

d.text((72, 172), "Android utilities", font=big, fill="#e9f2ee")
d.text((72, 278), "that just work.", font=big, fill="#3ddc84")

d.text((72, 424), "dp → px · DPI · ADB commands · API levels · Kotlin generator", font=sub, fill="#93a8a1")
d.text((72, 470), "11 free tools. No accounts. Nothing uploaded.", font=sub, fill="#93a8a1")

d.line([72, 545, 1128, 545], fill="#1f2b27", width=2)
d.text((72, 565), "androidever.com", font=load(fonts[0], 26), fill="#e9f2ee")

# logo square right
d.rounded_rectangle([985, 400, 1105, 520], radius=26, fill="#3ddc84")
d.line([1017, 487, 1045, 433, 1073, 487], fill="#04150c", width=11)
d.line([1028, 470, 1062, 470], fill="#04150c", width=10)

img.save("public/og.png", optimize=True)
print("saved", img.size)
