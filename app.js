const $ = id => document.getElementById(id);
const c = SITE_CONFIG;
$('siteTitle').textContent = c.title;
document.title = c.title + ' — Bio';
$('displayName').textContent = c.name;
$('displayBio').textContent = c.bio;
$('avatar').src = c.avatar;
$('background').style.backgroundImage = `linear-gradient(135deg,rgba(12,9,24,.70),rgba(35,19,54,.68)),url("${c.background}")`;
$('tags').innerHTML = c.tags.map(t => `<span><i data-lucide="${t.icon}"></i>${escapeHTML(t.text)}</span>`).join('');
$('songName').textContent = c.music.title;
$('songArtist').textContent = c.music.artist;
const audio = $('audioPlayer'); audio.src = c.music.file;
$('socialLinks').innerHTML = c.socials.map(s => `<a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer"><i data-lucide="${s.icon}"></i><span>${escapeHTML(s.name)}</span><i data-lucide="arrow-up-right" class="arrow"></i></a>`).join('');
function escapeHTML(v){return String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function safeUrl(v){try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:'#';}catch{return '#';}}
function icons(){if(window.lucide)lucide.createIcons();}
function time(v){return Number.isFinite(v)?`${Math.floor(v/60)}:${String(Math.floor(v%60)).padStart(2,'0')}`:'0:00';}
$('playButton').addEventListener('click',async()=>{if(audio.paused){try{await audio.play();$('playButton').innerHTML='<i data-lucide="pause"></i>';}catch{$('songArtist').textContent='ตรวจสอบไฟล์เพลงใน assets';}}else{audio.pause();$('playButton').innerHTML='<i data-lucide="play"></i>';}icons();});
audio.addEventListener('ended',()=>{$('playButton').innerHTML='<i data-lucide="play"></i>';icons();});
audio.addEventListener('timeupdate',()=>{$('progressFill').style.width=audio.duration?`${audio.currentTime/audio.duration*100}%`:'0%';$('currentTime').textContent=time(audio.currentTime);$('duration').textContent=time(audio.duration);});
audio.addEventListener('error',()=>$('songArtist').textContent='ใส่ไฟล์เพลงในโฟลเดอร์ assets');
icons();