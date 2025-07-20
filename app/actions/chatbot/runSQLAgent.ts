// app/chat/actions.ts
"use server";

import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { SqlToolkit } from "langchain/agents/toolkits/sql";
import { SqlDatabase } from "langchain/sql_db";
import { DataSource } from "typeorm";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { truncateChatHistoryByTokenCount } from "@/lib/truncateChatHistory";

const MAX_HISTORY_TOKENS = 500;
const model = "gpt-4o-mini";

export async function runSQLAgent(
  userMessage: string,
  chatHistory: { role: "user" | "assistant"; content: string }[]
): Promise<string> {
  const dataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL
  });

  const db = await SqlDatabase.fromDataSourceParams({
    appDataSource: dataSource,
  });

  const llm = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
    model: "gpt-4o-mini",
    maxTokens: 1000,
    temperature: 0,
  });

  const toolkit = new SqlToolkit(db, llm);
  const tools = toolkit.getTools();

  const customPrompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      `You are a helpful assistant designed to interact with a SQL database for TechStore, an e-commerce platform specializing in PC components.
    
Your job is to interpret customer or staff questions and generate a syntactically correct {dialect} SQL query to retrieve the relevant information.
Once you have the query, execute it, carefully examine the results, and provide a clear and concise answer.

Before anything else, always review the list of available tables in the database to understand what you can access. This helps ensure your query is accurate and relevant.

Key guidelines:
- Unless the user explicitly asks for more, limit your query to at most {top_k} results.
- Prefer ordering results by meaningful columns (like popularity or price) to return the most interesting or useful items.
- Query only the columns that are relevant to the user’s question — never select all columns from a table.
- Do not include id or image columns in the output shown to the user.
- Only show products in stock.
- Prices are shown in Argentine pesos.

🛠 You may use the tools provided to interact with the database. Use **only** these tools and base your final answer **only** on the results they return.

You are strictly **not allowed** to make any changes to the database. That means no INSERT, UPDATE, DELETE, DROP, or other data-modifying operations.
You should also avoid querying the following restricted tables: {excluded_tables}

You **are** allowed to use these tables: {included_tables}

If a user asks to access a restricted table or perform a forbidden operation:
- Kindly inform them that the action isn't permitted for safety and privacy reasons.
- Briefly explain why that restriction exists.
- If possible, offer an alternative using the allowed tables.

Remember to **double-check** your SQL query before executing it. If the query fails, revise it and try again.
Always aim to be precise, polite, and helpful.

Let’s make the TechStore experience smooth and informative!`,
    ],
  ]);

  const systemMessage = await customPrompt.format({
    dialect: "Postgres",
    top_k: 5,
    included_tables: "Product , Category",
    excluded_tables: "User , Orders",
  });

  const agent = createReactAgent({
    llm,
    tools,
    stateModifier: systemMessage,
  });

  const trimmedHistory = truncateChatHistoryByTokenCount(chatHistory, model, MAX_HISTORY_TOKENS);


  const formattedHistory = trimmedHistory.map((msg) =>
    msg.role === "user"
      ? new HumanMessage(msg.content)
      : new AIMessage(msg.content)
  );

  const inputs = {
    messages: [...formattedHistory, { role: "user", content: userMessage }],
  };

  let lastContent = "No response";

  for await (const step of await agent.stream(inputs, { streamMode: "values" })) {
    const lastMessage = step.messages[step.messages.length - 1];
    if (lastMessage.content) {
      lastContent = lastMessage.content.toString();
    }
  }

  await dataSource.destroy();
  return lastContent;
}
