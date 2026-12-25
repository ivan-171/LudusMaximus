import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
 a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null')
 a.locator('[data-advance="30"]').first.click();a.wait_for_function('!Game.busy && Game.world.day >= 30',timeout=25000);a.locator('#modal .close').click()
 pid=a.evaluate("Game.world.fighters.find(g=>g.relations.length && !g.beast).id")
 a.evaluate("id=>profile(id,'relaciones')",pid)
 expected=a.evaluate("id=>new Set(LI.fighter(Game.world,id).relations.map(x=>x.id)).size",pid)
 assert a.locator('.relation-entry').count()==expected
 a.screenshot(path='qa-relations.png')
 a.locator('[data-profile-tab=carrera]').click();days=[int(x) for x in a.locator('.career-entry').evaluate_all("(xs)=>xs.map(x=>x.dataset.careerDay)")]
 assert days==sorted(days,reverse=True)
 a.locator('[data-profile-tab=relaciones]').click();other=int(a.locator('.relation-entry').first.get_attribute('data-profile'));name=a.evaluate('id=>LI.fighter(Game.world,id).name',other)
 a.locator('.relation-entry').first.click();assert a.locator('.profile-name').inner_text().lower()==name.lower()
 assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
 c.close();b.close();print('PASS: real relations grouped, chronology sorted, navigation to connected fighter')
