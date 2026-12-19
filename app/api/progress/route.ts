import {env} from "cloudflare:workers";
import {getChatGPTUser} from "@/app/chatgpt-auth";
import {readyCourses,getReadyCourse} from "@/lib/readyCourses";
import {quizzes} from "@/lib/quizzes";
import type {Progress} from "@/lib/progress";
export const dynamic="force-dynamic";
const json=(value:unknown,status=200)=>Response.json(value,{status,headers:{"Cache-Control":"no-store"}});
async function readProgress(userId:string):Promise<Progress>{
 const db=env.DB;
 const [l,q]=await db.batch([
  db.prepare("SELECT course_slug,lesson_index FROM lesson_completion WHERE user_id=? ORDER BY lesson_index").bind(userId),
  db.prepare("SELECT course_slug,score,passed,completed_at FROM quiz_results WHERE user_id=?").bind(userId)
 ]);
 const result:Progress={};
 for(const course of readyCourses)result[course.slug]={lessons:[],score:null,passed:false,completedAt:null};
 for(const row of l.results as {course_slug:string;lesson_index:number}[]){if(result[row.course_slug])result[row.course_slug].lessons.push(row.lesson_index)}
 for(const row of q.results as {course_slug:string;score:number;passed:number;completed_at:string}[]){if(result[row.course_slug])Object.assign(result[row.course_slug],{score:row.score,passed:row.passed===1,completedAt:row.completed_at})}
 return result;
}
export async function GET(){
 const user=await getChatGPTUser();if(!user)return json({error:"Logg inn for å lagre fremdrift."},401);
 try{return json({progress:await readProgress(user.userId)})}catch{return json({error:"Fremdriften kunne ikke hentes. Prøv igjen."},503)}
}
export async function POST(request:Request){
 const user=await getChatGPTUser();if(!user)return json({error:"Logg inn for å lagre fremdrift."},401);
 // Require JSON; the browser cannot send a cross-origin simple form to this endpoint.
 if(request.headers.get("origin") && request.headers.get("origin")!==new URL(request.url).origin)return json({error:"Ugyldig opprinnelse."},403);
 if(!request.headers.get("content-type")?.startsWith("application/json"))return json({error:"Ugyldig format."},415);
 let input:any;try{input=await request.json()}catch{return json({error:"Ugyldig forespørsel."},400)}
 if(!input||typeof input.slug!=="string")return json({error:"Ugyldig kurs."},400);
 const course=getReadyCourse(input.slug);if(!course)return json({error:"Fant ikke kurset."},404);
 const db=env.DB; const args=[user.userId,course.slug];
 try{
  if(input.action==="complete"){
   if(!Number.isInteger(input.lesson)||input.lesson<0||input.lesson>=course.lessons.length)return json({error:"Ugyldig leksjon."},400);
   await db.prepare("INSERT OR IGNORE INTO lesson_completion(user_id,course_slug,lesson_index) VALUES(?,?,?)").bind(...args,input.lesson).run();
  }else if(input.action==="reset"){
   await db.batch([db.prepare("DELETE FROM lesson_completion WHERE user_id=? AND course_slug=?").bind(...args),db.prepare("DELETE FROM quiz_results WHERE user_id=? AND course_slug=?").bind(...args)]);
  }else if(input.action==="quiz"){
   const questions=quizzes[course.slug], answers=input.answers;
   if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((x,i)=>!Number.isInteger(x)||x<0||x>=questions[i].options.length))return json({error:"Svar på alle spørsmål."},400);
   const count=await db.prepare("SELECT COUNT(*) AS n FROM lesson_completion WHERE user_id=? AND course_slug=?").bind(...args).first<number>("n");
   if(count!==course.lessons.length)return json({error:"Fullfør alle leksjonene først."},409);
   const score=Math.round(100*answers.filter((x,i)=>x===questions[i].correct).length/questions.length);
   await db.prepare("INSERT INTO quiz_results(user_id,course_slug,score,passed) VALUES(?,?,?,?) ON CONFLICT(user_id,course_slug) DO UPDATE SET score=excluded.score,passed=excluded.passed,completed_at=datetime('now') WHERE quiz_results.passed=0 OR excluded.passed=1").bind(...args,score,score>=67?1:0).run();
   return json({progress:await readProgress(user.userId),attempt:{score,passed:score>=67,details:questions.map((q,i)=>({correct:answers[i]===q.correct,explanation:q.explanation}))}});
  }else return json({error:"Ukjent handling."},400);
  return json({progress:await readProgress(user.userId)});
 }catch{return json({error:"Fremdriften kunne ikke lagres. Prøv igjen."},503)}
}
