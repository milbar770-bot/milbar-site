/* באנר עוגיות: Google Analytics נטען רק אחרי אישור. כדי להפעיל, מכניסים כאן את מזהה המדידה (Google tag, GTM-XXXX) */
(function(){
var GA_ID='GTM-TN66RGN7';
var K='milbar-consent';
if(!GA_ID)return;
function load(){if(window.gtag)return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GA_ID;document.head.appendChild(s)}
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
var css=document.createElement('style');
css.textContent='.ck{position:fixed;inset-inline:16px;bottom:16px;z-index:60;max-width:560px;margin-inline:auto;background:#121820;color:#fff;border:1px solid #ff7900;border-radius:14px;padding:16px 18px;box-shadow:0 8px 30px #000a;font:15px/1.6 Heebo,Arial,sans-serif}.ck p{margin:0 0 12px}.ck a{color:#ffb066;text-decoration:underline}.ck .row{display:flex;gap:10px;flex-wrap:wrap}.ck button{font:inherit;font-weight:800;border-radius:10px;padding:8px 18px;cursor:pointer;border:2px solid #ff7900}.ck .yes{background:#ff7900;color:#000}.ck .no{background:transparent;color:#fff}';
document.head.appendChild(css);
function banner(){if(document.getElementById('ck'))return;var b=document.createElement('div');b.className='ck';b.id='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','הסכמה לעוגיות');
b.innerHTML='<p>נשמח להשתמש בעוגיות סטטיסטיקה (Google Analytics) כדי לשפר את האתר. אפשר לסרב והאתר ימשיך לעבוד כרגיל. פרטים ב<a href="/privacy.html">מדיניות הפרטיות</a></p><div class="row"><button type="button" class="yes">מאשר/ת</button><button type="button" class="no">לא, תודה</button></div>';
document.body.appendChild(b);
b.querySelector('.yes').onclick=function(){set('yes');b.remove();load()};
b.querySelector('.no').onclick=function(){set('no');b.remove()};
b.querySelector('.yes').focus({preventScroll:true})}
var c=get();if(c==='yes')load();else if(c!=='no')banner();
var f=document.querySelector('footer .copy')||document.querySelector('footer');if(f){var a=document.createElement('a');a.href='#';a.textContent='הגדרות עוגיות';a.style.marginInlineStart='8px';a.onclick=function(e){e.preventDefault();banner()};f.appendChild(document.createTextNode(' · '));f.appendChild(a)}
})();
