import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for w,h in [(320,568),(393,852),(1280,900)]:
  c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<1000)
  a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
  a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.wait_for_timeout(300)
  assert a.locator('.roman-pin').count()==9 and a.locator('.facility-line').count()==9
  for i in range(9):
   a.locator('.facility-line[data-building="'+str(i)+'"]').click()
   assert a.locator('.facility-stamp').is_visible()
   a.locator('#modal [data-close]').click()
  a.locator('.roman-pin[data-building="0"]').click()
  assert a.locator('.facility-stamp').is_visible()
  cash=a.evaluate('Game.world.cash');lv=a.evaluate('LI.school(Game.world,1).fac[0]')
  a.locator('[data-upgrade="0"]').click()
  assert a.evaluate('LI.school(Game.world,1).fac[0]')==lv+1
  assert a.evaluate('Game.world.cash')<cash
  assert a.locator('.roman-pin[data-building="0"]').get_attribute('aria-label').endswith(str(lv+1))
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errors,errors
  a.evaluate('window.scrollTo(0,0)');a.wait_for_timeout(400)
  a.screenshot(path='qa-facilities-'+str(w)+'.png')
  c.close();print('PASS',w)
 b.close()
