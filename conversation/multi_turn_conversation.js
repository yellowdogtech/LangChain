const  { createAgent } = require('langchain');
require('dotenv').config();

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME
})

async function generateResponse(conversation) {
    try {
        const response = await agent.invoke({
            messages: conversation
        });

        return response;
    } catch (error) { 
        console.error('Error generating response:', error); 
    }
}

conversation = [{ role: 'system', content: "Act as a helpful assistant helping to book a ski trip."}, { role: 'user', content: "Where can I go skiing in Summit County, Colorado?" }]

generateResponse(conversation).then(response => {
    console.log(response);
});