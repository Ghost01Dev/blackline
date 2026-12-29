'use strict';
const nav=document.getElementById('navlinks'),menu=document.getElementById('menu-toggle');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}));
document.getElementById('year').textContent=new Date().getFullYear();
const date=document.getElementById('date');const today=new Date();date.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
const form=document.getElementById('booking-form'),status=document.getElementById('booking-status');
const phone='5531973169387';
function clean(id){return document.getElementById(id).value.trim()}
function showDate(v){return v?v.split('-').reverse().join('/'):'A combinar'}
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('service-select').value=btn.dataset.service;if(btn.dataset.type)document.getElementById('vehicle-type').value=btn.dataset.type;document.getElementById('agendamento').scrollIntoView({behavior:'smooth'});document.getElementById('customer').focus({preventScroll:true})}));
document.getElementById('vehicle-type').addEventListener('change',()=>{const type=clean('vehicle-type'),svc=document.getElementById('service-select');if(type==='Moto'&&(!svc.value||svc.value==='Lavagem de carros'))svc.value='Lavagem de motos';else if(type&&type!=='Moto'&&svc.value==='Lavagem de motos')svc.value='Lavagem de carros'});
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const name=clean('customer');if(!name){const customer=document.getElementById('customer');customer.setCustomValidity('Informe seu nome.');customer.reportValidity();return}const msg=['Olá, BLACKLINE! Gostaria de solicitar um agendamento.','','Nome: '+name,'Veículo: '+clean('vehicle-type')+(clean('model')?' — '+clean('model'):''),'Serviço: '+clean('service-select'),'Dia de preferência: '+showDate(clean('date')),'Turno: '+clean('period'),...(clean('notes')?['Observações: '+clean('notes')]:[]),'','Aguardo a confirmação de disponibilidade e valor. Obrigado!'].join('\n');const url='https://wa.me/'+phone+'?text='+encodeURIComponent(msg);status.hidden=false;status.replaceChildren();const note=document.createElement('span');note.textContent='Tudo pronto! Confirme e envie a mensagem no WhatsApp. Caso não abra, ';const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='toque aqui';status.append(note,link,'.');window.open(url,'_blank','noopener,noreferrer')});
const dlg=document.getElementById('photo-dialog'),dlgImg=document.getElementById('dialog-img'),caption=document.getElementById('dialog-caption');
document.querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{dlgImg.src=b.dataset.image;dlgImg.alt=b.querySelector('img').alt;caption.textContent=b.dataset.caption;dlg.showModal()}));
document.querySelector('.close-dialog').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
if('IntersectionObserver'in window){const sticky=document.querySelector('.mobile-cta');new IntersectionObserver(entries=>entries.forEach(entry=>sticky.classList.toggle('hide',entry.isIntersecting)),{threshold:.18}).observe(document.getElementById('agendamento'))}

const customer=document.getElementById('customer');
customer.addEventListener('input',()=>customer.setCustomValidity(''));
function syncPreview(){
  document.getElementById('preview-service').textContent=clean('service-select')||'Selecione';
  const vehicle=clean('vehicle-type'), model=clean('model');
  document.getElementById('preview-vehicle').textContent=vehicle ? vehicle+(model?' — '+model:'') : 'Selecione';
  const preference=[clean('date')?showDate(clean('date')):'',clean('period')==='A combinar'?'':clean('period')].filter(Boolean);
  document.getElementById('preview-date').textContent=preference.join(' • ')||'A combinar';
}
form.addEventListener('input',syncPreview);
form.addEventListener('change',syncPreview);
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',syncPreview));
syncPreview();
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}});
const shareBtn=document.getElementById('share-site'),shareStatus=document.getElementById('share-status');
shareBtn.addEventListener('click',async()=>{
  const url='https://ghost01dev.github.io/blackline/';
  try{
    if(navigator.share){await navigator.share({title:'BLACKLINE | Cuidados Automotivos',text:'Conheça a BLACKLINE e solicite seu atendimento.',url});return}
    if(navigator.clipboard){await navigator.clipboard.writeText(url);shareStatus.textContent='Link copiado!';return}
  }catch(e){if(e.name==='AbortError')return}
  shareStatus.replaceChildren();
  const link=document.createElement('a');link.href=url;link.textContent=url;link.className='text-link';shareStatus.append('Copie o endereço: ',link);
});
