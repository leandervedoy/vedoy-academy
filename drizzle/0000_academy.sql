CREATE TABLE lesson_completion (
  user_id TEXT NOT NULL,
  course_slug TEXT NOT NULL,
  lesson_index INTEGER NOT NULL CHECK(lesson_index >= 0),
  completed_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, course_slug, lesson_index)
);
--> statement-breakpoint
CREATE TABLE quiz_results (
  user_id TEXT NOT NULL,
  course_slug TEXT NOT NULL,
  score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100),
  passed INTEGER NOT NULL CHECK(passed IN (0,1)),
  completed_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, course_slug)
);
