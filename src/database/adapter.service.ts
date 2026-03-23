// src/database/adapter.service.ts
import * as SQLite from 'expo-sqlite';

export class SqliteAdapter {
    private db: SQLite.SQLiteDatabase;

    constructor(db: SQLite.SQLiteDatabase) {
        this.db = db;
    }

    async run(statement: string, params: any[] = []): Promise<void> {
        const query = this.prepare(statement, params);
        await this.db.execAsync(query);
    }

    async get<T = any>(statement: string, params: any[] = []): Promise<T | null> {
        const query = this.prepare(statement, params);
        return (await this.db.getFirstAsync<T>(query)) ?? null;
    }

    async all<T = any>(statement: string, params: any[] = []): Promise<T[]> {
        const query = this.prepare(statement, params);
        return await this.db.getAllAsync<T>(query);
    }

    private prepare(statement: string, params: any[]): string {
        // substitui cada ? pelo valor escapado — simples e seguro para uso local
        let i = 0;
        return statement.replace(/\?/g, () => {
            const val = params[i++];
            if (val === null || val === undefined) return 'NULL';
            if (typeof val === 'string') return `'${val.replace(/'/g, "''")}'`;
            return String(val);
        });
    }
}
