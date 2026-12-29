const assetBase = new URL('.', document.currentScript.src);
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  }
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
  menu.addEventListener('click', () => setMenu(!isOpen()));
  document.addEventListener('click', event => {
    if (isOpen() && !menu.contains(event.target) && !navigation.contains(event.target)) setMenu(false);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    menu.focus();
  });
}

const cats=document.querySelector('#cats');function clearCats(){document.querySelectorAll('.cat-company').forEach(x=>x.remove());cats.setAttribute('aria-pressed','false');cats.setAttribute('aria-label','Add a little cat company');cats.title='Add a little cat company';}cats.addEventListener('click',()=>{if(cats.getAttribute('aria-pressed')==='true'){clearCats();return;}cats.setAttribute('aria-pressed','true');cats.setAttribute('aria-label','Hide the cats');cats.title='Hide the cats';const places=[...document.querySelectorAll('main figure,main .intro,main .cards,.page-heading,main .history-section,main .founder-section,footer')].slice(0,8);places.forEach((place,index)=>{const row=document.createElement('div');row.className='cat-company';row.setAttribute('aria-hidden','true');const pose=['sit','rest','stretch'][index%3];row.classList.add('cat-'+pose,'cat-position-'+(index%2));const icon=document.createElement('img');icon.src=new URL('cat-'+pose+'.webp',assetBase).href;icon.alt='';row.append(icon);place.append(row);});});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cats.getAttribute('aria-pressed')==='true')clearCats();});
