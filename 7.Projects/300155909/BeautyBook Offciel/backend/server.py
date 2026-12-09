"""BeautyBook demo API. Python 3.10+, standard library only."""
import os, json, sqlite3, uuid, re
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parents[1]
DB = Path(os.environ.get('BEAUTYBOOK_DB', ROOT / 'backend' / 'beautybook.sqlite3'))
TZ = ZoneInfo('America/Toronto')
SALONS = [
 dict(id=1,name='The Good Hair Studio',category='Hair',rating=4.9,reviews=128,address='124 Ossington Avenue, Toronto',area='Ossington',distance='1.2 km',image='salon1',tag='Community favourite',description='Good hair. Good energy. A light-filled neighbourhood studio for effortlessly beautiful cuts and colour.',services=[dict(id=1,name='Signature cut & style',duration=60,price=8500),dict(id=2,name='Blowout & finish',duration=45,price=5500),dict(id=3,name='Full colour refresh',duration=120,price=16000)]),
 dict(id=2,name='Sunday Nail Club',category='Nails',rating=4.9,reviews=96,address='88 Queen Street West, Toronto',area='Queen West',distance='2.4 km',image='salon2',tag='Little luxuries',description='A little time for yourself. Thoughtful nail care, dreamy colours, and a fresh perspective.',services=[dict(id=4,name='Signature gel manicure',duration=60,price=6500),dict(id=5,name='Classic manicure',duration=45,price=4000),dict(id=6,name='Spa pedicure',duration=60,price=7500)]),
 dict(id=3,name='Stillwater Spa',category='Massage',rating=4.8,reviews=204,address='32 Scollard Street, Toronto',area='Yorkville',distance='3.1 km',image='salon3',tag='A moment of calm',description='Leave the noise outside. Restorative treatments and unhurried rituals in a tranquil city sanctuary.',services=[dict(id=7,name='Relaxation massage',duration=60,price=12000),dict(id=8,name='Deep tissue massage',duration=90,price=16500),dict(id=9,name='Aromatherapy ritual',duration=60,price=13500)]),
 dict(id=4,name='Skin Theory',category='Skincare',rating=4.9,reviews=87,address='215 Dundas Street West, Toronto',area='Downtown',distance='1.8 km',image='salon4',tag='Glow your own way',description='Personalised skin rituals in a welcoming space. Expert care for your most confident glow.',services=[dict(id=10,name='Signature glow facial',duration=60,price=11000),dict(id=11,name='Hydrating facial',duration=45,price=9000),dict(id=12,name='Brow shape & tint',duration=30,price=4500)])]

def connect():
    db = sqlite3.connect(DB, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute('PRAGMA foreign_keys=ON')
    return db

def init_db():
    DB.parent.mkdir(parents=True, exist_ok=True)
    with connect() as db:
        db.executescript('''PRAGMA journal_mode=WAL;
        CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, created_at TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY, session_id TEXT NOT NULL REFERENCES sessions(id), salon_id INTEGER NOT NULL, service_id INTEGER NOT NULL, starts_at TEXT NOT NULL, ends_at TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'confirmed', created_at TEXT NOT NULL);
        CREATE INDEX IF NOT EXISTS booking_slots ON bookings(salon_id, starts_at, ends_at, status);''')

def service_for(salon_id, service_id):
    salon = next((s for s in SALONS if s['id'] == salon_id), None)
    service = next((s for s in salon['services'] if s['id'] == service_id), None) if salon else None
    if not service: raise ValueError('Please choose a valid service.')
    return salon, service

def slots(db, salon_id, service_id, day):
    _, service = service_for(salon_id, service_id)
    now = datetime.now(TZ)
    date = datetime.strptime(day, '%Y-%m-%d').date()
    if date < now.date() or date > now.date() + timedelta(days=30): raise ValueError('Choose a date within the next 30 days.')
    existing = db.execute("SELECT starts_at, ends_at FROM bookings WHERE salon_id=? AND status='confirmed'", (salon_id,)).fetchall()
    result = []
    for minute in range(9 * 60, 18 * 60 - service['duration'] + 1, 30):
        start = datetime(date.year,date.month,date.day,minute//60,minute%60,tzinfo=TZ)
        end = start + timedelta(minutes=service['duration'])
        if start <= now + timedelta(minutes=30): continue
        if any(start < datetime.fromisoformat(b['ends_at']) and end > datetime.fromisoformat(b['starts_at']) for b in existing): continue
        result.append(start.isoformat())
    return result

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT/'web'),**kwargs)
    def reply(self, data, status=200):
        raw=json.dumps(data).encode(); self.send_response(status)
        self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(raw)))
        self.send_header('Cache-Control','no-store'); self.end_headers(); self.wfile.write(raw)
    def body(self):
        length=int(self.headers.get('Content-Length','0'))
        if length>16384: raise ValueError('Request too large.')
        data=json.loads(self.rfile.read(length) or b'{}')
        if not isinstance(data,dict): raise ValueError('Expected a JSON object.')
        return data
    def dispatch(self, method):
        parsed=urlparse(self.path); path=parsed.path; q=parse_qs(parsed.query)
        try:
            with connect() as db:
                if path=='/api/health': return self.reply({'ok':True,'timezone':'America/Toronto','currency':'CAD'})
                if path=='/api/salons' and method=='GET': return self.reply({'salons':SALONS})
                if path=='/api/sessions' and method=='POST':
                    token=str(uuid.uuid4()); db.execute('INSERT INTO sessions VALUES (?,?)',(token,datetime.now(TZ).isoformat()))
                    return self.reply({'token':token},201)
                if path=='/api/availability' and method=='GET':
                    return self.reply({'slots':slots(db,int(q.get('salon',[0])[0]),int(q.get('service',[0])[0]),q.get('date',[''])[0])})
                token=self.headers.get('Authorization','').removeprefix('Bearer ')
                if not db.execute('SELECT id FROM sessions WHERE id=?',(token,)).fetchone(): return self.reply({'error':'Your guest session has expired. Please refresh.'},401)
                if path=='/api/bookings' and method=='GET':
                    rows=db.execute('SELECT * FROM bookings WHERE session_id=? ORDER BY starts_at',(token,)).fetchall()
                    return self.reply({'bookings':[dict(b) for b in rows]})
                if path=='/api/bookings' and method=='POST':
                    data=self.body(); sid=int(data.get('salon_id',0)); service_id=int(data.get('service_id',0))
                    salon,service=service_for(sid,service_id)
                    name=str(data.get('name','')).strip(); email=str(data.get('email','')).strip()
                    if not 2<=len(name)<=100: raise ValueError('Please enter your name (2–100 characters).')
                    if len(email)>254 or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',email): raise ValueError('Please enter a valid email address.')
                    start=str(data.get('starts_at','')); day=start[:10]
                    db.execute('BEGIN IMMEDIATE')
                    if start not in slots(db,sid,service_id,day): return self.reply({'error':'That time is no longer available. Please choose another.'},409)
                    end=(datetime.fromisoformat(start)+timedelta(minutes=service['duration'])).isoformat(); bid=str(uuid.uuid4())
                    db.execute('INSERT INTO bookings VALUES (?,?,?,?,?,?,?,?,?,?)',(bid,token,sid,service_id,start,end,name,email,'confirmed',datetime.now(TZ).isoformat()))
                    return self.reply({'id':bid,'status':'confirmed'},201)
                if path.startswith('/api/bookings/') and method=='DELETE':
                    bid=path.rsplit('/',1)[1]
                    changed=db.execute("UPDATE bookings SET status='cancelled' WHERE id=? AND session_id=? AND status='confirmed'",(bid,token)).rowcount
                    return self.reply({'ok':True} if changed else {'error':'Appointment not found.'},200 if changed else 404)
                return self.reply({'error':'Not found'},404)
        except (ValueError,TypeError,KeyError) as e: return self.reply({'error':str(e) or 'Invalid request.'},400)
        except sqlite3.Error: return self.reply({'error':'Database unavailable. Please try again.'},503)
    def do_GET(self):
        if self.path.startswith('/api/'): self.dispatch('GET')
        else: super().do_GET()
    def do_POST(self): self.dispatch('POST')
    def do_DELETE(self): self.dispatch('DELETE')

if __name__=='__main__':
    init_db(); port=int(os.environ.get('PORT',8000))
    print(f'BeautyBook listening on 0.0.0.0:{port}',flush=True)
    ThreadingHTTPServer(('0.0.0.0',port),Handler).serve_forever()
