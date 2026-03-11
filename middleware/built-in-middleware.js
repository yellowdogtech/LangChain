const { createAgent, summarizationMiddleware } = require('langchain');
require('dotenv').config();

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    middleware: [summarizationMiddleware({
        model: process.env.OPENAI_MODEL_NAME,
        trigger: { tokens:1000, messages: 10 },
        keep: { messages: 20 }
    })]
})

async function generateResponse(conversation) {
    try {
        const response = await agent.invoke({
            messages: [
                { role: "user", content: conversation },
            ]
        });

        return response;
    } catch (error) { 
        console.error('Error generating response:', error); 
    }};


generateResponse("Can you explain generative AI in more than 3000 words?").then(response => {
    console.log('Agent response:', response);
});