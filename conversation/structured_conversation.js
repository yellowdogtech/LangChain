const z = require('zod');
const  { createAgent } = require('langchain');
require('dotenv').config();

const ContactInfo = z.object({
    name: z.string().describe('The name of the contact.'),
    email: z.string().describe('The email address of the contact.'),
    phone: z.string().describe('The phone number of the contact.'),
});

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    responseFormat: ContactInfo
});

async function generateStructuredResponse(query) {
    const response = await agent.invoke({
        messages: [
            { 
                role: 'user', 
                content: query 
            }]
    });

    return response;
}

generateStructuredResponse("What is the contact information for John, john@example.com, 12345?").then(response => {
    console.log('Structured response:', response);
});