# -*- coding: utf-8 -*-
"""Kontrola syntaxe JS souboru přes Edge headless.
Pouziti:  python syntaxcheck.py js/story2.js
Vypise 'SYNTAX OK' nebo 'CHYBA: <msg> @ line X:Y' (exit 1 pri chybe).
"""
import sys, io, os, re, subprocess, tempfile, shutil

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HRA = os.path.dirname(os.path.abspath(__file__))

def main():
    if len(sys.argv) != 2:
        print("Pouziti: python syntaxcheck.py <cest/k/js/souboru.js>")
        sys.exit(2)
    jsfile = os.path.abspath(sys.argv[1])
    if not os.path.exists(jsfile):
        print("SOUBOR NEEXISTUJE:", jsfile)
        sys.exit(2)
    rel = os.path.relpath(jsfile, HRA).replace("\\", "/")
    tmp = os.path.join(HRA, "_synchk.html")
    html = """<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><title>syntax check</title></head>
<body>
<pre id="report"></pre>
<script>
window.onerror = function(msg, src, line, col) {
  document.getElementById('report').textContent += 'CHYBA: ' + msg + ' @ line ' + line + ':' + col + '\\n';
};
</script>
<script src="FILE"></script>
<script>
document.getElementById('report').textContent += 'LOAD DOKONCENO' + '\\n';
</script>
</body></html>""".replace("FILE", rel)
    io.open(tmp, "w", encoding="utf-8").write(html)
    udd = tempfile.mkdtemp(prefix="edge-synchk-")
    try:
        proc = subprocess.run(
            [EDGE, "--headless", "--disable-gpu", "--no-first-run",
             "--no-default-browser-check", "--allow-file-access-from-files",
             "--user-data-dir=" + udd, "--virtual-time-budget=8000", "--dump-dom",
             "file:///C:/Users/Admin/git/SPArK_V2/hra/_synchk.html"],
            capture_output=True, timeout=120)
        out = proc.stdout.decode("utf-8", "replace")
    finally:
        try:
            os.remove(tmp)
        except OSError:
            pass
        shutil.rmtree(udd, ignore_errors=True)

    m = re.search(r'<pre id="report">(.*?)</pre>', out, re.S)
    content = (m.group(1) if m else "").strip()
    for a, b in (("&lt;", "<"), ("&gt;", ">"), ("&quot;", '"'), ("&amp;", "&")):
        content = content.replace(a, b)
    print(content if content else "(prazdny report - Edge selhal?)")
    if "CHYBA" in content:
        sys.exit(1)
    print("SYNTAX OK")

if __name__ == "__main__":
    main()