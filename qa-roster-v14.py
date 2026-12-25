import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode in ['dominus','promotor','cronicas']:
  c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
  a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
  a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('[data-mode='+mode+']').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.locator('.ludus-mobile [data-page=gladiadores]').click()
  a.locator('#fighter-scope').select_option('all');assert a.locator('.ledger-fighter').count()==24
  a.locator('#fighter-more').click();assert a.locator('.ledger-fighter').count()==48
  name=a.locator('.ledger-name strong').first.inner_text();a.locator('#fighter-search').fill(name);assert a.locator('.ledger-fighter').count()>=1
  a.locator('.ledger-fighter').first.click();assert a.locator('#modal').is_visible();assert name in a.locator('#modal').inner_text()
  a.locator('#modal [data-close]').click();a.locator('#fighter-search').fill('zzzzzz');assert a.locator('.ledger-fighter').count()==0
  a.locator('#fighter-search').fill('');assert a.locator('.ledger-fighter').count()==24
  a.evaluate('window.scrollTo(0,0)');a.wait_for_timeout(300)
  if mode=='dominus':a.screenshot(path='qa-roster.png')
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
  assert not errors,errors
  c.close();print('PASS',mode)
 b.close()
