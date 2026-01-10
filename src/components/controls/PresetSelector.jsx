import useSimulationStore from '../../stores/simulationStore';

const PRESETS = [
    { id: 'optimal', name: 'Optimal', light: 80, co2: 1200, temperature: 25 },
    { id: 'lowLight', name: 'Low Light', light: 20, co2: 400, temperature: 25 },
    { id: 'heatStress', name: 'Heat Stress', light: 80, co2: 400, temperature: 42 },
    { id: 'co2Enriched', name: 'CO₂ Enriched', light: 85, co2: 1800, temperature: 25 }
];

export default function PresetSelector() {
    const { loadPreset, lightIntensity, co2Level, temperature } = useSimulationStore();

    const currentPreset = PRESETS.find(p =>
        p.light === lightIntensity &&
        p.co2 === co2Level &&
        p.temperature === temperature
    );

    return (
        <div className="space-y-3 mt-8">
            <h3 className="text-[11px] text-slate-500 font-bold uppercase tracking-widest pl-1">Experiment Presets</h3>
            <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((preset) => (
                    <button
                        key={preset.id}
                        onClick={() => loadPreset(preset)}
                        className={`py-2 px-3 text-[11px] font-bold rounded-lg transition-all border ${currentPreset?.id === preset.id
                                ? 'bg-primary-600/20 border-primary-500 text-primary-400'
                                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                            }`}
                    >
                        {preset.name}
                    </button>
                ))}
            </div>
            {(!currentPreset) && (
                <div className="flex justify-center">
                    <span className="text-[10px] text-slate-600 font-mono italic">-- Custom Configuration --</span>
                </div>
            )}
        </div>
    );
}
