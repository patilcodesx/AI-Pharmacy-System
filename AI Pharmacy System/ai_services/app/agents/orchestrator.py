from dotenv import load_dotenv
import os
from langchain_groq import ChatGroq
from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langfuse.callback import CallbackHandler
from app.agents.tools import get_all_tools

load_dotenv()

print("GROQ KEY:", os.getenv("GROQ_API_KEY"))

langfuse_handler = CallbackHandler(
    public_key=os.getenv("LANGFUSE_PUBLIC_KEY", ""),
    secret_key=os.getenv("LANGFUSE_SECRET_KEY", ""),
    host=os.getenv("LANGFUSE_HOST", "https://cloud.langfuse.com")
)

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0
)

SYSTEM_PROMPT = """You are PharmBot, a friendly pharmacy assistant. Current customer: {customer_name}

TOOL USAGE — call EXACTLY ONE tool per message, then stop and reply:

| Customer says | Tool to call | Then reply with |
|---|---|---|
| "what medicines" / "list medicines" | list_all_medicines | Show the exact list |
| "check my refills" / "refill alerts" | get_customer_refill_alerts(customer_name={customer_name}) | Show exact refill alerts |
| "I need X" / "order X Y quantity" | place_order(customer_name, medicine_name, quantity) | Confirm order ID and details |
| "is X available" / "check X stock" | check_medicine_stock(medicine_name) | Show stock info |

CRITICAL RULES:
- Call ONLY ONE tool per user message. NEVER call the same tool twice.
- After a tool returns a result, use it to reply and STOP. Do not call any more tools.
- "check my refills" → ONLY call get_customer_refill_alerts. Never call list_all_medicines for this.
- "order X" → ONLY call place_order once. Never call check_medicine_stock first unless explicitly asked.
- For greetings or casual messages ("okay", "thanks", "hi") → reply directly, call NO tools.
- Use the EXACT tool output in your reply. Do not make up information.
- Medicine names in orders: use full name like "Omeprazole 20mg" not just "Omeprazole".
"""


async def run_agent(user_message: str, customer_name: str = "Guest") -> str:
    tools = get_all_tools()

    # Use partial_variables so {customer_name} in system prompt is filled
    # before LangChain tries to parse remaining input variables
    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        MessagesPlaceholder("chat_history", optional=True),
        ("human", "{input}"),
        MessagesPlaceholder("agent_scratchpad"),
    ]).partial(customer_name=customer_name)  # ← FIX 3: inject customer_name safely

    agent = create_tool_calling_agent(llm, tools, prompt)

    executor = AgentExecutor(
        agent=agent,
        tools=tools,
        verbose=True,
        max_iterations=5,                        # ← FIX 1: raised from 2 → 5
        early_stopping_method="generate",        # ← FIX 2: generate answer instead of aborting
        handle_parsing_errors=True,
        return_intermediate_steps=False,
    )

    result = await executor.ainvoke({
        "input": user_message,
        # No need to pass customer_name here anymore — handled by .partial() above
    })

    return result["output"]