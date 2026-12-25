import os
from playwright.sync_api import sync_playwright
VIEWS=['ludus','gladiadores','arena','calendario','competiciones','mercado','mundo','rankings','historia']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode in ['dominus','promotor','cronicas']:
  for w,h in [(320,568),(393,852),(844,390),(1280,900)]:
   c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<1000)
   a=c.new_page();a.set_default_timeout(10000);errors=[];a.on('pageerror',lambda e: errors.append(str(e)))
   a.goto('http://127.0.0.1:8765/');a.locator('[data-action=new]').click();a.locator('[data-mode='+mode+']').click();a.locator('#new-form button[type=submit]').click();a.wait_for_function('Game.world!==null');a.wait_for_timeout(200)
   for k in VIEWS:
    if w<=760 or h<=500:
     if k in VIEWS[:4]:a.locator('.ludus-mobile [data-page='+k+']').click()
     else:a.locator('.ludus-mobile [data-action=tabula]').click();a.locator('.tabula-menu [data-goto='+k+']').click()
    else:a.locator('.sidebar [data-page='+k+']').click()
    assert a.evaluate('Game.page')==k
    assert a.evaluate('document.documentElement.scrollWidth <= innerWidth+2'),(w,mode,k)
   if w==393 and mode=='dominus':
    # synthetic save slot only: save twice, corrupt primary deliberately, test recovery from last good.
    a.evaluate("async()=>{LI.advance(Game.world,7);await save();LI.advance(Game.world,7);await save();}")
    sid=a.evaluate('Game.world.id');a.evaluate("""async id=>{const db=await new Promise((ok,no)=>{const r=indexedDB.open('ludus-imperium',1);r.onsuccess=()=>ok(r.result);r.onerror=no});await new Promise((ok,no)=>{let tx=db.transaction('slots','readwrite'),st=tx.objectStore('slots'),req=st.get(id);req.onsuccess=()=>{let x=req.result;x.data='corrupt';st.put(x)};tx.oncomplete=ok;tx.onerror=no});db.close()}""",sid)
    a.reload();a.locator('#li-last-resume button').click();a.wait_for_function('Game.world && Game.world.day===7')
    a.wait_for_function("document.querySelector('#save-label').textContent==='Guardado'")
    assert a.evaluate("async()=>LI.importSave((await Store.get(Game.world.id)).backup).day") == 7
    a.evaluate("async()=>{let original=Store.save;Store.save=()=>Promise.reject(Error('synthetic write failure'));await save();render();Store.save=original}")
    assert a.locator('#save-label').inner_text().lower()=='no guardado'
    a.evaluate("save()");a.wait_for_function("document.querySelector('#save-label').textContent==='Guardado'")
    # verify new worker leaves other caches and same game offline save accessible
    a.evaluate("async()=>{await caches.open('ludus-simple-otro');await navigator.serviceWorker.ready}")
    a.reload();a.locator('#li-last-resume button').click();a.wait_for_function('Game.world && Game.world.day===7')
    assert a.evaluate("caches.has('ludus-simple-otro')")
    c.set_offline(True);a.reload();a.locator('#li-last-resume button').click();a.wait_for_function('Game.world && Game.world.day===7')
   assert a.evaluate('LI.validate(Game.world)');assert not errors,errors
   c.close();print('PASS',mode,w)
 b.close()
