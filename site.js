'use strict';
const artists=[{"slug": "michael-kay-klindt-aka-scoob", "name": "\u2018Michael Kay\u2019 Klindt aka Scoob", "bio": "\u2018Michael Kay\u2019 Klindt, aka Scoob, has been writing, recording, and performing Hip Hop music since 1992 at the early age 13."}, {"slug": "ratie-d", "name": "Ratie D", "bio": "Ratie D is a Zimbabwean singer and songwriter who aspires to spread love and light through her music."}, {"slug": "samira", "name": "Samira Lobby", "bio": "Samira Lobby is an American singer based in Eugene, OR. Born on February 10th, 1992, Lobby has been recording music and performing at live shows in Eugene since her childhood."}, {"slug": "m5", "name": "m5 vibe", "bio": "A poet, songwriter, hip hop artist, Army veteran and Georgia native, m5 vibe began his career on stage performing at spoken word events."}, {"slug": "jorah-lafleur", "name": "Jorah LaFleur", "bio": "Jorah LaFleur is a writer/performer who enjoys wearing many different hats. She finds herself on stage as a spoken word poet, event emcee, actor, and interviewer. She has been exploring the delights and challenges of writing and performing for over twenty years."}, {"slug": "sage", "name": "Sage", "bio": "Sage has been building beats for over 25 years. He has established himself as a northwest hip hop pioneer and producer for legendary groups such as The Organics, Dirt Bag Foundation and We Tribe."}, {"slug": "matt-calkins", "name": "Matt Calkins", "bio": "Saxophonist Matt Calkins from Eugene Or, was once described as \u201cwhat angels sound like when they break dance.\u201d (Serena Markstrom, Register Guard) Living in Corvallis Or. in the 90\u2019s allowed him to be part of a music scene that wasn\u2019t afraid to be dense, aggressive, and funky."}, {"slug": "dorian-crow", "name": "Dorian Crow", "bio": "Dorian is the Crow in SageCrow. An upright bassist and a graduate in jazz performance at the University of Oregon, he brought musicians together across jazz, rock, soul and hip hop. Michael\u2019s continuing SageCrow work honors his life and spirit."}, {"slug": "ben-scharf", "name": "Ben Scharf", "bio": "Ben Scharf is a creative force to be reckoned with. He is a phenomenal keyboardist, guitarist, singer and composer who was born and raised in the mountains of Central Oregon."}, {"slug": "john-mambira", "name": "John Mambira", "bio": "John Mambira is involved in many forms of art \u2013 acting, singing, dancing and playing music, from regions of southern Africa including Botswana, Zimbabwe, and South Africa. He has worked with various groups, both amateur and professional, and has taught workshops at many festivals."}];
const tracks=[{"title": "Joyride", "id": 240052763, "url": "https://sagecrowtheflock.bandcamp.com/track/joyride", "audio": "/audio/01.mp3"}, {"title": "Really Real", "id": 2479540491, "url": "https://sagecrowtheflock.bandcamp.com/track/really-real", "audio": "/audio/02.mp3"}, {"title": "Outta Time", "id": 2178504807, "url": "https://sagecrowtheflock.bandcamp.com/track/outta-time", "audio": "/audio/03.mp3"}, {"title": "Give It To Ya", "id": 3633303037, "url": "https://sagecrowtheflock.bandcamp.com/track/give-it-to-ya", "audio": "/audio/04.mp3"}, {"title": "Joyride Interlude", "id": 3772694061, "url": "https://sagecrowtheflock.bandcamp.com/track/joyride-interlude", "audio": "/audio/05.mp3"}, {"title": "Stand Up", "id": 1029325660, "url": "https://sagecrowtheflock.bandcamp.com/track/stand-up", "audio": "/audio/06.mp3"}, {"title": "Baby You Got This", "id": 3046599547, "url": "https://sagecrowtheflock.bandcamp.com/track/baby-you-got-this", "audio": "/audio/07.mp3"}, {"title": "WTTF Intro", "id": 1669918188, "url": "https://sagecrowtheflock.bandcamp.com/track/wttf-intro", "audio": "/audio/08.mp3"}, {"title": "Welcome To The Future", "id": 1552070067, "url": "https://sagecrowtheflock.bandcamp.com/track/welcome-to-the-future", "audio": "/audio/09.mp3"}];
const dialog=document.querySelector('#site-dialog');
const title=document.querySelector('#dialog-title');
const content=document.querySelector('#dialog-content');
let returnFocus;
function closeDialog(){content.querySelectorAll("audio").forEach(a=>{a.pause();a.removeAttribute("src");a.load();});dialog.close();content.replaceChildren();if(location.hash.startsWith('#artist-'))history.replaceState(null,'',location.pathname+'#artists');returnFocus?.focus();}
function showDialog(heading){returnFocus=document.activeElement;title.textContent=heading;content.replaceChildren();if(!dialog.open)dialog.showModal();}
document.querySelector('.dialog-close').addEventListener('click',closeDialog);
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});
function showArtist(slug){const artist=artists.find(a=>a.slug===slug);if(!artist)return;showDialog(artist.name);const p=document.createElement('p');p.textContent=artist.bio;content.append(p);}
function showPlayer(n){
 showDialog('SageCrow The Flock');
 const now=document.createElement('p');now.className='player-now';
 const audio=document.createElement('audio');audio.controls=true;audio.preload='metadata';audio.className='album-audio';
 const status=document.createElement('p');status.className='player-status';status.setAttribute('role','status');
 const list=document.createElement('ol');list.className='player-tracks';let current=n;const buttons=[];
 function select(i,play=true){current=i;now.textContent=tracks[i].title;audio.src=tracks[i].audio;buttons.forEach((b,k)=>{b.setAttribute('aria-current',String(k===i));});status.textContent='';if(play)audio.play().catch(()=>{status.textContent='Press Play to listen.';});}
 tracks.forEach((track,i)=>{const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=track.title;button.addEventListener('click',()=>select(i));buttons.push(button);li.append(button);list.append(li);});
 audio.addEventListener('ended',()=>{if(current<tracks.length-1)select(current+1);});
 audio.addEventListener('error',()=>{status.textContent='Audio could not load. You can also listen on Bandcamp below.';});
 const p=document.createElement('p'),a=document.createElement('a');a.href='https://sagecrowtheflock.bandcamp.com/album/sagecrow-the-flock';a.target='_blank';a.rel='noopener';a.textContent='Buy the album on Bandcamp ↗';p.append(a);
 content.append(now,audio,status,list,p);select(n);
}
document.querySelectorAll('[data-open-player]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showPlayer(Number(el.dataset.openPlayer));}));
document.querySelectorAll('[data-artist]').forEach(el=>{const open=e=>{e.preventDefault();showArtist(el.dataset.artist);history.replaceState(null,'',location.pathname+'#artist-'+el.dataset.artist);};el.addEventListener('click',open);if(el.tagName!=='A')el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){open(e);}});});
const menu=document.querySelector('#qt-mobile-menu');const toggle=document.querySelector('#qwMenuToggle');
function setMenu(open){menu.classList.toggle('recovery-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.inert=!open;if(open)menu.querySelector('a')?.focus();}
setMenu(false);toggle.addEventListener('click',e=>{e.preventDefault();setMenu(!menu.classList.contains('recovery-open'));});
document.querySelectorAll('#qt-mobile-menu a,.qt-closesidenav').forEach(el=>el.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('recovery-open')){setMenu(false);toggle.focus();}});
function navState(){document.body.classList.toggle('skrollable-after',scrollY>100);document.body.classList.toggle('skrollable-between',scrollY<=100);}addEventListener('scroll',navState,{passive:true});navState();
const form=document.querySelector('#contact-form');
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const d=new FormData(form),status=document.querySelector('#contact-status'),button=form.querySelector('[type="submit"]');
 button.disabled=true;status.textContent='Sending your message…';
 try{
  const response=await fetch('https://sagecrow-contact.mkmos.xyz/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:d.get('your-name'),email:d.get('your-email'),subject:d.get('your-subject'),message:d.get('your-message'),website:d.get('website')}),signal:AbortSignal.timeout(20000)});
  const result=await response.json();if(!response.ok||result.ok!==true)throw new Error(result.error||'Your message could not be sent. Please try again.');
  status.textContent='Your message has been sent. Thank you for getting in touch.';form.reset();
 }catch(error){status.textContent=error.name==='TimeoutError'?'Sending timed out. Your message is still here. Please retry or email sagecrowtheflock@gmail.com.':(error.message==='Failed to fetch'?'Could not connect. Your message is still here. Please retry or email sagecrowtheflock@gmail.com.':error.message);}
 finally{button.disabled=false;}
});
if(location.hash.startsWith('#artist-'))showArtist(location.hash.slice(8));
