export interface UserStatus {
  id?: number;
  name: string;
}

export interface User {
  id?: number;
  name: string;
  rank?: number | null;
  id_user_status?: number | null;
}

export interface UserRole {
  id?: number;
  name: string;
}

export interface ExamContent {
  id?: number;
  title: string;
  description?: string | null;
  created_at?: string | null;
  id_exam?: number | null;
}

export interface ExamSubContent {
  id?: number;
  title: string;
  description?: string | null;
  created_at?: string | null;
  id_exam_content?: number | null;
}

export interface Exam {
  id?: number;
  title: string;
  description?: string | null;
  id_exam_status?: number | null;
  date?: string | null;
}

export interface ExamStatus {
  id?: number;
  name: string;
}

export interface DatabaseSchema {
  user_status: UserStatus;
  user: User;
  user_role: UserRole;
  exam_content: ExamContent;
  exam_sub_content: ExamSubContent;
  exam: Exam;
  exam_status: ExamStatus;
}
