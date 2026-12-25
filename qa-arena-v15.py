import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 c=b.new_context(viewport={'width':393,'height':852},has_touch=True,is_mobile=True)
 a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.locator('.ludus-mobile [data-page=arena]').click()
 assert a.locator('.arena-challenger').count()==2
 x=a.locator('#arena-a option').nth(1).get_attribute('value');a.locator('#arena-a').select_option(x)
 assert a.locator('#arena-b option[value="'+x+'"]').count()==0
 assert a.locator('#arena-b').input_value()!=x
 pair=a.evaluate("()=>{let w=Game.world,own=LI.roster(w,1).filter(g=>LI.available(w,g));for(const g of own){let champ=LI.fighter(w,w.champions[g.class]),other=LI.active(w).find(x=>x.id!==g.id&&x.id!==champ?.id&&x.class===g.class&&LI.available(w,x));if(champ&&champ.id!==g.id&&LI.available(w,champ)&&other)return [g.id,champ.id,other.id]}return null}")
 assert pair
 a.locator('#arena-a').select_option(str(pair[0]));a.locator('#arena-b').select_option(str(pair[1]));assert a.locator('#arena-title').is_enabled()
 a.locator('#arena-title').check();a.locator('#arena-b').select_option(str(pair[2]));assert a.locator('#arena-title').is_disabled() and not a.locator('#arena-title').is_checked()
 a.wait_for_timeout(300);a.screenshot(path='qa-arena-before.png')
 count=a.evaluate('Game.world.stats.bouts')
 a.locator('[data-action=fight-quick]').click()
 assert a.evaluate('Game.world.stats.bouts')==count+1
 assert a.locator('#modal .win-banner').is_visible()
 a.locator('#modal [data-action=replay-last]').click()
 a.locator('[data-action=skip]').click()
 a.locator('#fight-result .win-banner').wait_for(state='visible')
 assert a.evaluate('Game.world.stats.bouts')==count+1
 assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
 a.screenshot(path='qa-arena-result.png');print('PASS: opponent exclusion, one quick duel, exact replay without duplicate fixture')
 c.close();b.close()
