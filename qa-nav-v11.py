import os
from playwright.sync_api import sync_playwright
VIEWS=['ludus','gladiadores','arena','calendario','competiciones','mercado','mundo','rankings','historia']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode in ['dominus','promotor','cronicas']:
  for w,h in [(320,568),(393,852)]:
   c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
   a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
   a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('[data-mode='+mode+']').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.wait_for_timeout(300)
   assert a.locator('.ludus-mobile button').count()==5
   for k in VIEWS:
    if k in VIEWS[:4]:a.locator('.ludus-mobile [data-page='+k+']').click()
    else:a.locator('.ludus-mobile [data-action=tabula]').click();a.locator('.tabula-menu [data-goto='+k+']').click()
    assert a.evaluate('Game.page')==k
    assert a.evaluate('document.documentElement.scrollWidth <= innerWidth+2'),(w,mode,k)
   a.locator('.ludus-mobile [data-page=ludus]').click()
   # touch through empty page heading switches page, never swipes on controls.
   box=a.locator('.page-head h1').bounding_box();y=box['y']+box['height']/2
   sess=c.new_cdp_session(a);sess.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':w*.7,'y':y}]})
   for x in [w*.6,w*.5,w*.4,w*.3]:sess.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y}]})
   sess.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});a.wait_for_timeout(80)
   assert a.evaluate('Game.page')=='gladiadores',(mode,w,a.evaluate('Game.page'))
   a.locator('.ludus-mobile [data-page=ludus]').click()
   a.locator('[data-advance="7"]').first.click();a.wait_for_function('!Game.busy && Game.world.day >= 7',timeout=25000)
   a.wait_for_timeout(300);assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
   if mode=='dominus' and w==393:a.screenshot(path='qa-ludus-home.png')
   c.close();print('PASS',mode,w)
 b.close()
