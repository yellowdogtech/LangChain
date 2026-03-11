const z = require('zod');
const  { createAgent, tool } = require('langchain');
const { ca } = require('zod/v4/locales');
require('dotenv').config(); 

const fetchWeather = async (city) => {
    try {
        const weather_api_key = process.env.WEATHER_API_KEY;
        const url = `https://api.weatherapi.com/v1/current.json?key=${weather_api_key}&q=${city}&aqi=no`;
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) { 
        console.error('Error fetching weather data:', error);
    }
};

const getWeather = tool(
    async (city) => {
        return await fetchWeather(city.city);
    },
    {
        name: 'get_weather',
        description: 'Get the current weather for a given city.',
        schema: z.object({
            city: z.string().describe('The city to get the weather for.'),
        }),
    }
);

const agent = createAgent({
    model: process.env.OPENAI_MODEL_NAME,
    tools: [getWeather]
});

async function generateStreamedResponse() {
    try {
        for await (const chunk of await agent.stream({
            messages: [{ role: 'user', content: "What is the weather in Seattle?" }]
        }, {
            streamMode: "updates"
        })) {
            const [step, content] = Object.entries(chunk)[0];
            console.log("step:", step);
            console.log("content:", JSON.stringify(content, null, 2));
        }

    } catch (error) {
        console.error('Error generating response:', error);
    }

}

generateStreamedResponse().then(() => { });

     