const  { createAgent, tool } = require('langchain');
require('dotenv').config();
const z = require('zod');

async function fetchWeather(city) {
    try {
        const weather_api_key = process.env.WEATHER_API_KEY;

        const url = `https://api.weatherapi.com/v1/current.json?key=${weather_api_key}&q=${city}&aqi=no`;
        const response = await fetch(url);
        const data = await response.json();

        return data;

    } catch (error) {
        console.error('Error fetching weather:', error);
        return `Sorry, I couldn't fetch the weather for ${city}.`;
    }
}


const get_weather = tool(
  (input) => fetchWeather(input.city),
  {
    name: 'get_weather',
    description: 'Get the current weather for a given city.',
    schema: z.object({
      city: z.string().describe('The city to get the weather for.'),
    }),
  }
)

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    tools: [get_weather]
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


generateResponse("What is the weather in Seattle?").then(response => {
    console.log('Agent response:', response);
});