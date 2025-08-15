import 'dotenv/config';
import { OpenAI } from 'openai';

const client = new OpenAI();
async function generateFromLLM(messageArray) {


    // These api calls are stateless (Zero Shot)
    const response = await client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages: messageArray

    });

    console.log(response.choices[0].message.content);
    return response.choices[0].message.content;
}

export { generateFromLLM }