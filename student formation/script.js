const $=id=>document.getElementById(id);
let courses=[], current=null, students=[];
try{students=JSON.parse(localStorage.getItem('students')||'[]')}catch(e){students=[]}
const grade=a=>a>=80?'Excellent':a>=50?'Pass':'Fail';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const persist=()=>{try{localStorage.setItem('students',JSON.stringify(students))}catch(e){}};

function renderCourses(){
  const tb=$('ctable').querySelector('tbody');
  $('ctable').classList.toggle('hide',!courses.length);
  tb.innerHTML=courses.map((c,i)=>`<tr><td>${esc(c.name)}</td><td>${c.mark}</td>
  <td><span class="badge ${c.mark>=50?'Pass':'Fail'}">${c.mark>=50?'Pass':'Fail'}</span></td>
  <td><button class="x" data-i="${i}" type="button">✕</button></td></tr>`).join('');
}
function renderStudents(){
  $('empty').classList.toggle('hide',students.length>0);
  $('students').innerHTML=students.map((s,i)=>`<tr><td>${esc(s.name)}</td>
  <td>${s.courses.map(c=>esc(c.name)+' '+c.mark).join(', ')}</td><td>${s.total}</td><td>${s.avg}</td>
  <td><span class="badge ${s.res}">${s.res}</span></td><td><button class="x" data-s="${i}" type="button">✕</button></td></tr>`).join('');
}
$('add').onclick=()=>{
  const n=$('course').value.trim(), m=$('mark').value;
  if(!n) return $('err').textContent='Enter a course name.';
  if(m===''||isNaN(m)||m<0||m>100) return $('err').textContent='Mark must be a number from 0 to 100.';
  $('err').textContent='';
  courses.push({name:n,mark:Number(m)});
  $('course').value='';$('mark').value='';$('course').focus();
  $('result').classList.add('hide');current=null;
  renderCourses();
};
$('mark').addEventListener('keydown',e=>{if(e.key==='Enter')$('add').click()});
$('ctable').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){courses.splice(i,1);renderCourses();$('result').classList.add('hide')}};
$('calc').onclick=()=>{
  const name=$('name').value.trim();
  if(!name) return $('err').textContent='Enter the student name first.';
  if(!courses.length) return $('err').textContent='Add at least one course.';
  $('err').textContent='';
  const total=courses.reduce((s,c)=>s+c.mark,0);
  const avg=+(total/courses.length).toFixed(1);
  const res=grade(avg);
  current={name,courses:[...courses],total,avg,res};
  $('rname').textContent=name;$('rtotal').textContent=total+' / '+courses.length*100;
  $('ravg').textContent=avg;$('rres').textContent=res;$('rres').className='badge '+res;
  $('result').classList.remove('hide');
};
$('save').onclick=()=>{
  if(!current) return;
  students.push(current);persist();renderStudents();
  courses=[];current=null;$('name').value='';renderCourses();$('result').classList.add('hide');
};
$('reset').onclick=()=>{courses=[];current=null;$('name').value='';$('err').textContent='';renderCourses();$('result').classList.add('hide')};
$('students').onclick=e=>{const i=e.target.dataset.s;if(i!==undefined){students.splice(i,1);persist();renderStudents()}};
renderStudents();
