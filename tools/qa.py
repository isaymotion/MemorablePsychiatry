import asyncio, json, subprocess, time, sys
from playwright.async_api import async_playwright
import os; ROOT=os.environ.get('MP_ROOT','.'); OUT=os.environ.get('MP_QA','_qa_shots'); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        errs=[]
        for name,vp,dark in [('phone',{'width':390,'height':844},False),('desk',{'width':1366,'height':900},True)]:
            ctx=await b.new_context(viewport=vp,color_scheme='dark' if dark else 'light',device_scale_factor=2 if name=='phone' else 1)
            pg=await ctx.new_page()
            pg.on('pageerror',lambda e: errs.append(str(e)))
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
            # seed old-version data to test migration
            await pg.goto('http://127.0.0.1:8765/index.html#/')
            await pg.evaluate("""()=>{localStorage.clear();localStorage.setItem('pmr-review-v2',JSON.stringify({"24":{"rating":"hard","interval":1,"lastReviewed":"2026-12-10T00:00:00Z","nextReview":"2026-12-11T00:00:00Z","reviewCount":1}}));localStorage.setItem('pmr-hearts-v1','[24,242]');localStorage.setItem('pmr-quiz-v3',JSON.stringify({attempts:2,best:80,lastScore:70,lastTotal:10,missed:[1,2]}))}""")
            await pg.reload(); await pg.wait_for_timeout(500)
            keys=await pg.evaluate("Object.keys(localStorage)")
            print(name,'keys after migration',keys)
            await pg.screenshot(path=f'{OUT}/{name}-home.png',full_page=True)
            for h in ['#/cards','#/cards/start/due']:
                await pg.goto('http://127.0.0.1:8765/index.html'+h); await pg.wait_for_timeout(400)
            print(name,'url',pg.url)
            await pg.screenshot(path=f'{OUT}/{name}-card-front.png')
            await pg.click('[data-flip]'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{OUT}/{name}-card-back.png')
            await pg.click('[data-rate="easy"]'); await pg.wait_for_timeout(300)
            print(name,'after rate',(await pg.inner_text('#main'))[:80].replace(chr(10),' '))
            # PD set
            await pg.goto('http://127.0.0.1:8765/index.html#/cards/start/set/7'); await pg.wait_for_timeout(400)
            await pg.keyboard.press('Space'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{OUT}/{name}-pd-back.png')
            await pg.goto('http://127.0.0.1:8765/index.html#/quiz/start/mixed'); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'{OUT}/{name}-quiz.png')
            await pg.click('[data-pick="0"]'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{OUT}/{name}-quiz-fb.png',full_page=True)
            for i in range(9):
                await pg.click('[data-qnext]'); await pg.wait_for_timeout(150); await pg.click('[data-pick="1"]'); await pg.wait_for_timeout(100)
            await pg.click('[data-qnext]'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{OUT}/{name}-quiz-done.png')
            for h,n in [('#/browse','browse'),('#/browse/6','browse6'),('#/m/24','detail'),('#/m/1402','dsm1402'),('#/m/1101','dsm1101'),('#/browse/7','browse7'),('#/m/144','detail144'),('#/progress','progress'),('#/sheets','sheets'),('#/about','about'),('#/whats-new','news')]:
                await pg.goto('http://127.0.0.1:8765/index.html'+h); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f'{OUT}/{name}-{n}.png',full_page=(n in ('progress','dsm1402')))
            ov=await pg.evaluate("document.documentElement.scrollWidth>window.innerWidth")
            print(name,'overflow',ov)
            # check all cards render without error
            n=await pg.evaluate("""async()=>{let bad=[];for(const m of window.MNEMONICS){location.hash='#/m/'+m.id;await new Promise(r=>setTimeout(r,5));if(!document.querySelector('.fc__q'))bad.push(m.id)}return bad}""")
            print(name,'bad detail',n)
            await ctx.close()
        print('ERRORS',errs)
        await b.close()
asyncio.run(main()); srv.terminate()
