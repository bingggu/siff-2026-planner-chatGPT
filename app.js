const tabs=[...document.querySelectorAll('[data-tab]')];
function showTab(id){document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===id));document.querySelectorAll('.panel').forEach(x=>x.classList.toggle('active',x.id===id));window.scrollTo({top:0,behavior:'smooth'});}
tabs.forEach(x=>x.addEventListener('click',()=>showTab(x.dataset.tab)));
const KEY='siff2026_my_schedule_v1';
let plans=JSON.parse(localStorage.getItem(KEY)||'[]');
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(plans));render();}
function render(){
  $('planCount').textContent=plans.length;
  const list=$('planList');
  if(!plans.length){list.innerHTML='<div class="empty-state">아직 추가한 상영 회차가 없습니다.<br>날짜와 프로그램을 입력해 나만의 관람 계획을 만들어보세요.</div>';return;}
  list.innerHTML='';
  plans.sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
  plans.forEach(p=>{
    const item=document.createElement('article');item.className='plan-item';
    const time=document.createElement('div');time.className='plan-time';time.textContent=p.start+(p.end?' — '+p.end:'');const day=document.createElement('small');day.textContent=p.date;time.append(day);
    const info=document.createElement('div');info.className='plan-info';const title=document.createElement('b');title.textContent=p.title;const detail=document.createElement('small');detail.textContent=[p.venue,p.theater,p.memo].filter(Boolean).join(' · ');info.append(title,detail);
    const del=document.createElement('button');del.className='delete-btn';del.textContent='삭제';del.addEventListener('click',()=>{plans=plans.filter(x=>x.id!==p.id);save();});
    item.append(time,info,del);list.append(item);
  });
}
$('planForm').addEventListener('submit',e=>{
  e.preventDefault();
  const p={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),date:$('planDate').value,start:$('planStart').value,end:$('planEnd').value,title:$('planTitle').value.trim(),venue:$('planVenue').value,theater:$('planTheater').value.trim(),memo:$('planMemo').value.trim()};
  if(plans.some(x=>x.date===p.date&&x.start===p.start&&x.title===p.title&&x.theater===p.theater)){alert('동일한 일정이 이미 등록되어 있습니다.');return;}
  plans.push(p);e.target.reset();save();
});
$('clearPlan').addEventListener('click',()=>{if(confirm('저장된 시간표를 모두 삭제할까요?')){plans=[];save();}});
$('dateJump').addEventListener('change',e=>{
  if(!e.target.value)return;
  const frame=$('scheduleFrame');
  frame.src='https://iff.day/ko/seoul-independent/52/schedule?view=all';
  window.open('https://iff.day/ko/seoul-independent/52/schedule?view=all','_blank','noopener');
});
render();
