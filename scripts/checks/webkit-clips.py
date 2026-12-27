"""Do the looping clips play in WebKit, Safari's engine, after a quick scroll down and back up each page?

Needs: apt-get install webkit2gtk-driver xvfb gstreamer1.0-libav gstreamer1.0-plugins-good, and a local preview
(npx astro preview --port 4322). Run: python3 scripts/checks/webkit-clips.py [desktop|phone]
It is WebKit on Linux, not Safari itself, but it caught clips freezing on their first frame (27 December 2026).
"""
import glob, json, os, re, subprocess, sys, time, urllib.request

size = sys.argv[1] if len(sys.argv) > 1 else 'desktop'
width, height = (1440, 900) if size == 'desktop' else (500, 844)
port, display = 4600, ':90'
base = os.environ.get('BASE', 'http://localhost:4322')
repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
slugs = re.findall(r"slug: '([^']+)'", open(repo + '/src/content/projects.ts').read())
browser = glob.glob('/usr/lib/*/webkit2gtk-4.*/MiniBrowser')[0]
env = dict(os.environ, DISPLAY=display, WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1', LIBGL_ALWAYS_SOFTWARE='1',
           no_proxy='localhost,127.0.0.1', NO_PROXY='localhost,127.0.0.1')
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

SCROLL = """const w = ms => new Promise(r => setTimeout(r, ms));
for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await w(60); }
scrollTo(0, 0); await w(300);
window.clips = [...document.querySelectorAll('video')].filter(v => v.getClientRects().length); return clips.length;"""
PLAYS = """const w = ms => new Promise(r => setTimeout(r, ms)); const v = clips[%d]; const box = v.getBoundingClientRect();
if (v.classList.contains('strip-photo')) { if (box.left > innerWidth - 40 || box.right < 40) return 'off screen'; scrollTo(0, 0); }
else v.scrollIntoView({ block: 'center' });
let from = null; for (let i = 0; i < 110; i++) { if (!v.paused && v.readyState >= 2) {
  if (from === null) from = v.currentTime; else if (v.currentTime !== from) return 'plays'; } await w(80); }
return 'frozen: ' + v.currentSrc.split('/video/').pop();"""


def call(method, path, body=None):
    req = urllib.request.Request(f'http://127.0.0.1:{port}{path}', method=method,
                                 data=None if body is None else json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json'})
    return json.load(opener.open(req, timeout=60))['value']


screen = subprocess.Popen(['Xvfb', display, '-screen', '0', '1600x1100x24'], stderr=subprocess.DEVNULL)
time.sleep(1)
driver = subprocess.Popen(['WebKitWebDriver', f'--port={port}'], env=env, stderr=subprocess.DEVNULL)
time.sleep(1.5)
try:
    caps = {'webkitgtk:browserOptions': {'binary': browser, 'args': ['--automation']}}
    session = '/session/' + call('POST', '/session', {'capabilities': {'alwaysMatch': caps}})['sessionId']
    call('POST', session + '/timeouts', {'script': 50000, 'pageLoad': 30000})
    call('POST', session + '/window/rect', {'width': width, 'height': height})
    run = lambda js: call('POST', session + '/execute/async', {'args': [], 'script':
        'const done = arguments[arguments.length - 1]; (async () => {' + js + '})().then(done, e => done(String(e)))'})
    plays, frozen = 0, []
    for page in ['/', '/work/', '/about/'] + [f'/work/{s}/' for s in slugs]:
        call('POST', session + '/url', {'url': base + page})
        for i in range(run(SCROLL)):
            result = run(PLAYS % i)
            if result == 'plays':
                plays += 1
            elif result != 'off screen':
                frozen.append((page, result))
    call('DELETE', session)
    print(size, plays, 'clips play,', len(frozen), 'do not', *frozen, sep=' ')
    sys.exit(1 if frozen else 0)
finally:
    driver.terminate()
    screen.terminate()
