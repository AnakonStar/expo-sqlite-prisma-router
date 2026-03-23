import * as SQLite from 'expo-sqlite';
import { SqliteAdapter } from './adapter.service';
import { schema, tables } from './schema';
import type { DatabaseSchema } from './schema.types';

// 🧩 Tipos utilitários
type WhereInput<T> = Partial<T>;
type SelectInput<T> = { [K in keyof T]?: boolean };
type IncludeInput = { [relation: string]: boolean | Record<string, any> };

interface QueryOptions<T> {
    where?: WhereInput<T>;
    include?: IncludeInput;
    select?: SelectInput<T>;
}

// 🧠 Construtor de WHERE
function buildWhereClause(where?: Record<string, any>) {
    if (!where) return { clause: '', params: [] };
    const keys = Object.keys(where);
    const clause = 'WHERE ' + keys.map((k) => `${k} = ?`).join(' AND ');
    const params = keys.map((k) => where[k]);
    return { clause, params };
}

// 🧠 Construtor de SELECT
function buildSelectClause<T>(select?: SelectInput<T>, table?: string) {
    if (!select) return `${table || ''}.*`;
    const selected = Object.entries(select)
        .filter(([_, enabled]) => enabled)
        .map(([key]) => `${table || ''}.${key}`);
    return selected.length > 0 ? selected.join(', ') : `${table || ''}.*`;
}

// 🧠 Construtor de JOIN (include)
function buildIncludeClause(include?: IncludeInput, parentTable?: string) {
    if (!include) return '';
    let joins: string[] = [];

    for (const [relation, config] of Object.entries(include)) {
        const fkColumn = `id_${relation}`;
        const joinType = `LEFT JOIN ${relation} ON ${parentTable}.${fkColumn} = ${relation}.id`;
        joins.push(joinType);

        // Suporte a include aninhado (recursive)
        if (typeof config === 'object' && !Array.isArray(config)) {
            const nested = buildIncludeClause(config as IncludeInput, relation);
            if (nested) joins.push(nested);
        }
    }

    return joins.join(' ');
}

export class PrismaLite<T extends keyof DatabaseSchema> {
    private adapter: SqliteAdapter;
    private table: T;
    private columns: string[];

    constructor(adapter: SqliteAdapter, table: T, columns: string[]) {
        this.adapter = adapter;
        this.table = table;
        this.columns = columns;
    }

    // CREATE
    async create(data: DatabaseSchema[T]): Promise<DatabaseSchema[T]> {
        const keys = Object.keys(data);
        const placeholders = keys.map(() => '?').join(',');
        const values = keys.map((k) => (data as any)[k]);
        const sql = `INSERT INTO ${this.table} (${keys.join(',')}) VALUES (${placeholders})`;
        await this.adapter.run(sql, values);
        const created = await this.adapter.get<DatabaseSchema[T]>(
            `SELECT * FROM ${this.table} ORDER BY id DESC LIMIT 1`
        );
        return created!;
    }

    // FIND MANY
    async findMany(options?: QueryOptions<DatabaseSchema[T]>): Promise<any[]> {
        const { where, include, select } = options || {};
        const { clause, params } = buildWhereClause(where);
        const selectClause = buildSelectClause(select, this.table as string);
        const includeClause = buildIncludeClause(include, this.table as string);

        const sql = `SELECT ${selectClause} FROM ${this.table} ${includeClause} ${clause}`;
        return this.adapter.all(sql, params);
    }

    // FIND UNIQUE
    async findUnique(options: QueryOptions<DatabaseSchema[T]>): Promise<any | null> {
        const { where, include, select } = options || {};
        const { clause, params } = buildWhereClause(where);
        const selectClause = buildSelectClause(select, this.table as string);
        const includeClause = buildIncludeClause(include, this.table as string);

        const sql = `SELECT ${selectClause} FROM ${this.table} ${includeClause} ${clause} LIMIT 1`;
        return this.adapter.get(sql, params);
    }

    // UPDATE
    async update(args: { where: Partial<DatabaseSchema[T]>; data: Partial<DatabaseSchema[T]> }): Promise<number> {
        const dataKeys = Object.keys(args.data);
        const setClause = dataKeys.map((k) => `${k} = ?`).join(', ');
        const { clause, params: whereParams } = buildWhereClause(args.where);
        const sql = `UPDATE ${this.table} SET ${setClause} ${clause}`;
        await this.adapter.run(sql, [...dataKeys.map((k) => (args.data as any)[k]), ...whereParams]);
        return 1;
    }

    // DELETE
    async delete(where: Partial<DatabaseSchema[T]>): Promise<number> {
        const { clause, params } = buildWhereClause(where);
        const sql = `DELETE FROM ${this.table} ${clause}`;
        await this.adapter.run(sql, params);
        return 1;
    }
}

export class PrismaLikeClient {
    private db!: SQLite.SQLiteDatabase;
    private adapter!: SqliteAdapter;
    private initialized = false;

    async init() {
        if (this.initialized) return;
        this.initialized = true;

        console.log('Opening SQLite database...');
        this.db = await SQLite.openDatabaseAsync('app.db');
        this.adapter = new SqliteAdapter(this.db);

        console.log('Applying schema...');
        const statements = schema
            .split(';')
            .map((s) => s.trim())
            .filter((s) => s);
        for (const stmt of statements) {
            await this.adapter.run(stmt);
        }

        console.log('Generating PrismaLite instances for all tables...');
        for (const [tableName, columns] of Object.entries(tables)) {
            (this as any)[tableName] = new PrismaLite(
                this.adapter,
                tableName as keyof DatabaseSchema,
                columns
            );
        }

        console.log('Schema applied and tables initialized ✅');
    }
}

export type PrismaLikeClientWithTables = PrismaLikeClient & {
    [K in keyof DatabaseSchema]: PrismaLite<K>;
};

export const sqlite = new PrismaLikeClient() as PrismaLikeClientWithTables;
