import { create } from 'zustand';

const useSimulationStore = create((set, get) => ({
    // Environmental Factors
    lightIntensity: 50, // 0-100
    co2Level: 400, // ppm
    waterLevel: 80, // 0-100
    temperature: 25, // Celsius

    // Simulation State
    isRunning: true,
    elapsedTime: 0,
    currentRate: 0,
    limitingFactor: 'None',
    factors: { light: 0, co2: 0, water: 0 },

    // Plant Metrics
    biomass: 0.1, // Initial growth state
    health: 100, // 0-100

    // Simulation History
    history: [], // For charts { time, biomass, health, rate }

    // Actions
    setLightIntensity: (val) => set({ lightIntensity: val }),
    setCo2Level: (val) => set({ co2Level: val }),
    setWaterLevel: (val) => set({ waterLevel: val }),
    setTemperature: (val) => set({ temperature: val }),

    setIsRunning: (val) => set({ isRunning: val }),

    updateSimulation: (newBiomass, newHealth, rate, factor, factorStates) => set((state) => {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const newEntry = {
            time: timeStr,
            biomass: newBiomass,
            health: newHealth,
            rate: rate,
            elapsed: state.elapsedTime
        };
        const newHistory = [...state.history, newEntry].slice(-60);

        return {
            biomass: newBiomass,
            health: newHealth,
            history: newHistory,
            currentRate: rate,
            limitingFactor: factor,
            factors: factorStates,
            elapsedTime: state.elapsedTime + 1
        };
    }),

    loadPreset: (preset) => set({
        lightIntensity: preset.light,
        co2Level: preset.co2,
        temperature: preset.temperature,
        waterLevel: preset.water || get().waterLevel
    }),

    resetSimulation: () => set({
        biomass: 0.1,
        health: 100,
        waterLevel: 80,
        history: [],
        elapsedTime: 0,
        currentRate: 0,
        limitingFactor: 'None',
        isRunning: false
    })
}));

export default useSimulationStore;
