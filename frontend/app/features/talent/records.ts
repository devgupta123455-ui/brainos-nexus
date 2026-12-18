export type RecordRow = {id:string; name:string; role:string; notes:string; status:string};
export function validRows(value:unknown):value is RecordRow[]{return Array.isArray(value)&&value.every(r=>r!==null&&typeof r==='object'&&['id','name','role','notes','status'].every(k=>typeof r[k]==='string'))&&new Set(value.map(r=>r.id)).size===value.length;}
export function newId(rows:RecordRow[]){let id:string;do{id=globalThis.crypto?.randomUUID?.()??`demo-${Date.now()}-${Math.random().toString(36).slice(2)}`;}while(rows.some(r=>r.id===id));return id;}

export function buildCsv(visible:RecordRow[]){const cell=(v:string)=>'"'+(/^[\s]*[=+@-]/.test(v)?"'"+v:v).replace(/"/g,'""')+'"';const csv=[['Name','Role / department','Notes','Status'],...visible.map(r=>[r.name,r.role,r.notes,r.status])].map(r=>r.map(cell).join(',')).join('\r\n');return csv;}
