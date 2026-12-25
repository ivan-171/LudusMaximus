import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
 a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('[data-mode=cronicas]').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null')
 # create two years of actual engine history; no fixture inventions
 a.evaluate("LI.advance(Game.world,720)")
 a.locator('.ludus-mobile [data-action=tabula]').click();a.locator('.tabula-menu [data-goto=historia]').click()
 assert a.locator('.annales-cover b').inner_text().replace('.','')==str(a.evaluate('Game.world.news.length'))
 a.locator('#ann-search').fill('zzzzzz');assert a.locator('.ann-row').count()==0;a.locator('#ann-search').fill('')
 a.locator('[data-history-tab=bouts]').click();assert a.locator('.ann-row').count()==30
 a.locator('#ann-more').click();assert a.locator('.ann-row').count()==60
 a.locator('#ann-year').select_option('1');assert a.locator('.ann-row').count()==30
 assert all(' / 1 A.I.' in x for x in a.locator('.ann-row time').all_inner_texts())
 a.locator('.ann-row [data-replay]').first.click();assert a.locator('#modal').is_visible();a.locator('#modal .close').click()
 a.locator('[data-history-tab=seasons]').click();assert a.locator('.season').count()==2
 assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
 c.close();b.close();print('PASS: 720 days, retained news, all match records, pagination, year filter, historical act and seasons')
