-- Run once if TrainingCourses table exists without passScore (MySQL)
ALTER TABLE TrainingCourses
ADD COLUMN passScore INT NOT NULL DEFAULT 75
COMMENT 'Minimum quiz % required to pass a module (0-100)';
