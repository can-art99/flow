"""Regenerate native menu artwork from FLOW's Canvas renderer (Playwright + Chromium, fontTools)."""
from pathlib import Path
import base64, os, shutil
from fontTools.ttLib import TTFont
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
out = root / 'mobile/art'
out.mkdir(exist_ok=True)
font = TTFont(root / 'assets/manrope.woff', recalcTimestamp=False)
font.flavor = None
font.save(out / 'Manrope.ttf')
source = '\n'.join(line.replace('export ', '') for name in ('core/input', 'core/physics', 'web/art')
                   for line in (root / ('src/' + name + '.js')).read_text().splitlines()
                   if not line.startswith('import '))
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or shutil.which('chromium'))
    page = browser.new_page()
    page.add_script_tag(content=source)
    for i, tone in enumerate(['#ffd59f','#b9a6ff','#ff978f','#85cef9','#72e0cc']):
        raw = page.evaluate("""([i,tone])=>{
            const el=document.createElement('canvas');
            el.width=1060; el.height=835;
            const c=el.getContext('2d');
            c.scale(2.5,2.5);
            c.fillStyle='#10101d'; c.fillRect(0,0,424,334);
            const halo=c.createRadialGradient(212,167,0,212,167,167);
            halo.addColorStop(0,'#201d31'); halo.addColorStop(1,'#10101d');
            c.fillStyle=halo; c.fillRect(0,0,424,334);
            heroArt(c,424,334,0.95,i,tone);
            return el.toDataURL('image/jpeg',.96).split(',')[1];
        }""",[i,tone])
        (out / f'mode{i}.jpg').write_bytes(base64.b64decode(raw))
    browser.close()
