import hashlib, hmac, time, base64, json
SECRET = b'dev_secret'

def make_token(payload, exp_s=3600):
    data = payload.copy(); data['exp'] = int(time.time()) + exp_s
    raw = json.dumps(data, separators=(',',':')).encode()
    sig = hmac.new(SECRET, raw, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(raw + b'.' + sig).decode()
