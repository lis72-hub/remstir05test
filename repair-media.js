(() => {
  'use strict';
  const quiz = document.getElementById('repair-selection');
  if (!quiz) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const frames = [
    {file:'00',group:1}, {file:'01',group:1}, {file:'03',group:1}, {file:'04',group:1}, {file:'05',group:1},
    {file:'06',group:2}, {file:'07',group:2}, {file:'08',group:2}
  ];
  const layout = document.createElement('div'); layout.className = 'selection-showcase';
  quiz.before(layout); layout.append(quiz);
  const gallery = document.createElement('section'); gallery.className = 'repair-carousel';
  gallery.id = 'repair-examples';
  gallery.setAttribute('aria-label','Фотографии двух примеров ремонта');
  gallery.innerHTML = '<div class="repair-gallery-head"><div><p class="eyebrow">Фото ремонта</p><h3>Ремонт в деталях</h3></div><button type="button" class="text-button" data-repair-pause>Пауза</button></div><button type="button" class="repair-frame" aria-label="Открыть фотографию крупно"><img width="456" height="750" alt=""><span class="repair-zoom">Увеличить ↗</span></button><div class="repair-gallery-bottom"><button type="button" data-repair-prev aria-label="Предыдущее фото">←</button><div><b data-repair-group></b><span data-repair-count></span></div><button type="button" data-repair-next aria-label="Следующее фото">→</button></div><div class="repair-dots" role="group" aria-label="Выбор фотографии"></div>';
  layout.append(gallery);
  const photo = gallery.querySelector('img');
  const pause = gallery.querySelector('[data-repair-pause]');
  const dots = gallery.querySelector('.repair-dots');
  const viewer = document.createElement('dialog'); viewer.className = 'repair-image-dialog';
  viewer.setAttribute('aria-label','Увеличенное фото ремонта');
  viewer.innerHTML = '<button type="button" class="close" aria-label="Закрыть фотографию">×</button><img alt=""><p></p>';
  document.body.append(viewer);
  let index=0, paused=reduced.matches, visible=false, hover=false, focused=false, timer=0, swiped=false;
  function schedule() {
    clearTimeout(timer);
    pause.textContent=paused?'Запустить':'Пауза';pause.setAttribute('aria-pressed',String(paused));
    if(paused||!visible||hover||focused||document.hidden||viewer.open)return;
    // Hold each job's final photograph longer before moving to the next job.
    const lastInJob=index===4||index===7;
    timer=setTimeout(()=>show((index+1)%frames.length),lastInJob?6500:3200);
  }
  function show(value) {
    index=(value+frames.length)%frames.length;
    const frame=frames[index];
    photo.src=`repair-${frame.file}.webp`;photo.alt=`Пример ремонта ${frame.group}, фотография ${frame.file}`;
    gallery.dataset.job=String(frame.group);gallery.dataset.frame=String(index);
    gallery.querySelector('[data-repair-group]').textContent=`Работа ${frame.group} из 2`;
    gallery.querySelector('[data-repair-count]').textContent=`Кадр ${frame.group===1?index+1:index-4} / ${frame.group===1?5:3}`;
    [...dots.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    schedule();
  }
  frames.forEach((frame,i)=>{
    const button=document.createElement('button');button.type='button';
    button.setAttribute('aria-label',`Работа ${frame.group}, фото ${frame.file}`);
    button.onclick=()=>{paused=true;show(i);};dots.append(button);
  });
  pause.onclick=()=>{paused=!paused;schedule();};
  gallery.querySelector('[data-repair-prev]').onclick=()=>{paused=true;show(index-1);};
  gallery.querySelector('[data-repair-next]').onclick=()=>{paused=true;show(index+1);};
  gallery.querySelector('.repair-frame').onclick=()=>{
    if(swiped){swiped=false;return;}
    viewer.querySelector('img').src=photo.src;viewer.querySelector('img').alt=photo.alt;
    viewer.querySelector('p').textContent=photo.alt;
    viewer.showModal();schedule();
  };
  viewer.querySelector('.close').onclick=()=>viewer.close();viewer.addEventListener('close',schedule);
  let backdrop=false;
  const outside=event=>{const r=viewer.getBoundingClientRect();return event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom;};
  viewer.addEventListener('pointerdown',event=>{backdrop=event.target===viewer&&outside(event);});
  viewer.addEventListener('click',event=>{if(backdrop&&event.target===viewer&&outside(event))viewer.close();backdrop=false;});
  gallery.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hover=true;schedule();}});
  gallery.addEventListener('pointerleave',()=>{hover=false;schedule();});
  gallery.addEventListener('focusin',()=>{focused=true;schedule();});
  gallery.addEventListener('focusout',event=>{focused=gallery.contains(event.relatedTarget);schedule();});
  gallery.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key)||viewer.open)return;
    event.preventDefault();paused=true;show(index+(event.key==='ArrowRight'?1:-1));
  });
  let touchX;
  gallery.querySelector('.repair-frame').addEventListener('touchstart',event=>{touchX=event.touches[0].clientX;},{passive:true});
  gallery.querySelector('.repair-frame').addEventListener('touchend',event=>{
    if(touchX==null)return;
    const delta=event.changedTouches[0].clientX-touchX;touchX=null;
    if(Math.abs(delta)>45){swiped=true;paused=true;show(index+(delta<0?1:-1));}
  },{passive:true});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.15}).observe(gallery);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{paused=reduced.matches;schedule();});
  show(0);

  const workPanel=document.querySelector('.about .panel');
  if(workPanel){
    workPanel.classList.add('work-explorer');
    workPanel.innerHTML='<div class="work-explorer-head"><h3>Посмотрите ремонт</h3><div class="work-job-tabs" role="group" aria-label="Выбрать работу"><button type="button" data-work-job="1" aria-pressed="true">Работа 1</button><button type="button" data-work-job="2" aria-pressed="false">Работа 2</button></div></div><button type="button" class="work-explorer-photo" aria-label="Увеличить фото ремонта"><img width="456" height="750" loading="lazy" alt=""><span>Увеличить ↗</span></button><div class="work-explorer-nav"><button type="button" data-work-prev aria-label="Предыдущее фото работы">←</button><output aria-live="polite"></output><button type="button" data-work-next aria-label="Следующее фото работы">→</button></div><div class="work-thumbnails" role="group" aria-label="Кадры выбранной работы"></div>';
    const workImage=workPanel.querySelector('.work-explorer-photo img');
    const thumbnails=workPanel.querySelector('.work-thumbnails');
    let workJob=1,workIndex=0;
    function showWorkPhoto(){
      const jobFrames=frames.filter(frame=>frame.group===workJob),frame=jobFrames[workIndex];
      workImage.src=`repair-${frame.file}.webp`;workImage.alt=`Работа ${workJob}, фото ${workIndex+1} из ${jobFrames.length}`;
      workPanel.dataset.job=String(workJob);workPanel.dataset.frame=frame.file;
      workPanel.querySelector('output').value=`${workIndex+1} / ${jobFrames.length}`;
      thumbnails.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===workIndex)));
    }
    function selectWork(job){
      workJob=job;workIndex=0;
      workPanel.querySelectorAll('[data-work-job]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.workJob)===job)));
      thumbnails.replaceChildren();
      frames.filter(frame=>frame.group===job).forEach((frame,i)=>{
        const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Показать фото ${i+1} работы ${job}`);
        const thumb=document.createElement('img');thumb.src=`repair-${frame.file}.webp`;thumb.alt='';thumb.loading='lazy';thumb.width=60;thumb.height=65;
        button.append(thumb);button.onclick=()=>{workIndex=i;showWorkPhoto();};thumbnails.append(button);
      });
      showWorkPhoto();
    }
    workPanel.querySelectorAll('[data-work-job]').forEach(button=>button.onclick=()=>selectWork(Number(button.dataset.workJob)));
    function moveWork(direction){const count=frames.filter(frame=>frame.group===workJob).length;workIndex=(workIndex+direction+count)%count;showWorkPhoto();}
    workPanel.querySelector('[data-work-prev]').onclick=()=>moveWork(-1);
    workPanel.querySelector('[data-work-next]').onclick=()=>moveWork(1);
    workPanel.querySelector('.work-explorer-photo').onclick=()=>{
      viewer.querySelector('img').src=workImage.src;viewer.querySelector('img').alt=workImage.alt;
      viewer.querySelector('p').textContent=workImage.alt;viewer.showModal();schedule();
    };
    workPanel.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();moveWork(event.key==='ArrowRight'?1:-1);});
    selectWork(1);
  }

  const priceGrid=document.querySelector('#prices .price-grid');
  const quote=priceGrid?.querySelector('.quote');
  if(quote){
    const right=document.createElement('div');right.className='price-right-media';
    quote.before(right);right.append(quote);
    const videoSection=document.createElement('section');videoSection.className='repair-video-section';
    videoSection.setAttribute('aria-label','Короткие видео ремонта');
    videoSection.innerHTML='<h3>Ремонт в коротких видео</h3><p>Четыре фрагмента по 12 секунд. Выберите видео для просмотра.</p><div class="repair-video-row"></div>';
    const row=videoSection.querySelector('.repair-video-row');
    for(let number=1;number<=4;number++){
      const id=String(number).padStart(2,'0');
      const card=document.createElement('figure');card.className='repair-video-card';
      const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';
      video.poster=`repair-video-${id}.webp`;video.src=`repair-video-${id}.mp4`;
      video.setAttribute('aria-label',`Работа мастера, видео ${number}, 12 секунд`);
      const fallback=document.createElement('a');fallback.href=video.src;fallback.textContent=`Скачать видео ${number}`;
      video.append(fallback);
      const player=document.createElement('div');player.className='repair-video-player';
      const toggle=document.createElement('button');toggle.type='button';toggle.className='repair-video-toggle';toggle.setAttribute('aria-label',`Запустить видео ${number}`);toggle.textContent='▶';
      toggle.onclick=()=>{
        if(video.paused){
          row.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();});
          video.play().catch(()=>{});
        }else video.pause();
      };
      video.addEventListener('play',()=>{toggle.textContent='❚❚';toggle.setAttribute('aria-label',`Поставить видео ${number} на паузу`);});
      video.addEventListener('pause',()=>{toggle.textContent='▶';toggle.setAttribute('aria-label',`Запустить видео ${number}`);});
      video.addEventListener('ended',()=>{toggle.textContent='▶';toggle.setAttribute('aria-label',`Запустить видео ${number}`);});
      player.append(video,toggle);
      const caption=document.createElement('figcaption');caption.textContent=`Фрагмент ${number} · 12 сек.`;
      card.append(player,caption);row.append(card);
      video.addEventListener('play',()=>row.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();}));
      // The native control bar remains available; tapping the picture itself toggles playback.
    }
    right.append(videoSection);
    const nav=document.createElement('div');nav.className='repair-video-nav';
    nav.innerHTML='<button type="button" aria-label="Предыдущее видео">←</button><span aria-live="polite"></span><button type="button" aria-label="Следующее видео">→</button>';
    row.after(nav);
    const [prev,next]=nav.querySelectorAll('button'), counter=nav.querySelector('span');
    const cards=[...row.children];
    function videoIndex(){
      const stride=cards[1].offsetLeft-cards[0].offsetLeft;
      if(row.scrollWidth-row.clientWidth>1 && row.scrollLeft>=row.scrollWidth-row.clientWidth-1)return cards.length-1;
      return stride ? Math.round(row.scrollLeft/stride) : 0;
    }
    function syncVideoNav(){
      const index=videoIndex(), label=`${index+1} / ${cards.length}`;
      prev.disabled=index===0;next.disabled=index===cards.length-1;
      if(counter.textContent!==label)counter.textContent=label;
    }
    [prev,next].forEach((button,i)=>button.onclick=()=>{
      const target=cards[videoIndex()+(i?1:-1)];
      if(target)row.scrollTo({left:target.offsetLeft-cards[0].offsetLeft,behavior:reduced.matches?'instant':'smooth'});
    });
    row.addEventListener('scroll',syncVideoNav,{passive:true});new ResizeObserver(syncVideoNav).observe(row);syncVideoNav();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)row.querySelectorAll('video').forEach(v=>v.pause());});
  }
})();
