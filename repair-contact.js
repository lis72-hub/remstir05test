(() => {
  'use strict';
  const phone = '+79886400069', display = '+7 988 640-00-69';
  const whatsapp = 'https://wa.me/' + phone.slice(1);
  const vk = 'https://vk.ru/remontstiralokmahackala';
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
    const contacts = document.createElement('div'); contacts.className = 'form-real-contacts';
    contacts.append(link('tel:'+phone, 'Кирилл: '+display),link(whatsapp,'WhatsApp'),link(vk,'ВКонтакте'));
    form.prepend(contacts);
    const consent = form.querySelector('.consent span');
    consent.firstChild.textContent = 'Согласен передать введённые данные в WhatsApp для связи с Кириллом. ';
    if(form.closest('dialog')) form.closest('dialog').querySelector('p.hint').textContent = review ? 'Отзыв получит Кирилл. На сайте он автоматически не публикуется.' : 'Опишите поломку и укажите, как вам перезвонить.';
    const submit = form.querySelector('[type="submit"]'); submit.textContent = 'Продолжить в WhatsApp';
    const hint = document.createElement('p'); hint.className = 'hint'; hint.textContent = 'Откроется чат с готовым текстом. Проверьте его и нажмите «Отправить».'; submit.after(hint);
    form.onsubmit = event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [review ? 'Кирилл, здравствуйте! Хочу оставить отзыв.' : 'Кирилл, здравствуйте! Нужен ремонт стиральной машины.'];
      for (const [key,value] of new FormData(form)) if (labels[key] && value.trim()) lines.push(`${labels[key]}: ${value.trim()}`);
      location.assign(messageUrl(lines.join('\n')));
    };
    form.hidden = false;
  });
})();
