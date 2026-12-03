import unittest, tempfile, threading, json, sys
from pathlib import Path
from datetime import datetime, timedelta
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'backend'))
import server

class APITest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp=tempfile.TemporaryDirectory();server.DB=Path(cls.temp.name)/'test.db';server.init_db()
        cls.http=server.ThreadingHTTPServer(('127.0.0.1',0),server.Handler)
        cls.url=f'http://127.0.0.1:{cls.http.server_port}/api'
        cls.thread=threading.Thread(target=cls.http.serve_forever,daemon=True);cls.thread.start()
    @classmethod
    def tearDownClass(cls):
        cls.http.shutdown();cls.http.server_close();cls.temp.cleanup()
    def request(self,path,method='GET',body=None,token=None):
        req=Request(self.url+path,data=json.dumps(body).encode() if body is not None else None,method=method,headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+token} if token else {})})
        try:
            with urlopen(req) as r:return r.status,json.load(r)
        except HTTPError as e:return e.code,json.load(e)
    def setUp(self):
        self.token=self.request('/sessions','POST',{})[1]['token']
        self.day=(datetime.now(server.TZ)+timedelta(days=3)).date().isoformat()
    def available(self):return self.request(f'/availability?salon=1&service=1&date={self.day}')[1]['slots']
    def payload(self,time):return dict(salon_id=1,service_id=1,starts_at=time,name='Taylor Test',email='taylor@example.com')
    def test_01_catalog(self):
        code,data=self.request('/salons');self.assertEqual(code,200);self.assertEqual(len(data['salons']),4)
    def test_02_booking_ownership_cancellation(self):
        slot=self.available()[0];code,b=self.request('/bookings','POST',self.payload(slot),self.token);self.assertEqual(code,201)
        self.assertNotIn(slot,self.available())
        other=self.request('/sessions','POST',{})[1]['token']
        self.assertEqual(self.request('/bookings',token=other)[1]['bookings'],[])
        self.assertEqual(self.request('/bookings/'+b['id'],'DELETE',token=other)[0],404)
        self.assertEqual(self.request('/bookings/'+b['id'],'DELETE',token=self.token)[0],200)
        self.assertIn(slot,self.available())
    def test_03_concurrent_conflict(self):
        slot=self.available()[0]
        with ThreadPoolExecutor(max_workers=2) as pool:
            results=list(pool.map(lambda _:self.request('/bookings','POST',self.payload(slot),self.token)[0],range(2)))
        self.assertEqual(sorted(results),[201,409])
    def test_04_validation(self):
        self.assertEqual(self.request('/bookings')[0],401)
        self.assertEqual(self.request('/availability?salon=1&service=1&date=2000-01-01')[0],400)
        payload=self.payload(self.available()[0]);payload['email']='not-email'
        self.assertEqual(self.request('/bookings','POST',payload,self.token)[0],400)
        self.assertEqual(self.request('/availability?salon=1&service=99&date='+self.day)[0],400)
    def test_05_duration_overlap(self):
        slot=self.available()[0];self.request('/bookings','POST',self.payload(slot),self.token)
        half=(datetime.fromisoformat(slot)+timedelta(minutes=30)).isoformat()
        self.assertNotIn(half,self.available())
        self.assertEqual(self.request('/bookings','POST',self.payload(half),self.token)[0],409)
    def test_06_restart_persistence(self):
        slot=self.available()[0];self.request('/bookings','POST',self.payload(slot),self.token)
        server.init_db()
        self.assertGreater(len(self.request('/bookings',token=self.token)[1]['bookings']),0)

if __name__=='__main__':unittest.main(verbosity=2)
