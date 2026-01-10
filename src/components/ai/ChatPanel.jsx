import { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, HelpCircle } from 'lucide-react';
import useSimulationStore from '../../stores/simulationStore';

/**
 * AI Chat Interface (Prompt R10)
 */
export default function ChatPanel({ isOpen, onClose }) {
    const { limitingFactor, currentRate, biomass } = useSimulationStore();
    const [messages, setMessages] = useState([
        { id: 1, type: 'assistant', text: "Hello! I'm your AI Bio-Tutor. How can I help you optimize your plant's growth today?", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (text = input) => {
        if (!text.trim()) return;

        const newUserMsg = { id: Date.now(), type: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setMessages(prev => [...prev, newUserMsg]);
        setInput('');

        // Mock AI Response based on state
        setTimeout(() => {
            let aiText = "That's an interesting question. Based on the current simulation, ";
            if (text.toLowerCase().includes('why') || text.toLowerCase().includes('growing')) {
                aiText += limitingFactor === 'None'
                    ? "your plant is growing optimally! Great job balancing the resources."
                    : `growth is currently limited by ${limitingFactor}. Try adjusting that slider to see the effect.`;
            } else if (text.toLowerCase().includes('experiment')) {
                aiText = "Try setting the CO2 to 1200ppm and Light to 80% to achieve the 'Optimal' growth state. Watch how the biomass accumulation accelerates!";
            } else {
                aiText = "I'm here to help you understand photosynthesis. You can ask about limiting factors, growth rates, or for experiment suggestions.";
            }

            const newAiMsg = { id: Date.now() + 1, type: 'assistant', text: aiText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
            setMessages(prev => [...prev, newAiMsg]);
        }, 800);
    };

    const QUICK_QUESTIONS = [
        "Why isn't my plant growing?",
        "What is limiting right now?",
        "Suggest an experiment"
    ];

    return (
        <div className={`fixed top-0 right-0 h-full bg-slate-900 border-l border-slate-800 shadow-2xl z-50 transition-transform duration-300 w-[400px] flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center border border-primary-400/30">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-100 italic">Bio-Tutor AI</h2>
                        <span className="text-[10px] text-primary-500 font-mono flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                            Active Context Analysis
                        </span>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm relative ${msg.type === 'user'
                                ? 'bg-primary-600 text-white rounded-tr-none'
                                : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                            }`}>
                            {msg.text}
                            <div className={`text-[9px] mt-1 opacity-50 font-mono ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                                {msg.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer / Input */}
            <div className="p-6 border-t border-slate-800 bg-slate-900/80">
                {/* Quick Questions */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {QUICK_QUESTIONS.map((q, i) => (
                        <button
                            key={i}
                            onClick={() => handleSend(q)}
                            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-full text-[11px] text-slate-400 transition-all active:scale-95 flex items-center gap-1.5"
                        >
                            <HelpCircle className="w-3 h-3" />
                            {q}
                        </button>
                    ))}
                </div>

                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="flex gap-2"
                >
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask the Bio-Tutor..."
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-primary-600 transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="p-3 bg-primary-600 hover:bg-primary-500 rounded-xl text-white transition-all active:scale-90 disabled:opacity-50 disabled:grayscale"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
}
