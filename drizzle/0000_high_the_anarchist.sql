CREATE TABLE `contents` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` text PRIMARY KEY NOT NULL,
	`student_id` text NOT NULL,
	`date` text NOT NULL,
	`is_first_class` integer NOT NULL,
	`previous_topic` text NOT NULL,
	`previous_teacher` text NOT NULL,
	`homework_suggested` text NOT NULL,
	`notes` text NOT NULL,
	`duration` integer NOT NULL,
	`content_id` text NOT NULL,
	FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`content_id`) REFERENCES `contents`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `students` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`company` text NOT NULL,
	`industry` text NOT NULL,
	`role` text NOT NULL,
	`country` text NOT NULL,
	`spanish_level` text NOT NULL,
	`first_class_date` text NOT NULL,
	`last_class_taken_date` text NOT NULL,
	`notes_global` text NOT NULL
);
