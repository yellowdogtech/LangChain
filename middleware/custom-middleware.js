const { createMiddleware, AIMessage, createAgent } = require('langchain');
require('dotenv').config();

const messageLimitMiddleware = (maxMessageLimit = 1) => {
    return createMiddleware({
        name: 'messageLimitMiddleware',
        beforeModel: (state) => {
            console.log("Message Received:");
        },
        wrapModelCall: (request, handler) => {
            const state = request.state;
            if(state.messages.length == maxMessageLimit) {
                throw new Error(`Message limit of ${maxMessageLimit} reached. Please start a new conversation.`);
            }
            return handler(request);
        }
     });
    }  
    
const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    middleware: [
        messageLimitMiddleware(3)
    ]
})

    async function generateResponse(conversation) {
    try {
        const response = await agent.invoke({
            messages: [
                { role: "user", content: "Hello!" },
                { role: "user", content: conversation }
            ]
        });

        return response;
    } catch (error) { 
        console.error('Error generating response:', error); 
    }};


generateResponse("Can you explain generative AI in more than 10 words?").then(response => {
    console.log('Agent response:', response);
});