import { useEffect } from 'react';
import useSimulationStore from '../../stores/simulationStore';
import { Sun, Wind, Droplets, RefreshCw, Leaf, Play, Pause, Thermometer } from 'lucide-react';
import PresetSelector from '../controls/PresetSelector';
export default function ControlPanel() {
    const {
        lightIntensity, setLightIntensity,
        co2Level, setCo2Level,
        waterLevel, setWaterLevel,
        temperature, setTemperature,
        isRunning, setIsRunning,
        resetSimulation
    } = useSimulationStore();

    // Keyboard Shortcuts (Prompt R6)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName === 'INPUT') return;

            if (e.code === 'Space') {
                e.preventDefault();
                setIsRunning(!isRunning);
            }
            if (e.code === 'KeyR') {
                resetSimulation();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isRunning, setIsRunning, resetSimulation]);

    return (
        <div className="w-80 bg-slate-900/50 backdrop-blur-lg border-r border-slate-800 p-6 flex flex-col h-full z-10">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-500/10 rounded-lg">
                        <Leaf className="w-6 h-6 text-primary-500" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-100">Lab Controls</h2>
                </div>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pr-1 custom-scrollbar">
                {/* Simulation Control Buttons (R6) */}
                <div className="flex gap-2 mb-4">
                    <button
                        onClick={() => setIsRunning(!isRunning)}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all active:scale-95 ${isRunning
                            ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                            : 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                            }`}
                    >
                        {isRunning ? <><Pause className="w-4 h-4" /> Pause Simulation</> : <><Play className="w-4 h-4" /> Start Simulation</>}
                    </button>
                    <button
                        onClick={resetSimulation}
                        title="Reset (R)"
                        className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-xl transition-all active:scale-90 border border-slate-700"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>

                {/* Light Intensity (R4) */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <label className="text-slate-300 flex items-center gap-2" title="Light provides energy for photosynthesis">
                            <Sun className="w-4 h-4 text-yellow-500" />
                            Light Intensity
                        </label>
                        <span className="bg-slate-800 px-2 py-1 rounded-md text-slate-100 font-mono text-[10px]">{lightIntensity}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={lightIntensity}
                        onChange={(e) => setLightIntensity(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                </div>

                {/* CO2 Level (R4) */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <label className="text-slate-300 flex items-center gap-2" title="CO₂ is converted into sugar">
                            <Wind className="w-4 h-4 text-sky-400" />
                            CO₂ Injection
                        </label>
                        <span className="bg-slate-800 px-2 py-1 rounded-md text-slate-100 font-mono text-[10px]">{co2Level} ppm</span>
                    </div>
                    <input
                        type="range"
                        min="400"
                        max="2000"
                        step="10"
                        value={co2Level}
                        onChange={(e) => setCo2Level(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                </div>

                {/* Temperature (R4) */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <label className="text-slate-300 flex items-center gap-2" title="Temperature affects enzyme activity">
                            <Thermometer className="w-4 h-4 text-orange-500" />
                            Atmosphere Temp
                        </label>
                        <div className="flex flex-col items-end">
                            <span className="bg-slate-800 px-2 py-1 rounded-md text-slate-100 font-mono text-[10px]">{temperature}°C / {Math.round(temperature * 9 / 5 + 32)}°F</span>
                        </div>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="50"
                        value={temperature}
                        onChange={(e) => setTemperature(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                </div>

                {/* Water Source */}
                <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center text-sm">
                        <label className="text-slate-300 flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            Irrigation Tank
                        </label>
                        <span className="bg-slate-800 px-2 py-1 rounded-md text-slate-100 font-mono text-[10px]">{Math.round(waterLevel)}%</span>
                    </div>
                    <button
                        onClick={() => setWaterLevel(Math.min(100, waterLevel + 25))}
                        className="w-full bg-slate-800 hover:bg-slate-700 text-primary-500 text-[10px] font-bold py-2 rounded-lg transition-colors border border-slate-700 border-dashed"
                    >
                        Refill Reservoir (+25%)
                    </button>
                </div>

                {/* Preset Selector (R7) */}
                <PresetSelector />
            </div>

            <div className="mt-8 text-[10px] text-slate-600 flex flex-col gap-1 font-mono">
                <div className="flex justify-between italic"><span>Shortcut: [Space]</span> <span>Play/Pause</span></div>
                <div className="flex justify-between italic"><span>Shortcut: [R]</span> <span>Reset System</span></div>
            </div>
        </div>
    );
}
