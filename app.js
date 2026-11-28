const $ = (id) => document.getElementById(id);
const audio = $('audioPlayer');
let avatarUrl = '';
let backgroundUrl = '';
let audioUrl = '';

function icons(){ if(window.lucide) lucide.createIcons(); }
function toast(message){
  const el=$('toast'); el.textContent=message; el.classList.add('show');
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2300);
}
function openEditor(open){
  $('editPanel').classList.toggle('open',open);
  $('editPanel').setAttribute('aria-hidden',String(!open));
}
$('editToggle').addEventListener('click',()=>openEditor(true));
$('closeEdit').addEventListener('click',()=>openEditor(false));

function loadImage(input, callback){
  const file=input.files && input.files[0]; if(!file) return;
  if(!file.type.startsWith('image/')) return toast('กรุณาเลือกไฟล์รูปภาพ');
  const reader=new FileReader();
  reader.onload=()=>callback(reader.result);
  reader.readAsDataURL(file);
}
$('avatarInput').addEventListener('change',()=>loadImage($('avatarInput'),src=>{
  avatarUrl=src; $('avatarPreview').src=src; toast('เลือกรูปโปรไฟล์แล้ว');
}));
$('backgroundInput').addEventListener('change',()=>loadImage($('backgroundInput'),src=>{
  backgroundUrl=src;
  $('background').style.backgroundImage=`linear-gradient(135deg,rgba(12,9,24,.70),rgba(35,19,54,.68)),url("${src}")`;
  $('background').style.backgroundPosition='center'; $('background').style.backgroundSize='cover';
  toast('เปลี่ยนพื้นหลังแล้ว');
}));
$('audioInput').addEventListener('change',()=>{
  const file=$('audioInput').files && $('audioInput').files[0]; if(!file) return;
  if(!file.type.startsWith('audio/')) return toast('กรุณาเลือกไฟล์เสียง');
  if(audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl=URL.createObjectURL(file); audio.src=audioUrl;
  $('songName').textContent=$('songInput').value.trim() || file.name.replace(/\.[^/.]+$/,'');
  $('songHint').textContent='ไฟล์เพลงที่คุณเลือก';
  audio.load(); $('playButton').innerHTML='<i data-lucide="play"></i>'; icons();
  toast('เพิ่มเพลงแล้ว');
});
$('songInput').addEventListener('input',()=>{if($('songInput').value.trim()) $('songName').textContent=$('songInput').value.trim();});

$('saveButton').addEventListener('click',()=>{
  $('displayName').textContent=$('nameInput').value.trim() || 'นี้คือตัวผม';
  $('displayBio').textContent=$('bioInput').value.trim();
  if($('songInput').value.trim()) $('songName').textContent=$('songInput').value.trim();
  const channels=[
    {name:'Instagram',url:$('instagramInput').value.trim(),icon:'instagram',fallback:'https://instagram.com/'},
    {name:'Discord',url:$('discordInput').value.trim(),icon:'message-circle',fallback:'https://discord.com/'},
    {name:'Facebook',url:$('facebookInput').value.trim(),icon:'facebook',fallback:'https://facebook.com/'}
  ];
  $('socialLinks').innerHTML=channels.map(c=>{
    const safeUrl=/^https?:\/\//i.test(c.url)?c.url:c.fallback;
    return `<a class="social-link" href="${safeUrl.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" target="_blank" rel="noopener"><i data-lucide="${c.icon}"></i><span>${c.name}</span><i data-lucide="arrow-up-right" class="link-arrow"></i></a>`;
  }).join('');
  icons(); openEditor(false); toast('บันทึกการปรับแต่งแล้ว');
});

$('playButton').addEventListener('click',async()=>{
  if(!audio.src){openEditor(true);toast('เลือกไฟล์เพลงก่อนนะ');return;}
  if(audio.paused){try{await audio.play();$('playButton').innerHTML='<i data-lucide="pause"></i>';}catch(e){toast('เล่นเพลงไม่ได้ กรุณาลองเลือกไฟล์ใหม่');}}
  else{audio.pause();$('playButton').innerHTML='<i data-lucide="play"></i>';}
  icons();
});
audio.addEventListener('ended',()=>{$('playButton').innerHTML='<i data-lucide="play"></i>';icons();});
audio.addEventListener('timeupdate',()=>{
  const duration=audio.duration||0, current=audio.currentTime||0;
  $('progressFill').style.width=duration?`${current/duration*100}%`:'0%';
  const fmt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
  $('currentTime').textContent=fmt(current); $('duration').textContent=fmt(duration);
});
$('resetButton').addEventListener('click',()=>{
  $('nameInput').value='นี้คือตัวผม'; $('bioInput').value='ยินดีต้อนรับสู่พื้นที่เล็ก ๆ ของผม ✦';
  $('songInput').value=''; $('instagramInput').value=''; $('discordInput').value=''; $('facebookInput').value='';
  $('displayName').textContent='นี้คือตัวผม'; $('displayBio').textContent='ยินดีต้อนรับสู่พื้นที่เล็ก ๆ ของผม ✦';
  $('socialLinks').innerHTML='<a class="social-link" href="https://instagram.com/" target="_blank" rel="noopener"><i data-lucide="instagram"></i><span>Instagram</span><i data-lucide="arrow-up-right" class="link-arrow"></i></a><a class="social-link" href="https://discord.com/" target="_blank" rel="noopener"><i data-lucide="message-circle"></i><span>Discord</span><i data-lucide="arrow-up-right" class="link-arrow"></i></a><a class="social-link" href="https://facebook.com/" target="_blank" rel="noopener"><i data-lucide="facebook"></i><span>Facebook</span><i data-lucide="arrow-up-right" class="link-arrow"></i></a>';
  $('avatarPreview').src='https://images.unsplash.com/photo-1578632767115-351970d07e9f?w=400&auto=format&fit=crop';
  $('background').style.backgroundImage='';
  audio.pause(); audio.removeAttribute('src'); audio.load(); $('songName').textContent='เลือกเพลงของคุณ'; $('songHint').textContent='เพิ่มเพลงโปรดเพื่อเริ่มฟัง';
  $('progressFill').style.width='0%'; $('currentTime').textContent='0:00'; $('duration').textContent='0:00';
  avatarUrl='';backgroundUrl='';audioUrl='';icons();toast('คืนค่าเริ่มต้นแล้ว');
});
icons();
