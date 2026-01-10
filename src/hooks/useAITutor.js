import { useState, useCallback } from 'react';
import { askAITutor } from '../lib/aiTutor';

/**
 * Custom React hook for managing AI tutor interactions
 * 
 * Features:
 * - Manages loading state during API calls
 * - Stores conversation history (last 5 messages)
 * - Provides sendMessage function for asking questions
 * - Handles error states
 * 
 * @returns {Object} Hook state and methods
 * @returns {boolean} loading - Whether a request is in progress
 * @returns {string|null} error - Current error message, if any
 * @returns {Array} messages - Conversation history (max 5 messages)
 * @returns {Function} sendMessage - Function to send a message
 * @returns {Function} clearMessages - Function to clear conversation history
 * @returns {Function} clearError - Function to clear current error
 */
export function useAITutor() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [messages, setMessages] = useState([]);

    /**
     * Send a message to the AI tutor
     * 
     * @param {string} question - The student's question
     * @param {Object} simulationContext - Current simulation state
     * @param {number} simulationContext.light - Light intensity (0-100%)
     * @param {number} simulationContext.co2 - CO2 concentration in ppm
     * @param {number} simulationContext.temperature - Temperature in Celsius
     * @param {number} simulationContext.currentRate - Current photosynthesis rate
     * @param {string} simulationContext.limitingFactor - Current limiting factor
     * @returns {Promise<{success: boolean, response?: string}>}
     */
    const sendMessage = useCallback(async (question, simulationContext) => {
        if (!question.trim()) {
            setError('Please enter a question.');
            return { success: false };
        }

        setLoading(true);
        setError(null);

        try {
            const result = await askAITutor(question, simulationContext);

            if (result.error) {
                setError(result.error);
                setLoading(false);
                return { success: false };
            }

            // Create message objects
            const userMessage = {
                id: Date.now(),
                role: 'user',
                content: question,
                timestamp: new Date().toISOString()
            };

            const assistantMessage = {
                id: Date.now() + 1,
                role: 'assistant',
                content: result.response,
                timestamp: new Date().toISOString()
            };

            // Update messages, keeping only the last 5
            setMessages(prevMessages => {
                const newMessages = [...prevMessages, userMessage, assistantMessage];
                // Keep only the last 5 messages
                return newMessages.slice(-5);
            });

            setLoading(false);
            return { success: true, response: result.response };

        } catch (err) {
            setError(err.message || 'An unexpected error occurred.');
            setLoading(false);
            return { success: false };
        }
    }, []);

    /**
     * Clear all conversation history
     */
    const clearMessages = useCallback(() => {
        setMessages([]);
    }, []);

    /**
     * Clear current error state
     */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        loading,
        error,
        messages,
        sendMessage,
        clearMessages,
        clearError
    };
}
