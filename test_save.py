"""Run with Python Playwright and Chromium. Uses a disposable browser profile."""
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    js = page.evaluate
    page.goto(Path("dist/index.html").resolve().as_uri())

    def toast(message):
        assert page.is_visible("#toast") and message in page.inner_text("#toast"), page.inner_text("#toast")

    def check(current, highest, completed=False):
        assert js("JSON.parse(localStorage['wool-progress'])") == dict(
            version=1, current=current, highest=highest, completed=completed)

    def solve(lv):
        assert js("level") == lv
        # Use the real deal and enabled tile handlers. Inspect before animation callbacks.
        result = js("""async () => {
          for(const id of state.solution){
            while(lock)await new Promise(resolve=>setTimeout(resolve,10));
            const tile=$('board').children[state.board.findIndex(p=>p.id===id)];
            if(!tile||tile.disabled)throw Error('blocked tile');
            tile.click();
          }
          return [lock,$('overlay').hidden,JSON.parse(localStorage['wool-progress']).current];
        }""")
        assert result == [True, True, min(lv+1,4)], result
        check(min(lv+1,4), min(lv+1,4), lv==4)

    toast("已自动存档")
    check(0,0)
    page.click("#sound")
    page.locator("#board button:enabled").first.click()
    assert js("state.tray.length") == 1
    page.reload()
    assert js("!sound && !state.tray.length && state.board.length===48")
    solve(0)
    page.reload()
    toast("继续第 2 关")
    assert js("level===1 && !sound")
    print("PASS mobile, first save, picking, fresh deal, win before popup, resume")
    for old, raw, expected in [
        ("3","{",3), ("1.5","null",0), ("5","{}",0), ("-1","",0),
        ("2",'{"version":1,"current":4,"highest":2,"completed":false}',2),
        ("0",'{"version":1,"current":1.5,"highest":4,"completed":false}',0),
        ("1",'{"version":1,"current":5,"highest":5,"completed":true}',1)]:
        js("([a,b])=>{localStorage['wool-lv']=a;localStorage['wool-progress']=b}",[old,raw])
        page.reload()
        check(expected,expected)
        assert js("level")==expected and js("localStorage['wool-lv']")==old
    print("PASS migration, malformed and invalid values")
    page.set_viewport_size({"width":1280,"height":800})
    for lv in range(1,5):
        solve(lv)
        page.wait_for_selector("#overlay article .primary")
        assert "已自动存档" in page.inner_text("article")
        if lv==4:
            assert "五关全过" in page.inner_text("article")
        page.click("article .primary")
    check(0,4,True)
    page.reload()
    toast("已全通关")
    assert js("level===0")
    js("""() => {
        window.writes=0;
        const write=Storage.prototype.setItem;
        Storage.prototype.setItem=function(k,v){
            if(k==='wool-progress')window.writes++;
            write.call(this,k,v);
        }
    }""")
    for selector in ["#board button:enabled","#undo","#board button:enabled","#bag","#mix","#restart","article .primary"]:
        page.locator(selector).first.click()
    check(0,4,True)
    assert js("window.writes")==0
    print("PASS all clear, replay, tools, restart and write count")
    # Trigger a loss without matching, then retry from the dialog.
    js("""() => {
        for(let i=0;i<7;i++){
            const k=state.board.findIndex((p,j)=>!$('board').children[j].disabled &&
                state.tray.filter(t=>t===p.t).length<2);
            $('board').children[k].click();
        }
    }""")
    page.get_by_text("再试一次", exact=True).click()
    assert js("level===0 && !state.tray.length && window.writes===0")
    check(0,4,True)
    print("PASS retry after loss")
    page.add_init_script("Storage.prototype.setItem=()=>{throw Error('quota')}")
    page.reload()
    solve_blocked = js("()=>{start(1);return level===1&&!saved}")
    assert solve_blocked
    check(0,4,True)
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
    page.reload()
    toast("未能存档")
    page.locator("#board button:enabled").first.click()
    assert js("state.tray.length")==1
    assert not errors, errors
    print("PASS write failure and disabled storage")
    browser.close()
