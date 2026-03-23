// scripts/generate-schema-types.ts
import fs from "fs";
import path from "path";
import { schema } from "../src/database/schema";

/**
 * Mapeia tipos SQL -> TypeScript
 */
function mapSqlTypeToTs(sqlType: string): string {
    const type = sqlType.toLowerCase();
    if (type.includes("int")) return "number";
    if (type.includes("real") || type.includes("float") || type.includes("double")) return "number";
    if (type.includes("char") || type.includes("text") || type.includes("clob")) return "string";
    if (type.includes("bool")) return "boolean";
    if (type.includes("date") || type.includes("time")) return "string";
    return "any";
}

/**
 * Analisa o schema SQL e extrai tabelas e colunas
 */
function parseSchema(sql: string) {
    const tables: Record<string, { name: string; type: string; nullable: boolean; isPrimary: boolean }[]> = {};

    // Divide por CREATE TABLE
    const tableDefs = sql
        .split(/CREATE TABLE IF NOT EXISTS|CREATE TABLE/i)
        .map((s) => s.trim())
        .filter((s) => s.startsWith('"') || s.startsWith("'") || s.match(/^[a-z_]/i));

    for (const def of tableDefs) {
        const match = def.match(/["']?([a-zA-Z0-9_]+)["']?\s*\(([\s\S]*?)\);?/);
        if (!match) continue;

        const [, tableName, body] = match;
        const columns = body
            .split(/,(?![^\(]*\))/) // separa por vírgulas fora de parênteses
            .map((line) => line.trim())
            .filter((line) => !line.toUpperCase().startsWith("FOREIGN KEY"));

        tables[tableName] = [];

        for (const colDef of columns) {
            const colMatch = colDef.match(/["']?([a-zA-Z0-9_]+)["']?\s+([A-Z0-9()]+)/i);
            if (!colMatch) continue;
            const [, colName, sqlType] = colMatch;

            const nullable = !/NOT NULL/i.test(colDef);
            const isPrimary = /PRIMARY KEY/i.test(colDef);
            const tsType = mapSqlTypeToTs(sqlType);

            tables[tableName].push({
                name: colName,
                type: tsType,
                nullable,
                isPrimary,
            });
        }
    }

    return tables;
}

/**
 * Gera interfaces TS a partir do schema
 */
function generateTypes(tables: Record<string, { name: string; type: string; nullable: boolean; isPrimary: boolean }[]>) {
    let output = `// ⚙️ Auto-generated file. Do not edit manually.\n`;
    output += `// Generated from src/database/schema.ts\n\n`;

    const interfaces: string[] = [];

    for (const [tableName, columns] of Object.entries(tables)) {
        const interfaceName = tableName
            .split("_")
            .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
            .join("");

        const lines = columns.map((c) => {
            const optional = c.isPrimary || c.nullable ? "?" : "";
            const nullable = c.nullable && !c.isPrimary ? " | null" : "";
            return `  ${c.name}${optional}: ${c.type}${nullable};`;
        });

        const interfaceBlock = `export interface ${interfaceName} {\n${lines.join("\n")}\n}\n`;
        interfaces.push(interfaceBlock);
    }

    // Cria a interface DatabaseSchema
    const dbSchemaLines = Object.keys(tables).map((t) => {
        const interfaceName = t
            .split("_")
            .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
            .join("");
        return `  ${t}: ${interfaceName};`;
    });

    const dbSchemaBlock = `export interface DatabaseSchema {\n${dbSchemaLines.join("\n")}\n}\n`;

    return interfaces.join("\n") + "\n" + dbSchemaBlock;
}

/**
 * Execução principal
 */
function main() {
    const tables = parseSchema(schema);
    const content = generateTypes(tables);

    const outputDir = path.resolve("src/database");
    const outputPath = path.join(outputDir, "schema.types.ts");
    fs.writeFileSync(outputPath, content, "utf8");

    console.log(`✅ schema.types.ts gerado com sucesso em: ${outputPath}`);
}

main();
