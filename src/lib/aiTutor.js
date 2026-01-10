/**
 * AI Tutor Integration Service
 * 
 * This module provides AI-powered tutoring functionality for the photosynthesis simulation
 * using OpenRouter API with GPT-3.5-turbo model.
 */

/**
 * Sends a question to the AI tutor with simulation context
 * 
 * @param {string} question - The student's question
 * @param {Object} simulationContext - Current simulation state
 * @param {number} simulationContext.light - Light intensity (0-100%)
 * @param {number} simulationContext.co2 - CO2 concentration in ppm
 * @param {number} simulationContext.temperature - Temperature in Celsius
 * @param {number} simulationContext.currentRate - Current photosynthesis rate
 * @param {string} simulationContext.limitingFactor - Current limiting factor ('light', 'co2', or 'temperature')
 * @returns {Promise<{response: string, error: string|null}>}
 */
export async function askAITutor(question, simulationContext) {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

    if (!apiKey) {
        return {
            response: '',
            error: 'API key is not configured. Please set VITE_OPENROUTER_API_KEY in your environment.'
        };
    }

    const { light, co2, temperature, currentRate, limitingFactor } = simulationContext;

    const systemPrompt = `You are a friendly and encouraging biology tutor helping middle and high school students understand photosynthesis through an interactive simulation.

Current Simulation Values:
- Light Intensity: ${light}%
- CO₂ Concentration: ${co2} ppm
- Temperature: ${temperature}°C
- Current Photosynthesis Rate: ${currentRate}
- Limiting Factor: ${limitingFactor}

Guidelines:
- Keep your responses under 150 words
- Use simple language appropriate for middle/high school students
- Include helpful analogies to explain complex concepts
- Relate your explanations to the current simulation values when relevant
- Be encouraging and make learning fun!`;

    // Create abort controller for 10-second timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.origin,
                'X-Title': 'Photosynthesis Simulation AI Tutor'
            },
            body: JSON.stringify({
                model: 'openai/gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: question }
                ],
                max_tokens: 250
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return {
                response: '',
                error: errorData.error?.message || `API request failed with status ${response.status}`
            };
        }

        const data = await response.json();

        if (!data.choices || !data.choices[0]?.message?.content) {
            return {
                response: '',
                error: 'Received an unexpected response format from the AI service.'
            };
        }

        return {
            response: data.choices[0].message.content.trim(),
            error: null
        };

    } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            return {
                response: '',
                error: 'Request timed out. Please try again.'
            };
        }

        return {
            response: '',
            error: error.message || 'An unexpected error occurred while contacting the AI tutor.'
        };
    }
}
