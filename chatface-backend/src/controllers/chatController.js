import { generateFromLLM } from "../services/persona.js"
import { personaDAta } from "../config/personaData.js"


export const getResponse = async (req, res) => {
    const { contactName } = req.params;
    const prompt = req.body;
    console.log(contactName);

    if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
    }
    if (personaDAta.filter((persona) => persona.name === contactName).length == 0) {
        return res.status(404).json({ error: "not have persona" });
    }
    const persona = personaDAta.filter((persona) => persona.name === contactName)[0]

    // console.log(persona.descreption)
    const system = [{
        role: 'system',
        content: persona.descreption,
    }]
    const messageArray = system.concat(prompt)
    try {
        const reply = await generateFromLLM(messageArray);
        res.status(200).json({ reply });
        // res.status(200).json({ reply: "reply" });
    } catch (error) {
        res.status(500).json({ error: "Failed to generate response" });
    }
}
// export { getResponse }