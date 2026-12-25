(() => {
  'use strict';
  const phone = '+79886400069', display = '+7 988 640-00-69';
  const whatsapp = 'https://wa.me/' + phone.slice(1);
  const vk = 'https://vk.ru/remontstiralokmahackala';
  const max = 'https://max.ru/channel_remmhk';
  const $ = selector => document.querySelector(selector);
  function messageUrl(text) {
    const url = new URL(whatsapp);
    if (text) url.searchParams.set('text', text);
    return url.href;
  }
  function configureLink(anchor) {
    anchor.href = messageUrl(anchor.dataset.message);
    anchor.textContent = 'Написать в WhatsApp';
    return true;
  }
  window.RepairContact = {phone, display, whatsapp, messengerType:'whatsapp', configureLink};
  window.configureRepairMessageLink = configureLink;
  document.querySelectorAll('[data-configured-message]').forEach(configureLink);
  function link(href, label, className = '') {
    const a = document.createElement('a');
    a.href = href; a.textContent = label; a.className = className;
    return a;
  }
  document.querySelectorAll('button[data-call]').forEach(b => b.replaceWith(link('tel:' + phone, b.closest('.contact-list') ? 'Позвонить: ' + display : 'Позвонить Кириллу', b.className)));
  $('.hero .actions [data-callback]')?.remove();
  $('#services .section-head > p').textContent = 'Нажмите на симптом: посмотрите возможные причины и что делать до приезда мастера.';
  const area = $('#request-area'); area.add(new Option('Другой населённый пункт Дагестана'));
  const labels = {name:'Имя', contact:'Обратная связь', symptom:'Неисправность', brand:'Марка', area:'Район', details:'Подробности', service:'Работа', source:'Тема', problem:'Описание', rating:'Оценка', text:'Отзыв'};
  document.querySelectorAll('#lead, #callback-form, #review-form').forEach(form => {
    const review = form.id === 'review-form';
    const useMax = form.id === 'lead';
    const contacts = document.createElement('div'); contacts.className = 'form-real-contacts';
    contacts.append(link('tel:'+phone, 'Кирилл: '+display),link(whatsapp,'WhatsApp'),link(vk,'ВКонтакте'),link(max,'Канал MAX'));
    if(form.id!=='lead')form.prepend(contacts);
    const consent = form.querySelector('.consent span');
    const policy = document.createElement('button');
    policy.type = 'button'; policy.className = 'text-button'; policy.dataset.privacy = '';
    policy.textContent = 'политики конфиденциальности';
    consent.replaceChildren('Согласен на обработку персональных данных и принимаю условия ', policy, '.');
    if(form.closest('dialog')) form.closest('dialog').querySelector('p.hint').textContent = review ? 'Отзыв получит Кирилл. На сайте он автоматически не публикуется.' : 'Опишите поломку и укажите, как вам перезвонить.';
    const submit = form.querySelector('[type="submit"]'); submit.textContent = useMax ? 'Отправить в MAX' : 'Продолжить в WhatsApp';
    const hint = document.createElement('p'); hint.className = 'hint'; hint.textContent = useMax ? 'Текст заявки будет скопирован. Откроется канал MAX. Телефон и описание поломки отправляйте только в личном сообщении мастеру.' : 'Откроется чат с готовым текстом. Проверьте его и нажмите «Отправить».'; submit.after(hint);
    form.onsubmit = async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [review ? 'Кирилл, здравствуйте! Хочу оставить отзыв.' : 'Кирилл, здравствуйте! Нужен ремонт стиральной машины.'];
      for (const [key,value] of new FormData(form)) if (labels[key] && value.trim()) lines.push(`${labels[key]}: ${value.trim()}`);
      const text = lines.join('\n');
      if(!review && /^https?:$/.test(location.protocol)){
        const data=new FormData(form);
        const problem=useMax?['symptom','brand','area','details'].filter(k=>data.get(k)).map(k=>`${labels[k]}: ${data.get(k)}`).join('\n'):data.get('problem');
        const line=(s,max)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,max);
        fetch('request-backup.php',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({name:line(data.get('name'),80)||'Не указано',contact:data.get('contact'),problem:line(problem,800),source:form.id})}).catch(()=>{});
      }
      if (!useMax) { location.assign(messageUrl(text)); return; }
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const status = form.querySelector('.form-status');
        const copy = document.createElement('textarea'); copy.readOnly = true; copy.value = text;
        copy.setAttribute('aria-label','Текст заявки для копирования');
        status.replaceChildren('Скопируйте текст вручную, затем откройте MAX. ',copy,link(max,'Перейти в MAX','button'));
        copy.focus(); copy.select(); return;
      }
      location.assign(max);
    };
    form.hidden = false;
  });
  $('.contact-list').append(link(max,'Канал MAX'));
  const marks={'wa.me':['wa','<path d="M12 2.75a9.25 9.25 0 0 0-7.98 13.94L2.75 21.25l4.67-1.23A9.25 9.25 0 1 0 12 2.75Z"/><path fill="white" stroke="none" d="M9.1 6.6c-.45 0-.9.18-1.22.53-.5.54-.83 1.23-.83 2.12 0 2.95 4.7 7.65 7.65 7.65.89 0 1.58-.33 2.12-.83.35-.32.53-.77.53-1.22 0-.25-.15-.45-.38-.56l-2.4-1.18c-.25-.12-.55-.05-.72.17l-.82 1.04a8.74 8.74 0 0 1-3.35-3.35l1.04-.82c.22-.17.29-.47.17-.72l-1.18-2.4a.66.66 0 0 0-.61-.43Z"/>'],'vk.ru':['vk','<text x="12" y="16" text-anchor="middle" fill="white" stroke="none" font-size="12" font-weight="800">VK</text>'],'max.ru':['max','<path d="M3 20l1-5a9 9 0 118 6c-2 0-4-.6-5-1.6Z"/><path d="M8 15V9l4 4 4-4v6"/>']};
  for(const a of document.querySelectorAll('.contact-list a,.form-real-contacts a,.footer-socials a')){
    const mark=marks[a.hostname];if(!mark)continue;
    a.classList.add('messenger-link','messenger-'+mark[0]);
    a.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${mark[1]}</svg>`);
  }
})();
