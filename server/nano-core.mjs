// Nano local coding engine: templates + explicit rules + learning retrieval.
// It is not a general-purpose trained LLM. No third-party model is called.
export function generateFromPrompt(prompt){
 const p=prompt.trim();if(!p)return{ok:false,error:"กรุณาพิมพ์คำสั่ง"};
 const m=p.match(/(?:ชื่อ|name)\s*[:=]?\s*([^\n,]+)/i),name=(m?.[1]||"Nano Generated Project").trim().slice(0,60);
 if(/สร้าง.*(เว็บ|เว็บไซต์|website)|website.*create/i.test(p))return{ok:true,engine:"Nano Website Generator",action:"website",project:{name,description:p},message:"พบคำสั่งสร้างเว็บไซต์ สามารถกดสร้างโปรเจกต์เพื่อบันทึกไฟล์ HTML/CSS/JS จริงได้"};
 if(/debug|แก้บั๊ก|วิเคราะห์โค้ด|review code/i.test(p))return{ok:true,engine:"Nano Code Assistant",action:"review",message:"เปิด Workspace แล้ววางโค้ดเพื่อใช้ Code Review และ Security Lab ตรวจสอบได้",checks:["syntax (ต้องใช้ runtime/compiler ของภาษานั้น)","โครงสร้างและความอ่านง่าย","ความเสี่ยงด้านความปลอดภัย"]};
 if(/lua|luau|python|javascript|typescript|html|css|c\+\+|c#|php/i.test(p))return{ok:true,engine:"Nano Coding Router",action:"code",message:"จำแนกคำสั่งเป็นงานเขียนโปรแกรมแล้ว แต่รุ่น local นี้ยังสร้างโค้ดอิสระจากคำสั่งทั่วไปได้จำกัด สามารถสร้าง/แก้ไฟล์จริงใน Workspace และเพิ่มกฎหรือเทมเพลตได้",languages:["Lua","Luau","Python","C","C++","C#","JavaScript","JSON","PHP","HTML","CSS"]};
 return{ok:true,engine:"Nano Local Assistant",action:"help",message:"Nano Core ประมวลผลด้วยกฎและเทมเพลตในเครื่อง ไม่มีการเรียกโมเดลภายนอก คำสั่งที่ไม่มีกฎรองรับจะไม่ถูกแต่งคำตอบขึ้นมา"};
}
export function scanCode(code,language="auto"){
 const rules=[
  {id:"hardcoded-secret",re:/(api[_-]?key|secret|password|token)\s*[:=]\s*["'][^"']{8,}["']/ig,severity:"high",title:"อาจมี Secret ฝังอยู่ในซอร์ส",advice:"ย้าย secret ไปใช้ environment variables หรือ secret manager และเปลี่ยนคีย์ที่เคยเผยแพร่"},
  {id:"dynamic-eval",re:/\beval\s*\(/ig,severity:"high",title:"พบการประมวลผลโค้ดแบบ dynamic",advice:"หลีกเลี่ยง eval; ใช้ parser หรือ API ที่จำกัดความสามารถแทน"},
  {id:"shell-exec",re:/(child_process\.(exec|execSync)|os\.system\s*\(|subprocess\.(run|Popen|call)\s*\()/ig,severity:"high",title:"พบการเรียกคำสั่งระบบ",advice:"ตรวจสอบว่าข้อมูลผู้ใช้ไม่ถูกนำไปต่อคำสั่ง shell; ใช้ allowlist และ argument arrays"},
  {id:"sql-concat",re:/(SELECT|UPDATE|DELETE|INSERT)[\s\S]{0,100}(\+\s*[a-zA-Z_$]|\$\{)/ig,severity:"medium",title:"อาจประกอบ SQL ด้วย string",advice:"ใช้ parameterized queries / prepared statements"},
  {id:"unsafe-html",re:/\.innerHTML\s*=/ig,severity:"medium",title:"กำหนด innerHTML โดยตรง",advice:"ใช้ textContent หรือ sanitize HTML ด้วยไลบรารีที่เชื่อถือได้"},
  {id:"weak-hash",re:/\b(md5|sha1)\s*\(/ig,severity:"medium",title:"พบ hash ที่ไม่เหมาะกับรหัสผ่าน",advice:"ใช้ Argon2id, scrypt หรือ bcrypt สำหรับ password hashing"},
  {id:"disabled-tls",re:/(rejectUnauthorized\s*:\s*false|verify\s*=\s*False)/ig,severity:"high",title:"อาจปิดการตรวจสอบ TLS",advice:"เปิด certificate verification และแก้ trust chain ให้ถูกต้อง"},
  {id:"wildcard-cors",re:/Access-Control-Allow-Origin['"]?\s*[:=]\s*['"]\*['"]/ig,severity:"low",title:"พบ CORS wildcard",advice:"จำกัด origin ให้เฉพาะโดเมนที่จำเป็น"}
 ];
 const findings=[];for(const r of rules){r.re.lastIndex=0;let m;while((m=r.re.exec(code))!==null){const line=code.slice(0,m.index).split("\n").length;findings.push({id:r.id,severity:r.severity,title:r.title,line,match:m[0].slice(0,90),advice:r.advice});if(findings.length>100)break}}
 const counts={high:0,medium:0,low:0};findings.forEach(f=>counts[f.severity]++);
 return{ok:true,mode:"defensive-static-analysis",language,summary:findings.length?`พบประเด็นที่ควรตรวจสอบ ${findings.length} รายการ`:"ไม่พบรูปแบบเสี่ยงจากกฎพื้นฐาน (ไม่ได้แปลว่าปลอดภัยแน่นอน)",counts,findings,disclaimer:"การสแกนแบบ static rule เป็นเพียงการคัดกรองเบื้องต้น อาจมี false positive/false negative และไม่แทนการทดสอบโดยผู้เชี่ยวชาญ"};
}