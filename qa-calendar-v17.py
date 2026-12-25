import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
 a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.locator('.ludus-mobile [data-page=calendario]').click()
 a.locator('[data-cal-nav="1"]').click();assert 'Mes 2' in a.locator('.calendar-month').inner_text();assert a.evaluate('Game.world.day')==0
 a.locator('[data-cal-day="35"]').click();a.locator('[data-cal-plan="35"]').click()
 assert a.locator('[name=delay]').input_value()=='35'
 a.locator('#event-form [name=ids]').nth(0).check();a.locator('#event-form [name=ids]').nth(1).check();a.locator('#event-form button[type=submit]').click()
 a.wait_for_function('Game.world.events.length===1');assert a.evaluate('Game.world.events[0].day')==35
 a.locator('#modal .close').click()
 a.locator('[data-cal-day="35"]').click();a.locator('[data-cal-plan="35"]').click()
 a.locator('#event-form [name=ids]').nth(2).check();a.locator('#event-form [name=ids]').nth(3).check();a.locator('#event-form button[type=submit]').click()
 a.wait_for_function('Game.world.events.length===2')
 a.locator('#modal .close').click()
 assert '2 citas' in a.locator('[data-cal-day="35"]').inner_text()
 a.locator('[data-cal-day="35"]').click();assert a.locator('.calendar-day-events [data-event]').count()==2
 a.locator('#modal .close').click();a.locator('[data-cal-today]').click();assert 'Mes 1' in a.locator('.calendar-month').inner_text();assert a.evaluate('Game.world.day')==0
 a.locator('[data-cal-nav="1"]').click();a.screenshot(path='qa-fasti.png')
 assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
 c.close();b.close();print('PASS: calendar browse without advancing, program two events for same date, agenda lists both, back today')
