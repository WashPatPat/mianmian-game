"""Run with the same Python Playwright and Chromium setup as test_save.py."""
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width":390, "height":844}, reduced_motion="no-preference")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(Path("dist/index.html").resolve().as_uri())
    js = page.evaluate
    # Observe slot animations without changing their timing or effect.
    js("""() => {
        window.readSlots=()=>slots.filter(s=>s.firstChild).map(s=>
            names.indexOf(s.firstChild.getAttribute('aria-label')));
        const animate=Element.prototype.animate;
        Element.prototype.animate=function(frames,options){
            const i=slots.indexOf(this.parentElement);
            if(i>=0)events.push([i,frames[0].transform.startsWith('translate')?'fly':'pop',readSlots()]);
            return animate.call(this,frames,options);
        };
    }""")

    def deal_fixture(cards):
        js("""cards=>{
            start(0);
            window.events=[];
            state.board=cards.map((t,id)=>({id,t,x:id%6,y:Math.floor(id/6),z:1,above:[]}));
            state.total=cards.length/3;
            render();
        }""", cards)

    def check(expected):
        assert js("readSlots()")==expected and js("state.tray")==expected

    def take(n):
        for _ in range(n):
            page.locator("#board button").first.click()

    def settled():
        page.wait_for_function("!lock")

    deal_fixture([0,1,0,2,0,1,2,1,2])
    take(4)
    check([0,1,0,2])
    take(1)
    settled()
    arrival = [0,1,0,2,0]
    assert js("events.slice(-4)")==[[4,"fly",arrival]]+[[i,"pop",arrival] for i in (0,2,4)]
    check([1,2])
    page.click("#undo")
    check([0,1,0,2])
    page.click("#bag")
    check([2])
    assert js("state.reserve")==[0,1,0]
    page.locator("#reserve button").first.click()
    check([2,0])
    page.click("#undo")
    check([2])
    assert js("state.reserve")==[0,1,0]
    print("PASS mobile arrival, animation slots, undo, reserve and return")

    page.set_viewport_size({"width":1280,"height":800})
    deal_fixture([0,1,2,0,3,1,0,1,2,2,3,3])
    take(7)
    settled()
    assert js("events.slice(-4).map(e=>e[0])")==[6,0,3,6]
    check([1,2,3,1])
    assert page.is_hidden("#overlay")
    page.click("#mix")
    check([1,2,3,1])
    deal_fixture([0,1,2,0,3,1,2,1,2,0,3,3])
    take(7)
    settled()
    check([0,1,2,0,3,1,2])
    assert "收纳槽满" in page.inner_text("#title")
    assert not errors, errors
    print("PASS desktop seventh-slot match, shuffle and full tray loss")
    browser.close()
