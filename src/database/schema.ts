// src/database/schema.ts
export const schema = `
    CREATE TABLE IF NOT EXISTS user_status (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        rank INTEGER DEFAULT 1,
        id_user_status INTEGER,
        FOREIGN KEY (id_user_status) REFERENCES user_status(id)
    );

    CREATE TABLE IF NOT EXISTS user_role (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS exam_content (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        id_exam INTEGER,
        FOREIGN KEY (id_exam) REFERENCES exam(id)
    );

    CREATE TABLE IF NOT EXISTS exam_sub_content (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        id_exam_content INTEGER,
        FOREIGN KEY (id_exam_content) REFERENCES exam_content(id)
    );

    CREATE TABLE IF NOT EXISTS exam (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        id_exam_status INTEGER,
        date TEXT,
        FOREIGN KEY (id_exam_status) REFERENCES exam_status(id)
    );

    CREATE TABLE IF NOT EXISTS exam_status (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    );
`;

export const tables = {
    user_status: ['id', 'name'],
    user: ['id', 'name', 'rank', 'id_user_status'],
    exam: ['id', 'title', 'description', 'date', 'id_exam_status'],
    exam_content: ['id', 'title', 'description', 'created_at', 'id_exam'],
    exam_sub_content: ['id', 'title', 'description', 'created_at', 'id_exam_content'],
    user_role: ['id', 'name'],
    exam_status: ['id', 'name'],
};
