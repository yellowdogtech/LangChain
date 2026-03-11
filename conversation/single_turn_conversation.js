const  { createAgent } = require('langchain');
require('dotenv').config();

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME
})

async function generateResponse(query) {
    try {
        const response = await agent.invoke({
            messages: [{role: 'user', content: query}]
        });

        return response;
    } catch (error) { 
        console.error('Error generating response:', error); 
    }
}


generateResponse("What is the capital of France?").then(response => {
    console.log('Agent response:', response);
});