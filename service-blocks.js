(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const lead = $('lead');
  if (!lead) return;
  const photoSection = document.createElement('section');
  photoSection.className = 'block wrap'; photoSection.id = 'repair-photos';
  photoSection.innerHTML = `<div class="section-head"><div><p class="eyebrow">Техника крупным планом</p><h2>За одним симптомом —<br>разные неисправности.</h2></div><p>На фотографиях показаны узлы стиральной машины. Причину поломки мастер определит после проверки.</p></div>
    <div class="repair-photo-grid">
      <article class="repair-photo-card"><figure><img src="master-work-00.webp" width="456" height="750" loading="lazy" alt="Первый ремонт из фотоархива Кирилла"></figure><div><h3>Когда нужна разборка</h3><p>Шум и неисправности механики требуют проверки. Необходимость разборки и перевозки обсуждается до работ.</p><button type="button" class="text-button" data-photo-symptom="4">Обсудить шум и вибрацию →</button></div></article>
      <article class="repair-photo-card"><figure><img src="master-work-04.webp" width="447" height="761" loading="lazy" alt="Другой ракурс первого ремонта"></figure><div><h3>Если машинка потекла</h3><p>Не запускайте её повторно при активной течи. Причину определяет диагностика, а не фотография или описание по телефону.</p><button type="button" class="text-button" data-photo-symptom="3">Сообщить о протечке →</button></div></article>
      <article class="repair-photo-card"><figure><img src="master-work-07.webp" width="451" height="730" loading="lazy" alt="Второй ремонт из фотоархива Кирилла"></figure><div><h3>Сливная система и насос</h3><p>Если вода остаётся в баке, причина может быть в засоре, насосе или управлении. Замена детали нужна не в каждом случае.</p><button type="button" class="text-button" data-photo-symptom="0">Обсудить проблему со сливом →</button></div></article>
    </div>`;
  $('process').after(photoSection);
  photoSection.querySelectorAll('[data-photo-symptom]').forEach(button => button.addEventListener('click', () => {
    const problem = document.querySelector(`[data-symptom="${button.dataset.photoSymptom}"]`);
    problem?.click();
  }));
  const symptoms = [...$('symptom').options].slice(1).map(x => x.value);
  const brands = ['LG', 'Samsung', 'Bosch', 'Indesit', 'Beko', 'Атлант', 'Electrolux', 'Zanussi', 'Whirlpool', 'Candy', 'Haier', 'Ariston', 'Другая / не знаю'];
  const areas = ['Кировский', 'Советский', 'Ленинский', 'Другое место / уточнить'];
  const groups = ['Все работы', 'Вода и слив', 'Нагрев и электроника', 'Привод', 'Механика', 'Люк', 'Установка'];
  const catalog = [
    ['Замена сливного насоса','Ремонт сливного насоса','Очистка сливного фильтра и системы','Очистка сетки заливного фильтра','Устранение засора в патрубках','Замена заливного клапана','Замена датчика уровня воды','Замена сливного шланга','Замена заливного шланга','Устранение течи соединений'],
    ['Замена нагревательного элемента','Замена датчика температуры','Восстановление контактов нагревателя','Ремонт модуля управления','Замена электронной платы','Ремонт проводки','Компонентная пайка платы','Прошивка памяти и сброс ошибок','Замена кнопки включения','Ремонт сетевого шнура'],
    ['Замена щёток двигателя','Ремонт электродвигателя','Замена приводного ремня','Замена шкива барабана','Замена датчика оборотов'],
    ['Подшипники и сальник, разборный бак','Восстановление неразборного бака','Замена амортизаторов','Замена пружин подвески','Замена крестовины барабана','Извлечение постороннего предмета'],
    ['Замена манжеты люка','Замена блокировки люка','Замена ручки люка','Регулировка петель'],
    ['Установка и подключение','Демонтаж встроенной машины','Регулировка по уровню']
  ];
  const options = values => values.map((name,i) => `<option value="${i}">${name}</option>`).join('');
  let expanded = false;
  function configureMessage(link) {
    link.dataset.configuredMessage = '';
    link.href = '#request';
    if (window.configureRepairMessageLink) window.configureRepairMessageLink(link);
    else window.RepairContact?.configureLink?.(link);
  }
  function setRequest(service, symptom, brand, area) {
    $('request-service').value = service;
    $('source-request').hidden = !service;
    $('source-request').textContent = service ? `Ваш вопрос: ${service}` : '';
    if (symptom) $('symptom').value = symptom;
    if (brand) $('request-brand').value = brand;
    if (area) $('request-area').value = area;
    lead.dispatchEvent(new Event('input',{bubbles:true}));
    $('request').scrollIntoView({block:'start'});
  }
  const source = document.createElement('input'); source.type = 'hidden'; source.name = 'service'; source.id = 'request-service'; lead.prepend(source);
  const requestNote = document.createElement('p'); requestNote.id = 'source-request'; requestNote.className = 'source-request'; requestNote.hidden = true; lead.prepend(requestNote);
  const details = document.createElement('div'); details.className = 'quick-row';
  details.innerHTML = `<label class="field">Марка машины<select id="request-brand" name="brand"><option value="">Можно уточнить позже</option>${brands.map(b=>`<option>${b}</option>`).join('')}</select></label><label class="field">Район выезда<select id="request-area" name="area"><option value="">Можно уточнить позже</option>${areas.map(a=>`<option>${a}</option>`).join('')}</select></label>`;
  lead.querySelector('[name="details"]').closest('label').before(details);

  const pricePanel = document.querySelector('#prices .panel');
  pricePanel.innerHTML = `<h3>Работы по узлам машины</h3><p class="service-note">Выберите работу, чтобы уточнить стоимость у мастера.</p><div class="price-tools"><label class="field">Найти работу<input id="rate-search" type="search" placeholder="Насос, ТЭН, подшипники…"></label><label class="field">Раздел<select id="rate-group">${options(groups)}</select></label></div><div id="rate-list"></div><div class="price-bottom"><span id="rate-count" role="status"></span><button type="button" class="text-button" id="rate-more"></button></div><details class="price-reference"><summary>От чего зависит стоимость?</summary><p>От модели машины, причины поломки и необходимых деталей. До ремонта уточните также условия выезда и диагностики.</p></details>`;
  function renderRates() {
    const q = $('rate-search').value.trim().toLocaleLowerCase('ru').replace(/тэн/g,'нагреватель');
    const group = Number($('rate-group').value);
    const matching = (group ? catalog[group-1] : catalog.flat()).filter(name=>name.toLocaleLowerCase('ru').includes(q));
    const shown = expanded ? matching : matching.slice(0,8);
    $('rate-list').replaceChildren(...shown.map(name=>{
      const row = document.createElement('div'); row.className = 'service-price-row';
      const title = document.createElement('b'); title.textContent = name;
      const price = document.createElement('span'); price.textContent = 'По запросу';
      const button = document.createElement('a'); button.className = 'price-pick'; button.textContent = 'Написать';
      button.dataset.message=`Здравствуйте! Хочу уточнить стоимость работы: ${name}.`;
      button.setAttribute('aria-label',`Уточнить цену: ${name}`);
      row.append(title,price,button); configureMessage(button); return row;
    }));
    if (!matching.length) { const p = document.createElement('p'); p.textContent = 'Не нашли работу? Опишите симптом в заявке.'; $('rate-list').append(p); }
    $('rate-count').textContent = `Показано ${shown.length} из ${matching.length}`;
    $('rate-more').hidden = matching.length <= 8;
    $('rate-more').textContent = expanded ? 'Свернуть ↑' : 'Показать все работы ↓';
  }
  $('rate-search').oninput = $('rate-group').onchange = () => {expanded=false;renderRates();};
  $('rate-more').onclick = () => {expanded=!expanded;renderRates();};renderRates();
  const quick = document.createElement('button'); quick.className='button warm callback-cta';quick.textContent='Обсудить стоимость — короткая форма';quick.type='button';quick.dataset.callback='Стоимость ремонта';
  document.querySelector('#prices .quote').append(quick);

  const quiz = document.createElement('div'); quiz.className='conversion-quiz';quiz.id='repair-selection';
  quiz.innerHTML = `<div><p class="eyebrow">Вопрос мастеру</p><h3>Не нужно знать,<br>какая деталь сломалась.</h3><p>Выберите симптом и марку машины. Они появятся в тексте сообщения.</p><span class="hint">Разные неисправности могут выглядеть одинаково.</span></div><div><div class="quiz-fields"><label class="field">Что происходит?<select id="quiz-symptom"><option value="">Выберите проблему</option>${options(symptoms)}</select></label><label class="field">Марка<select id="quiz-brand"><option value="">Выберите марку</option>${brands.map(b=>`<option>${b}</option>`).join('')}</select></label></div><div class="quiz-result" id="quiz-result" role="status">Выберите неисправность, чтобы увидеть следующий шаг.</div></div>`;
  $('services').append(quiz);
  const descriptions = [
    'Мастер уточнит, осталась ли вода в баке и слышно ли насос. Причина может быть в засоре, помпе или управлении.',
    'Важно понять, на какой программе проявляется проблема. Требуется проверка нагрева, датчика и цепей управления.',
    'Сообщите, остаётся ли вода и вращается ли барабан. Иногда причина связана с загрузкой, иногда — со сливом или приводом.',
    'Не запускайте машину повторно при активной течи. Если безопасно, отключите питание и перекройте воду.',
    'Сообщите, когда появился шум: при стирке или отжиме. Это поможет подготовить диагностику подвески и механики.',
    'Если есть запах гари, повреждённый шнур или срабатывает защита, не пытайтесь снова включать машину.',
    'Не тяните заблокированную дверцу силой. Сообщите, есть ли вода и завершилась ли программа.',
    'Запишите код ошибки и модель с шильдика, если они доступны без разборки. Мастер уточнит симптомы.'
  ];
  function renderQuiz() {
    const i = $('quiz-symptom').value;
    const box = $('quiz-result');box.replaceChildren();
    if(i===''){box.textContent='Выберите неисправность, чтобы увидеть следующий шаг.';return;}
    const text=document.createElement('p');text.textContent=descriptions[Number(i)];
    const button=document.createElement('a');button.className='button';button.textContent='Выбрать контакт мастера ↗';
    button.dataset.message=`Здравствуйте! Нужен ремонт стиральной машины: ${symptoms[Number(i)]}.${$('quiz-brand').value ? ` Марка: ${$('quiz-brand').value}.` : ''}`;
    configureMessage(button);
    box.append(text,button);
  }
  $('quiz-symptom').onchange=$('quiz-brand').onchange=renderQuiz;


  const reviews=document.createElement('section');reviews.className='block wrap';reviews.id='reviews';
  const testimonials=[
    ['Лейла Д.','07.09.2026','Отличный мастер, машинка улетала в стратосферу, после ремонта работает отлично! Первый раз вижу человека по характеристикам: качество, отличная сделанная работа, приемлемая цена!'],
    ['Ruslan Шакушев','05.07.2026','Отличный мастер. Сделал быстро качественно и с вежливостью!'],
    ['Александра А.','26.05.2026','Грамотный специалист, пунктуальный, вежливый, не разводит на деньги. Быстро и качественно выполнил работу, всем рекомендую.'],
    ['Расул','24.05.2026','Быстро качественно не дорого','Профи.ру'],
    ['Камила','16.04.2026','Отличный мастер. Быстро решил проблему. Спасибо большое. Рекомендую.'],
    ['Мира','03.04.2026','Приехал в назначенное время вовремя быстро профессионально сделал свою работу Большое спасибо, можно смело рекомендовать своим знакомым'],
    ['Написат Гусейханова','08.03.2026','Обращалась не один раз, всегда вежливо и качественно выполнял работу. Профессионал своего дела, всем советую. 👍'],
    ['Наталья Степанова','09.02.2026','Хочу дополнить отзыв 😊 мастера уже знаем не первый год, реаниматор наших стиральных машин. Спасибо что вчера быстро пришли, вы меня очень выручили. Рекомендую, починка стиральных машин на совесть 👍🏻'],
    ['Шамиль Х.','25.01.2026','Рекомендую. Быстро. Выгодно. Удобно.'],
    ['Кирилл','23.10.2025','Оперативно договорились, приехал на следующий день к оговоренному времени. Замечаний нет. Спасибо!','Профи.ру'],
    ['Аида Ашурбекова','07.09.2025','Грамотный мастер !! Рекомендую!!'],
    ['Зухра Батырбекова','01.08.2025','Спасибо большое Кириллу за его работу. Приехал очень быстро. Проблему нашел, устранил быстро, качественнно и аккуратно. Общается корректно, вежливо. Доступно объяснил причину. Спасибо большое!'],
    ['А.Х.','30.07.2025','Спасибо большое мастеру Кириллу, хорошо выполнил свою работу, аккуратно и в срок'],
    ['Ирада Набиева','22.07.2025','Спасибо большое Кириллу за ценные советы!., за вежливость и понимание Мастер своего дела 👍👍👍'],
    ['КА "Gorodskaya" Ramazanov','24.06.2025','Спасибо Кириллу! Чувствуется, что профессионал в своем деле. Вежлив, пунктуален. Цена соответствует качеству. Удачи ему !'],
    ['Бурлият .','24.05.2025','Очень понравилась работа мастера! Я очень долго мучалась со своей стиральной машиной, но мастер за быстрое время решил все мои поломки и все отремонтировал! Работа произведена быстро, качественно и самое главное очень чисто!\nТеперь моя машинка работает как новая и без шума!'],
    ['Карина Мамедова','13.05.2025','Прекрасный мастер, очень быстро нашел проблему поломки стиралки, очень качественно починил + дал гарантию на год, и сейчас все так же по прежнему хорошо работает стиральная машина, не пожалела что наткнулась именно на этого мастера))).'],
    ['Диана Герейханова','07.05.2025','Мастер пришёл в согласованные время, выярил причину неисправности, дал дельные рекомендации 👍'],
    ['Павел М.','23.04.2025','Кирилл приехал очень быстро, машинка не набирала у меня воду. Я думал там серьезная проблема, оказалось фильтр забит. Кирилл очень быстро решил всю проблему. однозначно всем рекомендую и советую.'],
    ['Sergei K.','22.04.2025','Культурный и воспитанный мастер, знающий свою работу. Лишнего не предложит, переживает за качество и практичность.']
  ];
  reviews.innerHTML='<div class="section-head"><div><p class="eyebrow">Отзывы</p><h2>Мнение клиентов</h2></div></div><div class="review-stage" id="review-stage" style="display:grid;height:auto"></div><div class="review-controls"><button type="button" class="text-button" data-pause>Пауза</button><button type="button" class="text-button" data-write-review>Оставить отзыв</button></div>';
  const reviewStage=reviews.querySelector('.review-stage');
  testimonials.forEach(([name,date,text,source],i)=>{
    const card=document.createElement('article');
    card.className='review-example';
    card.style.cssText='position:relative;inset:auto;grid-area:1/1;height:auto;min-width:0;margin-inline:clamp(10px,5%,52px);align-items:flex-start;justify-content:flex-start;text-align:left;gap:8px;overflow-wrap:anywhere;color:#24242a;border-color:transparent;background:'+(source==='Профи.ру'?'#f5e6eb':'#e9ebef');
    card.innerHTML='<h3 style="margin:0;color:inherit"></h3><small class="review-meta" style="margin:0;color:#535660"></small><span role="img" aria-label="5 из 5 звёзд" style="color:#ffb800;font-size:21px;letter-spacing:1px;line-height:1.2">★★★★★</span><p style="white-space:pre-line;color:inherit"></p>';
    card.querySelector('h3').textContent=name;
    card.querySelector('p').textContent=text;
    card.querySelector('small').textContent=source ? `${date} · ${source}` : date;
    card.style.visibility=i===0?'visible':'hidden';
    reviewStage.append(card);
  });
  let reviewIndex=0;
  const rotateReviews=()=>setInterval(()=>{
    reviewStage.children[reviewIndex].style.visibility='hidden';
    reviewIndex=(reviewIndex+1)%testimonials.length;
    reviewStage.children[reviewIndex].style.visibility='visible';
  },3000);
  let reviewTimer=rotateReviews();
  const pauseReviews=reviews.querySelector('[data-pause]');
  pauseReviews.onclick=()=>{
    if(reviewTimer){clearInterval(reviewTimer);reviewTimer=0;}else{reviewTimer=rotateReviews();}
    pauseReviews.textContent=reviewTimer?'Пауза':'Продолжить';
  };
  $('faq').before(reviews);
  reviews.querySelector('[data-write-review]').onclick=()=>$('review-dialog').showModal();

  const geography=document.createElement('section');geography.className='block light-section';geography.id='service-area';
  geography.innerHTML='<div class="wrap"><div class="section-head"><div><p class="eyebrow">Ваш район</p><h2>Махачкала.<br>Выезд по согласованию.</h2></div><p>Карта показывает город, не адрес чужой мастерской. Время, стоимость и возможность выезда подтверждает мастер.</p></div><div class="district-layout"><div class="district-map" id="district-map"><div class="district-map-placeholder"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58S12 37 12 23a20 20 0 0 1 40 0c0 14-20 35-20 35Z" fill="none" stroke="#34626b" stroke-width="3"/><circle cx="32" cy="23" r="7" fill="#eda96a"/></svg><h3>Махачкала на карте</h3><p>Интерактивная карта Яндекса подключается по нажатию. При загрузке сервис получит ваш IP-адрес и данные браузера.</p><button type="button" class="button outline" id="map-load">Загрузить карту</button></div></div><div class="district-copy"><h3>Где находится машинка?</h3><p>Выберите район — перенесём его в заявку. Можно указать только район, без номера квартиры и других лишних данных.</p><div class="district-list">'+areas.map(a=>`<button type="button" data-area="${a}" aria-pressed="false">${a}</button>`).join('')+'</div><p class="hint" id="area-status" role="status">Каспийск и пригород — отдельный запрос. Не обещаем бесплатный дальний выезд.</p><button type="button" class="button" id="area-request">Уточнить возможность выезда ↗</button><p><a class="external-map" href="https://yandex.ru/maps/28/makhachkala/" target="_blank" rel="noopener noreferrer">Открыть город в Яндекс Картах ↗</a></p><div class="safe-help"><h3>Пока ждёте мастера</h3><p>При запахе гари или течи не запускайте повторную стирку. Не вскрывайте корпус подключённой техники. Сообщите мастеру код ошибки и модель.</p></div></div></div></div>';
  const mapQuery='?ll=47.5047%2C42.9849&pt=47.5047%2C42.9849%2Cpm2rdm&z=12';
  geography.querySelector('.external-map').href='https://yandex.ru/maps/28/makhachkala/'+mapQuery;
  geography.querySelector('.section-head > p').textContent='Отметка показывает центр Махачкалы, а не адрес мастерской. Время и стоимость выезда мастер согласует с вами.';
  $('request').before(geography);
  let selectedArea='';
  geography.querySelectorAll('[data-area]').forEach(button=>button.onclick=()=>{
    selectedArea=button.dataset.area;
    geography.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    $('area-status').textContent=`В заявке будет указан район: ${selectedArea}. Возможность выезда нужно подтвердить.`;
  });
  $('area-request').onclick=()=>setRequest('Выезд в выбранный район',null,null,selectedArea);
  $('map-load').onclick=()=>{
    const frame=document.createElement('iframe');frame.title='Центр Махачкалы, не адрес мастерской';frame.loading='eager';frame.referrerPolicy='no-referrer';
    frame.src='https://yandex.ru/map-widget/v1/'+mapQuery;
    $('district-map').replaceChildren(frame);
  };

  const callback=document.createElement('dialog');callback.className='service-dialog';callback.id='callback-dialog';
  callback.innerHTML='<button class="close" type="button" aria-label="Закрыть форму">×</button><h2>Обсудим вашу поломку</h2><p class="hint">Опишите неисправность и укажите, как с вами связаться.</p><form id="callback-form"><input type="hidden" name="source" id="callback-source"><label class="field">Что не работает?<textarea name="problem" required minlength="5" maxlength="1200" rows="3" placeholder="Например: не сливает воду, код ошибки E21"></textarea></label><label class="field">Контакт для ответа<input name="contact" required minlength="3" maxlength="120" autocomplete="tel" inputmode="tel"></label><label class="consent"><input name="consent" type="checkbox" required><span>Согласен на обработку данных для ответа на обращение.</span></label><button type="submit" class="button">Подготовить обращение</button><p class="form-status" role="status"></p></form>';
  document.body.append(callback);
  const reviewDialog=document.createElement('dialog');reviewDialog.className='service-dialog';reviewDialog.id='review-dialog';
  reviewDialog.innerHTML='<button class="close" type="button" aria-label="Закрыть отзыв">×</button><h2>Ваш опыт ремонта</h2><p class="hint">Отзыв не появится на сайте автоматически.</p><form id="review-form"><label class="field">Имя<input name="name" required maxlength="80" autocomplete="name"></label><label class="field">Оценка<select name="rating" required><option value="">Выберите оценку</option><option value="5">5 — отлично</option><option value="4">4 — хорошо</option><option value="3">3 — есть замечания</option><option value="2">2 — плохо</option><option value="1">1 — не рекомендую</option></select></label><label class="field">Как прошёл ремонт<textarea name="text" required minlength="15" maxlength="2000" placeholder="Что случилось, о чём договорились, как проверили результат"></textarea></label><label class="consent"><input name="consent" type="checkbox" required><span>Согласен передать отзыв на проверку и отдельно согласовать публикацию.</span></label><button type="submit" class="button">Подготовить отзыв</button><p class="form-status" role="status"></p></form>';
  document.body.append(reviewDialog);
  for (const dialog of [callback,reviewDialog]) {
    dialog.querySelector('form').hidden=true; // repair-contact reveals it after installing submit.
    dialog.querySelector('.close').onclick=()=>dialog.close();
  }
  const contactInputs=[...document.querySelectorAll('#lead [name="contact"],#callback-form [name="contact"]')];
  for(const input of contactInputs){
    input.type='tel';input.inputMode='tel';input.placeholder='+7 (___) ___-__-__';
    input.pattern=String.raw`\+7 \([0-9]{3}\) [0-9]{3}-[0-9]{2}-[0-9]{2}`;
    input.title='Введите 10 цифр номера после +7';
    input.closest('label').firstChild.textContent='Телефон для ответа';
    input.addEventListener('input',event=>{
      const raw=input.value, digits=raw.replace(/\D/g,''), deleting=event.inputType?.startsWith('delete');
      if(!digits || (deleting && digits==='7')){input.value='';return;}
      const prefix=raw.startsWith('+7') || (/^[78]/.test(digits) && (digits.length===11 || digits.length===1));
      const n=digits.slice(prefix?1:0).slice(0,10);
      const count=Math.max(1,raw.slice(0,input.selectionStart).replace(/\D/g,'').length+(prefix?0:1));
      const formatted='+7'+(n?' ('+n.slice(0,3):'')+(n.length>3?') '+n.slice(3,6):'')+(n.length>6?'-'+n.slice(6,8):'')+(n.length>8?'-'+n.slice(8):'');
      input.value=formatted;
      let pos=0,left=count;while(pos<formatted.length && left){if(/\d/.test(formatted[pos]))left--;pos++;}input.setSelectionRange(pos,pos);
    });
  }
  $('review-open')?.addEventListener('click',()=>reviewDialog.showModal());
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-callback]');
    if(trigger){$('callback-source').value=trigger.dataset.callback;callback.showModal();}
  });
  const heroCallback=document.createElement('button');heroCallback.type='button';heroCallback.className='button outline';heroCallback.dataset.callback='Обратный звонок с первого экрана';heroCallback.textContent='Заказать обратный звонок';
  document.querySelector('.hero .actions').append(heroCallback);

  const problemDetails = [
    {why:'Засор фильтра или патрубка, неисправность помпы, датчика уровня либо управления.',check:'Мастер проверяет сливной тракт, насос и управляющие цепи. По результату согласует очистку, восстановление соединений или замену подтверждённо неисправного узла.',safe:'Не выкручивайте фильтр при полном баке: вода может вылиться. Сообщите, осталась ли вода и слышен ли насос.'},
    {why:'Нагреватель, датчик температуры, контакты или электронное управление. На некоторых режимах слабый нагрев нормален.',check:'Сначала уточняется программа стирки. Затем мастер измеряет параметры нагревателя, датчика и цепей, определяет причину и согласует ремонт.',safe:'Не проверяйте проводку самостоятельно и не повторяйте запуск при запахе гари или срабатывании защиты.'},
    {why:'Дисбаланс белья, несостоявшийся слив, износ привода, датчика оборотов или управления.',check:'Мастер проверяет слив, вращение барабана, привод и сигналы датчиков. Корректировка загрузки, очистка или ремонт выбираются после проверки.',safe:'Сообщите, есть ли вода в баке, вращается ли барабан и какой код ошибки отображается.'},
    {why:'Повреждённая манжета, шланги, соединения, дозатор или другие узлы водяной системы.',check:'Мастер определяет точку утечки, проверяет соединения и состояние деталей. После согласования выполняет герметизацию либо замену и контрольный запуск.',safe:'Не запускайте повторную стирку. Если безопасно, перекройте воду и обесточьте машину. Не касайтесь вилки или розетки мокрыми руками.'},
    {why:'Неровная установка, посторонний предмет, амортизаторы, подшипники, крестовина или элементы привода.',check:'Мастер оценивает установку и подвеску, проверяет люфт и источник шума. Необходимость разборки бака и стоимость согласуются отдельно.',safe:'При сильном грохоте или перемещении машины остановите цикл. Уточните, на каком этапе начинается шум.'},
    {why:'Питание, сетевой шнур, кнопка, блокировка люка или электронный модуль.',check:'Мастер проверяет питание и электрические цепи, затем узел управления. Менять плату заранее, без измерений, не требуется.',safe:'При запахе гари, повреждении шнура или срабатывании защиты не пытайтесь снова включать машину. Не разбирайте подключённую технику.'},
    {why:'Вода в баке, незавершённая программа, неисправная блокировка, ручка или управление.',check:'Мастер проверяет состояние программы и слив, выполняет безопасное открытие и диагностику блокировки. Замена деталей — только при подтверждении неисправности.',safe:'Не тяните дверцу силой. Сообщите, осталась ли вода в машине и сколько времени прошло после завершения программы.'},
    {why:'Для определения причины нужно описание поведения машины, код ошибки и модель. Один симптом может иметь несколько причин.',check:'Сначала мастер уточняет обстоятельства поломки и возможность выезда. После диагностики объясняет варианты, стоимость и целесообразность ремонта.',safe:'Не снимайте панели подключённой техники. Подготовьте фото шильдика и код ошибки, если их можно получить безопасно.'}
  ];
  const problemDialog = document.createElement('dialog'); problemDialog.id = 'problem-dialog'; problemDialog.className = 'service-dialog problem-dialog';
  problemDialog.setAttribute('aria-labelledby','problem-title');
  problemDialog.innerHTML = '<button class="close" type="button" aria-label="Закрыть описание">×</button><p class="eyebrow">Разберёмся с неисправностью</p><h2 id="problem-title"></h2><h3>Возможные причины</h3><p id="problem-causes"></p><h3>Как решаем</h3><p id="problem-solution"></p><div class="safe-help"><h3>До приезда мастера</h3><p id="problem-safety"></p></div><p class="hint">Это возможные причины, не дистанционный диагноз. Работы, детали и цена согласуются после проверки.</p><div id="problem-call-slot"></div><p class="hint" id="problem-contact-note"></p>';
  document.body.append(problemDialog);
  problemDialog.querySelector('.close').onclick = () => problemDialog.close();
  function openProblem(index,trigger) {
    if (!Number.isInteger(index) || !problemDetails[index]) return;
    const details = problemDetails[index];
    $('problem-title').textContent = symptoms[index];
    $('problem-causes').textContent = details.why;
    $('problem-solution').textContent = details.check;
    $('problem-safety').textContent = details.safe;
    const phone = String(window.RepairContact?.phone ?? '').replace(/[\s()-]/g,'');
    const configured = /^\+?\d{10,15}$/.test(phone);
    const call = document.createElement(configured ? 'a' : 'button');
    call.className = 'button warm problem-call'; call.textContent = 'Позвонить мастеру';
    if (configured) call.href = `tel:${phone}`;
    else {
      call.type = 'button';
      call.onclick = () => {
        problemDialog.close();
        setRequest('Вопрос по неисправности',symptoms[index]);
      };
    }
    $('problem-call-slot').replaceChildren(call);
    if (!configured) call.textContent='Перейти к заявке';
    $('problem-contact-note').textContent = 'Укажите модель машины и район обращения.';
    document.querySelectorAll('[data-symptom]').forEach(b => b.setAttribute('aria-pressed',String(b===trigger)));
    problemDialog.showModal();
  }
  // Stop the old delegated form-scroll handler only for problem cards.
  document.addEventListener('click',event => {
    const trigger = event.target.closest('[data-symptom]');
    if (!trigger) return;
    event.preventDefault(); event.stopImmediatePropagation();
    openProblem(Number(trigger.dataset.symptom),trigger);
  },true);

  const steps = document.querySelector('#process .steps');
  const stepCards = [...steps.querySelectorAll(':scope > article')];
  const stepControls = document.createElement('div'); stepControls.className = 'step-controls';
  const stepHint = document.createElement('p'); stepHint.className = 'hint'; stepHint.textContent = 'От первого обращения до проверки результата';
  const stepToggle = document.createElement('button'); stepToggle.type = 'button'; stepToggle.className = 'text-button';
  stepControls.append(stepHint,stepToggle); steps.after(stepControls);
  const stepMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let stepIndex=0, stepPaused=stepMotion.matches, stepVisible=false, stepHovered=false, stepFocused=false, stepTimer=0;
  function activateStep(index) {
    stepIndex=index;
    stepCards.forEach((card,i)=>{
      card.classList.toggle('is-active',i===index);
      if(i===index)card.setAttribute('aria-current','step');else card.removeAttribute('aria-current');
    });
  }
  function scheduleStep() {
    clearTimeout(stepTimer);
    stepToggle.textContent=stepPaused?'Включить смену шагов':'Остановить смену шагов';
    stepToggle.setAttribute('aria-pressed',String(stepPaused));
    if(!stepPaused&&stepVisible&&!stepHovered&&!stepFocused&&!document.hidden)
      stepTimer=setTimeout(()=>{activateStep((stepIndex+1)%stepCards.length);scheduleStep();},3200);
  }
  stepCards.forEach((card,i)=>{
    card.tabIndex=0;
    card.addEventListener('pointerenter',()=>{stepHovered=true;activateStep(i);scheduleStep();});
    card.addEventListener('pointerleave',()=>{stepHovered=false;scheduleStep();});
    card.addEventListener('focus',()=>{stepFocused=true;activateStep(i);scheduleStep();});
    card.addEventListener('blur',()=>{stepFocused=false;scheduleStep();});
    card.addEventListener('click',()=>{activateStep(i);scheduleStep();});
    card.addEventListener('keydown',event=>{
      if(['ArrowLeft','ArrowRight'].includes(event.key)){
        event.preventDefault();stepCards[(i+(event.key==='ArrowRight'?1:stepCards.length-1))%stepCards.length].focus();
      }
    });
  });
  stepToggle.onclick=()=>{stepPaused=!stepPaused;scheduleStep();};
  new IntersectionObserver(entries=>{stepVisible=entries[0].isIntersecting;scheduleStep();},{threshold:.15}).observe(steps);
  stepMotion.addEventListener('change',()=>{stepPaused=stepMotion.matches;scheduleStep();});
  document.addEventListener('visibilitychange',scheduleStep);
  activateStep(0);scheduleStep();

  // Close on a complete backdrop gesture, never on inputs or a drag begun inside.
  document.querySelectorAll('dialog').forEach(dialog => {
    let startedOutside = false;
    const outside = event => {
      const r = dialog.getBoundingClientRect();
      return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', event => { startedOutside = event.target === dialog && outside(event); });
    dialog.addEventListener('click', event => {
      if (startedOutside && event.target === dialog && outside(event)) dialog.close();
      startedOutside = false;
    });
    dialog.addEventListener('pointercancel', () => { startedOutside = false; });
  });

  const brandItems = [ ['beko','Beko'], ['zanussi','Zanussi'], ['indesit','Indesit'], ['lg','LG'],
    ['samsung','Samsung'], ['bosch','Bosch'], ['electrolux','Electrolux'], ['ardo','Ardo'], ['candy','Candy'], ['whirlpool','Whirlpool'] ];
  // Independent trademark files from the supplied reference, not a screenshot crop.
  const strip = document.querySelector('.brand-strip');
  const toolbar = document.createElement('div'); toolbar.className = 'brand-toolbar';
  toolbar.innerHTML = '<h3>Выберите марку вашей машины</h3><div><button type="button" data-brand-prev aria-label="Предыдущие марки">←</button><button type="button" data-brand-pause aria-pressed="false">Пауза</button><button type="button" data-brand-next aria-label="Следующие марки">→</button></div>';
  strip.before(toolbar); strip.id = 'brands-carousel';
  toolbar.querySelectorAll('button').forEach(b => b.setAttribute('aria-controls', strip.id));
  const track = document.createElement('div'); track.className = 'brand-track';
  for (let copy = 0; copy < 2; copy++) {
    const group = document.createElement('div'); group.className = 'brand-track-group';
    if (copy) group.setAttribute('aria-hidden','true');
    for (const [slug,name] of brandItems) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'brand-tile';
      if (copy) button.tabIndex = -1;
      button.setAttribute('aria-label', `Подобрать ремонт ${name}`);
      const logo = document.createElement('img'); logo.src = `brand-${slug}.webp`; logo.width = 130; logo.height = 50; logo.alt = name; logo.draggable = false;
      button.append(logo);
      button.onclick = () => setRequest(`Ремонт ${name}`,null,name);
      group.append(button);
    }
    track.append(group);
  }
  strip.replaceChildren(track);
  // Ardo is in the reference but was absent from the original request select.
  if (![...$('request-brand').options].some(o => o.value === 'Ardo')) $('request-brand').add(new Option('Ardo','Ardo'));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches, hovered = false, focused = false, dragging = false, visible = false, frame = 0, lastFrame = 0, drag;
  const pauseButton = toolbar.querySelector('[data-brand-pause]');
  function updatePause() {
    pauseButton.textContent = paused ? 'Запустить' : 'Пауза';
    pauseButton.setAttribute('aria-pressed',String(paused));
  }
  function animate(now) {
    frame = 0;
    if (document.hidden || !visible || paused || hovered || focused || dragging) { lastFrame = 0; return; }
    const elapsed = lastFrame ? Math.min(50,now-lastFrame) : 0; lastFrame = now;
    strip.scrollLeft += elapsed * .035;
    const loopWidth = track.firstElementChild.getBoundingClientRect().width;
    if (loopWidth > 0 && strip.scrollLeft >= loopWidth) strip.scrollLeft -= loopWidth;
    frame = requestAnimationFrame(animate);
  }
  function wakeBrands() { if (!frame) { lastFrame = 0; frame = requestAnimationFrame(animate); } }
  pauseButton.onclick = () => { paused = !paused; updatePause(); wakeBrands(); };
  toolbar.querySelector('[data-brand-prev]').onclick = () => { paused = true; updatePause(); strip.scrollBy({left:-300,behavior:reducedMotion.matches?'instant':'smooth'}); };
  toolbar.querySelector('[data-brand-next]').onclick = () => { paused = true; updatePause(); strip.scrollBy({left:300,behavior:reducedMotion.matches?'instant':'smooth'}); };
  strip.addEventListener('pointerenter',event => { if(event.pointerType==='mouse') hovered=true; });
  strip.addEventListener('pointerleave',() => { hovered=false;wakeBrands(); });
  strip.addEventListener('focusin',() => {focused=true;});
  strip.addEventListener('focusout',() => {focused=false;wakeBrands();});
  strip.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); paused=true;updatePause();strip.scrollBy({left:event.key==='ArrowRight'?160:-160,behavior:'instant'});
    }
  });
  strip.addEventListener('pointerdown',event => {
    if(event.pointerType!=='mouse'||event.button!==0)return;
    drag={x:event.clientX,left:strip.scrollLeft,id:event.pointerId,moved:false};
  });
  strip.addEventListener('pointermove',event => {
    if(!drag)return;
    if(Math.abs(event.clientX-drag.x)>5){drag.moved=true;dragging=true;strip.setPointerCapture(drag.id);}
    if(drag.moved){event.preventDefault();strip.scrollLeft=drag.left+drag.x-event.clientX;}
  });
  strip.addEventListener('pointerup',() => {dragging=false;wakeBrands();});
  strip.addEventListener('pointercancel',() => {drag=null;dragging=false;wakeBrands();});
  strip.addEventListener('click',event => {if(drag?.moved){event.preventDefault();event.stopPropagation();}drag=null;},true);
  new IntersectionObserver(entries => {visible=entries[0].isIntersecting;if(visible)wakeBrands();}).observe(strip);
  document.addEventListener('visibilitychange',wakeBrands);
  reducedMotion.addEventListener('change',() => {paused=reducedMotion.matches;updatePause();wakeBrands();});
  updatePause();
})();
