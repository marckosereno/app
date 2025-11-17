// Este código es para un entorno Serverless Node.js (Vercel)

// ¡IMPORTANTE! Reemplaza esto con tu CLAVE SECRETA DE GEMINI
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyCl_xIAYyJohMNq9XFqwDEcYl598qHA9HY"; 
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=" + GEMINI_API_KEY;

module.exports = async (req, res) => {
    // 1. Configurar CORS (necesario para que mssg.me pueda acceder a tu proxy)
    res.setHeader('Access-Control-Allow-Origin', '*'); // Permite cualquier origen
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Manejar preflight request (OPTIONS)
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        res.status(405).send('Method Not Allowed');
        return;
    }

    try {
        const body = req.body;
        
        // 2. Reenviar la solicitud a la API de Gemini
        const geminiResponse = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        const data = await geminiResponse.json();

        // 3. Devolver la respuesta de Gemini al frontend de mssg.me
        res.status(geminiResponse.status).json(data);

    } catch (error) {
        console.error("Proxy Error:", error);
        res.status(500).json({ error: 'Failed to communicate with the Gemini API.' });
    }
};
