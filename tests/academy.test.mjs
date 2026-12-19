import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {readyCourses} from "../lib/readyCourses.ts";
import {quizzes} from "../lib/quizzes.ts";

test("all four source courses and sixteen complete lessons are present",()=>{
 const ids=["trygg-pc-start","iphone-grunnkurs","android-grunnkurs","unngaa-nettsvindel"];
 assert.deepEqual(readyCourses.map(x=>x.slug),ids);
 assert.equal(readyCourses.reduce((n,c)=>n+c.lessons.length,0),16);
 for(const course of readyCourses){assert.equal(course.lessons.length,4);for(const l of course.lessons){assert.ok(l.title&&l.intro&&l.tip);assert.equal(l.steps.length,4)}}
});
test("each course has a complete scored self-check",()=>{
 for(const course of readyCourses){const questions=quizzes[course.slug];assert.equal(questions.length,3);questions.forEach(q=>{assert.ok(q.explanation&&q.question);assert.ok(q.correct>=0&&q.correct<q.options.length)})}
});
test("D1 migration maintains separate users and idempotent completion",()=>{
 const db=new DatabaseSync(":memory:");db.exec(readFileSync(new URL("../drizzle/0000_academy.sql",import.meta.url),"utf8"));
 let insert=db.prepare("INSERT OR IGNORE INTO lesson_completion(user_id,course_slug,lesson_index) VALUES(?,?,?)");
 insert.run("a","trygg-pc-start",0);insert.run("a","trygg-pc-start",0);insert.run("b","trygg-pc-start",1);
 assert.equal(db.prepare("SELECT COUNT(*) AS count FROM lesson_completion WHERE user_id=?").get("a").count,1);
 assert.equal(db.prepare("SELECT lesson_index FROM lesson_completion WHERE user_id=?").get("b").lesson_index,1);
 db.prepare("DELETE FROM lesson_completion WHERE user_id=? AND course_slug=?").run("a","trygg-pc-start");
 assert.equal(db.prepare("SELECT COUNT(*) AS count FROM lesson_completion").get().count,1);
 assert.throws(()=>db.prepare("INSERT INTO quiz_results(user_id,course_slug,score,passed) VALUES(?,?,?,?)").run("b","trygg-pc-start",101,1));
 db.close();
});
