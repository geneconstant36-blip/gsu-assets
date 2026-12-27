# GSU BOOK FILM render script. Use:  SPEC=teach-one.json python3 film3.py still 2 6 12   (test frames)   |   SPEC=teach-one.json OUT=teach-one-film.mp4 python3 film3.py film   |   SPEC=teach-one.json OUT=teach-one-film-poster.jpg python3 film3.py poster
import sys,os,base64,subprocess,http.server,threading,functools
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
spec=os.environ['SPEC']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page()
    g.goto(f'http://127.0.0.1:{sv.server_port}/bookfilm.html?spec={spec}');g.evaluate('ready')
    f=lambda t:base64.b64decode(g.evaluate('t=>frame(t)',t))
    if sys.argv[1]=='poster':open(os.path.join(D,os.environ['OUT']),'wb').write(f(2.0))
    elif sys.argv[1]=='still':
        for t in sys.argv[2:]:open(os.path.join(D,os.environ.get('PRE',spec[:-5]+'-')+f'{t}.jpg'),'wb').write(f(float(t)))
    else:
        out=os.path.join(D,os.environ['OUT'])
        x=subprocess.Popen(('ffmpeg -y -v error -f mjpeg -framerate 30 -i - -an -vf scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -profile:v high -level 3.1 -crf 20 -preset slow -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart '+out+'.tmp.mp4').split(),stdin=subprocess.PIPE)
        for i in range(1200):x.stdin.write(f(i/30))
        x.stdin.close();assert x.wait()==0;os.rename(out+'.tmp.mp4',out)
    b.close()
