import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode in ['dominus','promotor','cronicas']:
  c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
  a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
  a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('[data-mode='+mode+']').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null')
  a.locator('.finance-link').click();assert a.locator('.finance-total').is_visible()
  if mode!='cronicas':
   assert a.locator('.finance-estimate-grid>div').count()==3
   forecast=a.evaluate('financeForecast(Game.world)');assert forecast['cost']>0 and forecast['income']>0
  else:assert 'observación' in a.locator('.finance-estimate').inner_text()
  a.locator('#modal .close').click()
  a.locator('[data-advance="30"]').first.click();a.wait_for_function('!Game.busy && Game.world.day >= 30',timeout=25000)
  a.locator('#modal .close').click();a.locator('.finance-link').click()
  if mode!='cronicas':assert a.locator('.finance-table-entry').count()>=2
  if mode=='dominus':a.screenshot(path='qa-finances.png')
  assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
  c.close();print('PASS',mode)
 b.close()
