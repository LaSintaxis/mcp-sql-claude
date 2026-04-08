import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema
} from "@modelcontextprotocol/sdk/types.js";

import { getConnection } from "./db.js";


const server = new Server(
  {
    name: "sql-server-mcp",
    version: "1.0.0"
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

//  LISTAR TOOLS
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "ejecutar_sql",
        description: "Ejecuta consultas SQL en la base de datos",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Consulta SQL a ejecutar"
            }
          },
          required: ["query"]
        }
      }
    ]
  };
});

// 🔧 EJECUTAR TOOL
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "ejecutar_sql") {
    const { query } = request.params.arguments;

    try {
      const pool = await getConnection();
      const result = await pool.request().query(query);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result.recordset, null, 2)
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: "Error: " + error.message
          }
        ]
      };
    }
  }

  throw new Error("Tool no encontrada");
});


//  INICIAR
const transport = new StdioServerTransport();
await server.connect(transport);