// MORAYA photos: [file on Wikimedia Commons, photographer, licence]
(function(){
const P={
Fes:['Fes Bab Bou Jeloud 2011.jpg','Bjørn Christian Tørrissen','BY-SA 3.0'],
Marrakech:['Koutoubia Mosque (7161021485).jpg','Jorge Lascar','BY 2.0'],
Tangier:['Kasbah, Tánger, Marruecos, 2015-12-11, DD 27.JPG','Diego Delso','BY-SA 4.0'],
Agadir:['Agadir bay.jpg','AJSPARK4444','BY-SA 4.0'],
Chefchaouen:['Inhabitants of the blue city 3.jpg','Sergey Pesterev','BY-SA 4.0'],
Essaouira:['Skala du Port, Essaouira 03.jpg','Adam Harangozó','BY-SA 4.0'],
Rabat:['Kasbah des Oudayas à Rabat.jpg','TheUmpteenthPostwoman','BY-SA 4.0'],
Casablanca:['Mosquée Hassan II (Casablanca).jpg','Hraf67','BY-SA 3.0'],
Ouarzazate:['Kasbah Taourirt in Ouarzazate 2011.jpg','Bjørn Christian Tørrissen','BY-SA 3.0'],
Merzouga:['Merzouga Dunes 2011.jpg','Bjørn Christian Tørrissen','BY-SA 3.0']};
const enc=f=>encodeURIComponent(f.replace(/ /g,'_'));
const page=c=>'https://commons.wikimedia.org/wiki/File:'+enc(P[c][0]);
const remote=c=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+enc(P[c][0])+'?width=960';
const deed=l=>'https://creativecommons.org/licenses/'+l.toLowerCase().replace(' ','/')+'/';
// 1) your own copy in images/  2) Wikimedia  3) keep the zellige pattern
function photo(c){const i=new Image();i.alt=c;i.className='ph';i.loading='lazy';
i.onerror=()=>{if(!i.dataset.r){i.dataset.r=1;i.src=remote(c)}else i.remove()};
i.src='images/'+c.toLowerCase()+'.jpg';return i}
const credit=c=>`${c}: <a href="${page(c)}">photo</a> by ${P[c][1]}, <a href="${deed(P[c][2])}">CC ${P[c][2]}</a>`;
const app=document.getElementById('app');
function decorate(){
app.querySelectorAll('a.city').forEach(a=>{const c=a.getAttribute('href').slice(6),box=a.querySelector('.art');
if(P[c]&&box&&!box.dataset.done){box.dataset.done=1;box.append(photo(c))}});
const h=location.hash.slice(1),city=h.startsWith('city-')?h.slice(5):'';
const list=P[city]?[city]:(!h||h=='home'||h=='explore')?Object.keys(P):[];
if(!list.length||app.querySelector('.credits'))return;
if(city){const d=document.createElement('div');d.className='art banner';d.append(photo(city));app.prepend(d)}
const s=document.createElement('details');s.className='credits';
s.innerHTML='<summary>Photo credits and licences</summary>'+list.map(credit).join('<br>')+'<br>Photos are cropped to fit.';app.append(s)}
const st=document.createElement('style');
st.textContent='.city .art{height:auto;aspect-ratio:4/3;overflow:hidden}.ph{display:block;width:100%;height:100%;object-fit:cover}.banner{aspect-ratio:16/9;max-height:340px;width:100%;border-radius:14px;overflow:hidden;border:3px solid #D0AD72}.credits{font-size:.8rem;margin-top:18px;overflow-wrap:anywhere}';
document.head.append(st);
new MutationObserver(decorate).observe(app,{childList:true});decorate();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
