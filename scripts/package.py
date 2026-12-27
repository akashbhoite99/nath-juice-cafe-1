"""Checks the theme for Linux problems, then zips it for WordPress.

Linux file names are case-sensitive and zips need forward slashes; Windows
forgives both, so they are checked here. Output: dist/nath-juice-cafe.zip
"""
import json, pathlib, re, sys, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
theme = root / "theme" / "nath-juice-cafe"
files = {p.relative_to(theme).as_posix(): p for p in sorted(theme.rglob("*")) if p.is_file()}
problems = []

for name in files:
    if re.search(r"[^A-Za-z0-9._/-]", name):
        problems.append(f"unsafe file name: {name}")

def need(name, where):
    if name not in files:
        problems.append(f"{where} refers to {name}, which does not exist (check upper/lower case)")

for name, path in files.items():
    if path.suffix not in {".php", ".css", ".js", ".json"}:
        continue
    raw = path.read_bytes()
    if b"\r\n" in raw:
        problems.append(f"Windows line endings: {name}")
    if raw.startswith(b"\xef\xbb\xbf"):
        problems.append(f"byte order mark (breaks PHP headers): {name}")
    text = raw.decode("utf-8")
    if re.search(r"[A-Z]:\\\\?Users|localhost:\d", text):
        problems.append(f"local computer path or address in {name}")
    if path.suffix == ".php":
        for ref in re.findall(r"'/((?:inc|assets)/[^'$]+\.\w+)'", text):
            need(ref, name)
        for ref in re.findall(r"njc_img\( '([^']+)' \)", text):
            need("assets/images/" + ref, name)
    if path.suffix == ".css":
        for ref in re.findall(r"url\(\"?\.\./([^\")]+)", text):
            need("assets/" + ref, name)
    if name.startswith("assets/js/hero/"):
        for ref in re.findall(r"[\"']\./([\w-]+\.js)[\"']", text):
            need("assets/js/hero/" + ref, name)
for item in json.loads(files["inc/seed/menu.json"].read_text("utf-8")):
    need(f"assets/images/menu/{item['id']}.webp", "menu.json")

if problems:
    sys.exit("\n".join(problems))

out = root / "dist" / "nath-juice-cafe.zip"
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for name, path in files.items():
        info = zipfile.ZipInfo("nath-juice-cafe/" + name, (2026, 1, 1, 0, 0, 0))
        info.create_system = 3  # Unix
        info.external_attr = 0o100644 << 16  # normal web-server permissions
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, path.read_bytes())
print(f"{len(files)} files checked, no problems. {out.relative_to(root)}: {out.stat().st_size / 1e6:.1f} MB")
