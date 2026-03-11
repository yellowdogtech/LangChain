const {createAgent} = require('langchain');
const { MemorySaver } = require('@langchain/langgraph');
require('dotenv').config();

const checkpointer = new MemorySaver();

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    tools: [],
    checkpointer
});


async function chatWithMemory() {
    try {
        const response = await agent.invoke({
            messages: [{ role: 'user', content: "Hello!, I am DB" }]
        }, {
            configurable: { thread_id: "1" }
        })
        return response;
    }  catch (error) {
        console.error('Error during conversation:', error);
    }
}

chatWithMemory().then(response => {
    console.log('Agent response:', response);
});