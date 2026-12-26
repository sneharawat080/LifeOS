export const dateKey = (date = new Date()) => {
  const d = new Date(date);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
};
export const previousDays = (n=7, now=new Date()) => Array.from({length:n},(_,i)=>{
  const d=new Date(now); d.setDate(d.getDate()-n+1+i); return dateKey(d);
});
export const uid = () => globalThis.crypto?.randomUUID?.() || String(Date.now())+'-'+Math.random().toString(36).slice(2);
export function seed(now=new Date()){
  const days=previousDays(7,now), today=days[6];
  return {
    tasks:[
      {id:'t1',title:'Prepare weekly priorities',area:'Career',due:today,done:false},
      {id:'t2',title:'Review product discovery notes',area:'Career',due:today,done:true},
      {id:'t3',title:'Take a screen break',area:'Wellbeing',due:today,done:false},
      {id:'t4',title:'Organize project backlog',area:'Productivity',due:today,done:false},
      {id:'t5',title:'Finish a learning module',area:'Career',due:today,done:true}
    ],
    habits:[
      {id:'h1',title:'Daily reflection',area:'Mindfulness',days:[...days.slice(0,3),days[5]]},
      {id:'h2',title:'Move my body',area:'Wellbeing',days:[days[0],days[2],days[4],today]},
      {id:'h3',title:'Read or learn',area:'Career',days:days.slice(1,5)},
      {id:'h4',title:'Plan tomorrow',area:'Productivity',days:days.slice(3,6)}
    ],
    goals:[
      {id:'g1',title:'Complete product portfolio',area:'Career',target:5,progress:3,unit:'milestones'},
      {id:'g2',title:'Read 4 books',area:'Personal growth',target:4,progress:1,unit:'books'},
      {id:'g3',title:'Build a consistent reflection habit',area:'Wellbeing',target:14,progress:8,unit:'sessions'}
    ],
    checkins:[{day:days[4],energy:3,mood:'Okay',note:''},{day:days[5],energy:4,mood:'Good',note:'A productive day.'}],
    sessions:[{day:days[2],minutes:25},{day:days[4],minutes:25},{day:days[5],minutes:50}]
  };
}
export function stats(data, now=new Date()){
  const today=dateKey(now), days=previousDays(7,now);
  const tasks=data.tasks.filter(t=>t.due===today);
  const completed=tasks.filter(t=>t.done).length;
  const habits=data.habits.filter(h=>h.days.includes(today)).length;
  const focus=data.sessions.filter(s=>days.includes(s.day)).reduce((n,s)=>n+s.minutes,0);
  const history=days.map(day=>({day,habits:data.habits.filter(h=>h.days.includes(day)).length,focus:data.sessions.filter(s=>s.day===day).reduce((n,s)=>n+s.minutes,0)}));
  return {completed,total:tasks.length,habits,habitTotal:data.habits.length,focus,history,checkin:data.checkins.find(c=>c.day===today),goals:data.goals.filter(g=>g.progress>=g.target).length};
}
export function toggleHabit(data,id,day=dateKey()){
  return {...data,habits:data.habits.map(h=>h.id===id?{...h,days:h.days.includes(day)?h.days.filter(d=>d!==day):[...h.days,day]}:h)};
}
export function saveCheckin(data,checkin){
  return {...data,checkins:[...data.checkins.filter(c=>c.day!==checkin.day),checkin]};
}
export function updateGoal(data,id,delta){
  return {...data,goals:data.goals.map(g=>g.id===id?{...g,progress:Math.max(0,Math.min(g.target,g.progress+delta))}:g)};
}
