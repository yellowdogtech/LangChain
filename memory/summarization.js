const {createAgent, summarizationMiddleware} = require('langchain');
const { MemorySaver } = require('@langchain/langgraph');
require('dotenv').config();

const checkpointer = new MemorySaver();

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    tools: [],
    checkpointer,
    middleware: [
        summarizationMiddleware({
            model: process.env.OPENAI_MODEL_NAME,
            trigger: { tokens:1000 },
            keep: { messages: 10 }
        })
    ]
})

const config = { configurable: { thread_id : "1" }}

async function generateResponse(query, config) {
    try {
        const response = await agent.invoke({
            messages: query
        }, config);

        return response;
    } catch (error) { 
        console.error('Error generating response:', error); 
    }};

async function createConversation() {
    await generateResponse("Hello I am Derrick", config)
    await generateResponse("Write a poem about the Las Vegas Raiders 2026 free agency class", config)
    await generateResponse("now write it with over the top positivity", config)
    const res = await generateResponse("What's my name?", config)
    return res;
}

createConversation().then(response => {
    console.log('Agent response:', response);
});

// generateResponse("Hello I am Derrick", config).then(response => {})
// generateResponse("Write a poem about the Las Vegas Raiders 2026 free agency class", config).then(response => {})
// generateResponse("now write it with over the top positivity", config).then(response => {})
// generateResponse("What's my name?", config).then(response => {
//     console.log('Agent response:', response);
// });