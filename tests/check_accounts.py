"""End-to-end checks for sign-in, purchases, access, progress, worksheets, certificates and the Stripe webhook.
Run against a local preview (npm run build && npx astro preview) with .dev.vars containing
SITE_URL=http://localhost:4321, DEV_SHOW_LINK=1 and STRIPE_WEBHOOK_SECRET=whsec_localtest123."""
import hashlib, hmac, json, re, sys, time, uuid
import requests

B = 'http://localhost:4321'
SECRET = b'whsec_localtest123'
H = {'Origin': B}
TAG = uuid.uuid4().hex[:8]
fails = []

def check(name, cond, extra=''):
    print(('ok   ' if cond else 'FAIL ') + name + (f'  ({extra})' if extra and not cond else ''))
    if not cond: fails.append(name)

def hook(type_, obj, eid=None, secret=SECRET, ts=None):
    evt = {'id': eid or f'evt_{uuid.uuid4().hex}', 'type': type_, 'data': {'object': obj}}
    body = json.dumps(evt); t = str(ts or int(time.time()))
    sig = hmac.new(secret, f'{t}.{body}'.encode(), hashlib.sha256).hexdigest()
    return requests.post(B + '/api/stripe/webhook/', data=body, headers={'Stripe-Signature': f't={t},v1={sig}'}), evt['id']

def session_obj(email, product, sid, pi, amount=3900):
    return {'id': sid, 'mode': 'payment', 'payment_status': 'paid', 'customer_details': {'email': email}, 'metadata': {'product': product}, 'amount_total': amount, 'currency': 'eur', 'payment_intent': pi}

def signin(email):
    s = requests.Session()
    r = s.post(B + '/login/', data={'email': email, 'next': '/account/'}, headers=H)
    m = re.search(r'token=([^"&]+)"', r.text)
    assert m, 'no dev link: is DEV_SHOW_LINK=1 set?'
    r = s.post(B + '/auth/verify/', data={'token': m.group(1)}, headers=H, allow_redirects=False)
    return s, m.group(1), r

email = f'buyer{TAG}@example.com'
course = 'ai-video-ads'
lessons = ['what-makes-an-ad-sell', 'prepare-the-photo', 'video-prompt-formula', 'ad-1-product-reveal', 'ad-2-review-style', 'ad-3-problem-solution', 'same-character-every-ad', 'edit-in-capcut', 'post-test-keep-winner']

# Signed out
r = requests.get(B + '/account/', allow_redirects=False); check('account needs sign-in', r.status_code == 302 and '/login/' in r.headers['location'])
r = requests.get(B + f'/course/{course}/{lessons[1]}/', allow_redirects=False); check('paid lesson needs sign-in', r.status_code == 302)
r = requests.get(B + f'/course/{course}/{lessons[0]}/'); check('free lesson open to all', r.status_code == 200 and 'Get the whole course' in r.text)

# Sign-in
r = requests.post(B + '/login/', data={'email': 'x@y.com'}); check('sign-in post without origin is refused', 'reload the page' in r.text)
r = requests.post(B + '/login/', data={'email': 'x@y.com'}, headers={'Origin': 'https://evil.example'}); check('sign-in post from other site is refused', r.status_code == 403 or 'reload the page' in r.text)
r = requests.post(B + '/login/', data={'email': 'x@y.com'}, headers={'Sec-Fetch-Site': 'same-origin'}); check('same-origin fetch metadata accepted', 'Check your inbox' in r.text)
s, tok, r = signin(email); check('sign-in link signs in', r.status_code == 303 and 'lbl_session' in s.cookies)
r = s.post(B + '/auth/verify/', data={'token': tok}, headers=H); check('used link is refused', 'already used' in r.text)
r = requests.get(B + '/account/'); 
r = s.get(B + '/account/'); check('empty account state', 'Nothing here yet' in r.text)

# Webhook security and idempotency
r, _ = hook('checkout.session.completed', session_obj(email, f'course-{course}', f'cs_{TAG}', f'pi_{TAG}'), secret=b'wrong'); check('bad signature rejected', r.status_code == 400)
r, _ = hook('checkout.session.completed', session_obj(email, f'course-{course}', f'cs_{TAG}', f'pi_{TAG}'), ts=int(time.time()) - 1000); check('old signature rejected', r.status_code == 400)
r, eid = hook('checkout.session.completed', session_obj(email.upper(), f'course-{course}', f'cs_{TAG}', f'pi_{TAG}')); check('purchase granted', r.json().get('outcome') == 'granted', r.text)
r, _ = hook('checkout.session.completed', session_obj(email, f'course-{course}', f'cs_{TAG}', f'pi_{TAG}'), eid=eid); check('same event processed once', r.json().get('duplicate') is True)
r, _ = hook('checkout.session.completed', {**session_obj(email, 'nope', f'cs_u{TAG}', f'pi_u{TAG}')}); check('unknown product flagged', r.json().get('outcome') == 'unknown_product')
r, _ = hook('checkout.session.completed', {**session_obj(email, f'course-{course}', f'cs_p{TAG}', f'pi_p{TAG}'), 'payment_status': 'unpaid'}); check('unpaid session grants nothing', r.json().get('outcome') == 'pending')

# Access and progress
r = s.get(B + f'/course/{course}/'); check('course home for buyer', 'Start the course' in r.text)
r = s.get(B + f'/course/{course}/{lessons[1]}/'); check('paid lesson for buyer', r.status_code == 200 and 'Prepare your product photo' in r.text)
r = s.post(B + '/api/progress/', json={'course': course, 'lesson': lessons[1], 'steps': ['shoot.light', 'evil']}, headers=H); check('checklist saves only real steps', r.json().get('steps') == ['shoot.light'])
r = s.post(B + '/api/progress/', json={'course': course, 'lesson': lessons[1], 'done': True}, headers={'Origin': 'https://evil.example'}); check('cross-site progress refused', r.status_code == 403)
r = s.post(B + '/api/progress/', json={'course': 'first-ai-agent', 'lesson': 'what-youll-build', 'done': True}, headers=H); check('progress on unowned course refused', r.status_code == 403)
r = s.post(B + '/api/worksheet/', json={'course': course, 'lesson': lessons[0], 'id': 'offer', 'data': {'product': 'Juice', 'evil': 'x'}}, headers=H); check('worksheet saves', r.json().get('ok') is True)
r = s.get(B + f'/course/{course}/{lessons[0]}/'); check('worksheet answer comes back from the account', '&quot;product&quot;:&quot;Juice&quot;' in r.text and 'evil' not in r.text.split('data-saved')[1][:200] if 'data-saved' in r.text else False)

# Quiz and certificate rules
r = s.post(B + '/api/quiz/', json={'course': course, 'answers': [2, 2, 2, 2, 2, 2, 2, 2, 2]}, headers=H); j = r.json()
check('failed quiz hides the answer key', j.get('passed') is False and all(x['answer'] is None and x['why'] is None for x in j['results'] if not x['correct']), r.text)
r = s.post(B + '/api/quiz/', json={'course': course, 'answers': [0, 2, 1, 2, 0, 1, 1, 0, 2]}, headers=H); check('quiz pass', r.json().get('passed') is True, r.text)
r = s.get(B + f'/course/{course}/certificate/'); check('certificate needs every lesson', 'Almost there' in r.text and 'Lessons left' in r.text)
for l in lessons: s.post(B + '/api/progress/', json={'course': course, 'lesson': l, 'done': True}, headers=H)
r = s.get(B + f'/course/{course}/certificate/'); check('certificate asks for a name', 'Create my certificate' in r.text)
r = s.post(B + '/api/profile/', data={'name': 'Test Buyer', 'back': f'/course/{course}/certificate/'}, headers=H); cid = re.search(r'Certificate ([A-Z0-9]{8,})', r.text)
check('certificate issued with random id', bool(cid) and 'Test Buyer' in r.text)
if cid:
    r = requests.get(B + f'/verify/{cid.group(1)}/'); check('public certificate check works', 'This certificate is genuine' in r.text and 'Test Buyer' in r.text)
r = requests.get(B + '/verify/NOTREAL123/'); check('unknown certificate is 404', r.status_code == 404)

# Refunds and disputes
r, _ = hook('charge.refunded', {'payment_intent': f'pi_{TAG}', 'amount': 3900, 'amount_refunded': 1000, 'refunded': False}); check('partial refund recorded', r.json().get('outcome') == 'refunded_partial')
r = s.get(B + f'/course/{course}/{lessons[1]}/', allow_redirects=False); check('partial refund keeps access', r.status_code == 200)
r, _ = hook('charge.dispute.created', {'payment_intent': f'pi_{TAG}', 'reason': 'fraudulent'}); check('dispute pauses access', r.json().get('outcome') == 'access_paused')
r = s.get(B + f'/course/{course}/{lessons[1]}/', allow_redirects=False); check('no access during dispute', r.status_code == 302)
r, _ = hook('charge.dispute.closed', {'payment_intent': f'pi_{TAG}', 'status': 'won'}); check('dispute won restores access', r.json().get('outcome') == 'access_restored')
r = s.get(B + f'/course/{course}/{lessons[1]}/', allow_redirects=False); check('access back after dispute won', r.status_code == 200)
r, _ = hook('charge.refunded', {'payment_intent': f'pi_{TAG}', 'amount': 3900, 'amount_refunded': 3900, 'refunded': True}); check('full refund recorded', r.json().get('outcome') == 'refunded_full')
r = s.get(B + f'/course/{course}/{lessons[1]}/', allow_redirects=False); check('full refund removes access', r.status_code == 302)

# Pack
hook('checkout.session.completed', session_obj(email, 'pack-ai-builder-pack', f'cs_k{TAG}', f'pi_k{TAG}', 13900))
r = s.get(B + '/account/'); check('pack unlocks 4 courses', r.text.count('class="acc-card"') == 4)

# Sessions and deletion
s2, _, _ = signin(email)
r = s.post(B + '/logout/', data={'everywhere': '1'}, headers=H, allow_redirects=False); check('sign out everywhere', r.status_code == 303)
r = s2.get(B + '/account/', allow_redirects=False); check('other device signed out too', r.status_code == 302)
s3, _, _ = signin(email)
r = s3.post(B + '/account/delete/', data={'confirm': 'wrong@example.com'}, headers=H); check('delete needs typed email', 'exactly as shown' in r.text)
r = s3.post(B + '/account/delete/', data={'confirm': email}, headers=H, allow_redirects=False); check('account deleted', r.status_code == 303)
s4, _, _ = signin(email); r = s4.get(B + '/account/'); check('purchases kept, progress gone after deletion', r.text.count('class="acc-card"') == 4 and 'Not started' in r.text)

# Headers
r = s4.get(B + '/account/'); check('security headers on server pages', 'frame-ancestors' in r.headers.get('content-security-policy', '') and r.headers.get('x-frame-options') == 'DENY')
r = requests.get(B + '/robots.txt'); check('robots keeps private areas out', 'Disallow: /course/' in r.text)

print(f'\n{len(fails)} failed' if fails else '\nALL ACCOUNT CHECKS PASSED')
sys.exit(1 if fails else 0)
