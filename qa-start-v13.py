import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode in ['dominus','promotor','cronicas']:
  c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
  a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
  a.goto('http://127.0.0.1:8765/');assert not a.locator('#li-last-resume').is_visible()
  a.locator('[data-action=new]').click();a.locator('[data-mode='+mode+']').click()
  assert not a.locator('[name=seed]').is_visible()
  a.locator('.li-new-advanced summary').click();assert a.locator('[name=seed]').is_visible();a.locator('.li-new-advanced summary').click()
  a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');assert a.evaluate('Game.world.config.mode')==mode
  a.locator('[data-advance="7"]').first.click();a.wait_for_function('!Game.busy && Game.world.day >= 7',timeout=25000);a.wait_for_timeout(500)
  a.reload();a.locator('#li-last-resume').wait_for(state='visible');assert a.locator('#li-resume-detail').inner_text().endswith('8 / 1 / 1 A.I.')
  if mode=='dominus':a.screenshot(path='qa-resume.png')
  a.locator('#li-last-resume button').click();a.wait_for_function('Game.world && Game.world.day===7')
  assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
  c.close();print('PASS',mode)
 b.close()
