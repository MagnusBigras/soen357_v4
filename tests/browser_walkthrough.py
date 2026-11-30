import subprocess,time,sys,os,re
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=None

errors=[];failures=[];passed=[]
base='about:blank'
files=['data.js','logic.js','store.js','ui.js','router.js','screens-pantry.js','screens-meals.js','screens-grocery.js','screens-profile.js','app.js']
def load_page(page):
    html=(root/'index.html').read_text()
    html=re.sub(r'<script[^>]*src="[^"]+"[^>]*></script>', '', html)
    page.set_content(html)
    page.add_style_tag(content=(root/'css/styles.css').read_text())
    page.evaluate("""() => {
      const makeStorage = () => {let map=new Map();return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)}};
      Object.defineProperty(window,'localStorage',{configurable:true,value:makeStorage()});
      Object.defineProperty(window,'sessionStorage',{configurable:true,value:makeStorage()});
      sessionStorage.setItem('soen357-v3-test-date','2026-11-05');
      location.hash='#/pantry';
    }""")
    for file in files:
      page.add_script_tag(content=(root/'js'/file).read_text())

def capture(page,filename):
  page.evaluate("""() => {const st=document.createElement('style');st.id='capture-full-app';st.textContent='.app{height:auto!important;min-height:100vh!important;overflow:visible!important} main{overflow:visible!important;flex:initial!important} #toast{display:none!important}';document.head.appendChild(st)}""")
  page.screenshot(path=str(filename),full_page=True)
  page.evaluate("""() => document.querySelector('#capture-full-app')?.remove()""")

try:
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,**({'executable_path':'/usr/bin/chromium','args':['--no-sandbox']} if Path('/usr/bin/chromium').exists() else {}))
  context=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1)
  page=context.new_page()
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('response',lambda resp:errors.append('HTTP '+str(resp.status)+' '+resp.url) if resp.status>=400 else None)
  load_page(page)
  page.wait_for_selector('#additem')
  assert page.get_by_text('Make more of what you have.').count()==1
  passed.append('pantry dashboard')
  sc=root/'docs/V3/screenshots'
  capture(page,sc/'01_pantry_mobile.png')
  page.click('#additem');page.wait_for_selector('#ingform')
  page.fill('#iname','Zucchini');page.fill('#iqty','2');page.select_option('#iunit','units');page.select_option('#iloc','Fridge');page.select_option('#idtype','Personal reminder');page.fill('#idate','2026-11-07')
  page.click('button[type="submit"]');page.wait_for_selector('#findmeals')
  assert page.get_by_text('Use soon').count()>=2
  passed.append('add ingredient + Use soon')
  capture(page,sc/'02_pantry_use_soon_mobile.png')
  page.click('#findmeals');page.wait_for_selector('[data-meal="skillet"]')
  capture(page,sc/'03_meals_mobile.png')
  cards=page.locator('[data-meal]').all();assert cards and cards[0].get_attribute('data-meal')=='skillet'
  assert page.locator('[data-meal="peanut"]').count()==0
  passed.append('use soon ranking + allergy filter')
  page.click('[data-meal="skillet"]');page.wait_for_selector('#servplus');capture(page,sc/'04_recipe_explanation_mobile.png')
  assert '150 g' in page.locator('#ingredients').inner_text()
  page.click('#servplus'); page.wait_for_function("document.querySelector('#servvalue')?.textContent?.includes('3 servings')")
  assert '225 g' in page.locator('#ingredients').inner_text()
  passed.append('serving scaling and explanation')
  capture(page,sc/'05_serving_adjustment_mobile.png')
  page.click('#backMeals');page.wait_for_selector('[data-meal="pasta"]')
  page.click('[data-meal="pasta"]');page.wait_for_selector('#select');page.click('#select');page.wait_for_selector('#add-missing');capture(page,sc/'05b_meal_selection_confirmation_mobile.png');page.click('#add-missing')
  page.wait_for_selector('[data-gcard]');
  assert page.get_by_text('Pasta',exact=True).count()>=1
  assert '300 g' in page.locator('[data-gcard]').first.inner_text()
  passed.append('meal selection adds 300 g missing pasta')
  capture(page,sc/'06_grocery_mobile.png')
  page.click('[data-edit]');page.wait_for_selector('[id^="ginput-"]:visible')
  inp=page.locator('[id^="ginput-"]:visible').first
  inp.fill('350');page.click('[data-save]');page.wait_for_function("document.querySelector('.quantity')?.textContent?.includes('350 g')")
  passed.append('grocery quantity edits saved')
  capture(page,sc/'07_grocery_edit_mobile.png')
  page.click('[data-tab="profile"]');page.wait_for_selector('#profile')
  capture(page,sc/'08_profile_mobile.png')
  page.click('#profilehelp');page.wait_for_selector('.guide-list');
  passed.append('profile and help navigation')
  capture(page,sc/'09_help_mobile.png')
  # Desktop screenshot, exact same test context created independent
  desktop=browser.new_context(viewport={'width':1280,'height':900},device_scale_factor=1)
  d=desktop.new_page();d.on('pageerror',lambda e:errors.append('desktop '+str(e)))
  load_page(d);d.wait_for_selector('#additem');capture(d,sc/'10_pantry_desktop.png')
  d.click('#findmeals');d.wait_for_selector('[data-meal="skillet"]');capture(d,sc/'11_meals_desktop.png')
  d.click('[data-meal="skillet"]');d.wait_for_selector('#servplus');capture(d,sc/'12_recipe_desktop.png')
  d.click('#backMeals');d.wait_for_selector('[data-meal="pasta"]');d.click('[data-meal="pasta"]');d.click('#select');d.wait_for_selector('#not-now');d.click('#not-now');assert d.locator('[data-gcard]').count()==0; passed.append('V2 selection not-now confirmation retained')
  passed.append('desktop navigation and layout')
  # 320px overflow
  small=browser.new_context(viewport={'width':320,'height':650},device_scale_factor=1)
  s=small.new_page();s.on('pageerror',lambda e:errors.append('small '+str(e)))
  load_page(s);s.wait_for_selector('#additem');
  overflow=s.evaluate('document.documentElement.scrollWidth > window.innerWidth')
  assert not overflow,'horizontal overflow at 320px'
  capture(s,sc/'13_pantry_small_mobile.png')
  passed.append('320px no overflow')
  browser.close()
finally:
 if server: server.terminate();server.wait(timeout=5)
print('PASSED',len(passed),passed)
print('ERRORS',errors)
if errors:sys.exit(2)
