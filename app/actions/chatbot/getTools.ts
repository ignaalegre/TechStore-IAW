"use server"

import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { db } from "@/lib/db";

export async function getTools() {
    // Inicializamos Prisma

    // Tool: Listar todas las tablas
    const listTablesTool = tool(
        async () => {
            // Usa el tipo del cliente para listar modelos
            const models = Object.keys(db).filter((key) =>
                typeof db[key as keyof typeof db] === "object"
            );
            return models.join(", ");
        },
        {
            name: "list-tables-prisma",
            description: "Devuelve una lista separada por comas de todos los modelos Prisma disponibles.",
            schema: z.object({}), // No requiere input
        }
    );

    // Tool: Info de tablas y muestra de filas
    const infoSchema = z.object({
        tables: z.string().describe("Lista separada por comas de modelos Prisma."),
    });

    const getTableInfoTool = tool(
        async ({ tables }) => {
            const tableList = tables.split(",").map(t => t.trim());
            const result: Record<string, any> = {};

            for (const table of tableList) {
                try {
                    // Muestra algunas filas como ejemplo
                    const data = await (db as any)[table].findMany({ take: 3 });
                    result[table] = {
                        sample: data,
                        fields: Object.keys(data[0] ?? {})
                    };
                } catch (err) {
                    result[table] = { error: `No se pudo obtener datos de '${table}'` };
                }
            }

            return JSON.stringify(result, null, 2);
        },
        {
            name: "info-prisma",
            description: `Dado una lista de modelos, devuelve los campos y algunos registros de ejemplo.`,
            schema: infoSchema,
        }
    );


    // Tool: Verificar si la query SQL es válida
    const checkQuerySchema = z.object({
        model: z.string(),
        operation: z.enum(["findMany", "findUnique", "count", "create", "update", "delete"]).optional()
    });

    const checkQueryTool = tool(
        async ({ model, operation }) => {
            if (!(model in db)) {
                return `Modelo '${model}' no encontrado en Prisma.`;
            }

            const availableOps = Object.keys((db as any)[model]);
            if (operation && !availableOps.includes(operation)) {
                return `La operación '${operation}' no está disponible para el modelo '${model}'.`;
            }

            return `El modelo '${model}' es válido${operation ? ` y soporta '${operation}'` : ""}.`;
        },
        {
            name: "check-query-prisma",
            description: "Verifica si un modelo existe y si una operación Prisma es válida.",
            schema: checkQuerySchema,
        }
    );


    // Tool: Ejecutar una query
    const querySchema = z.object({
        model: z.string(),
        operation: z.enum(["findMany", "count"]),
        args: z.any().optional()
    });

    const runQueryTool = tool(
        async ({ model, operation, args }) => {
            try {
                const result = await (db as any)[model][operation](args ?? {});
                return JSON.stringify(result, null, 2);
            } catch (err: any) {
                return `Error al ejecutar la consulta: ${err.message}`;
            }
        },
        {
            name: "query-prisma",
            description: "Ejecuta una consulta Prisma dinámica sobre un modelo. Ej: findMany o count.",
            schema: querySchema,
        }
    );

    return [
        listTablesTool,
        getTableInfoTool,
        checkQueryTool,
        runQueryTool
    ];
}