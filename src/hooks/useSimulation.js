import { useEffect, useRef } from 'react';
import useSimulationStore from '../stores/simulationStore';

export default function useSimulation() {
    const {
        isRunning,
        lightIntensity,
        co2Level,
        waterLevel,
        temperature,
        biomass,
        health,
        updateSimulation
    } = useSimulationStore();

    const intervalRef = useRef();

    useEffect(() => {
        if (!isRunning) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(() => {
            // Photosynthesis Logic (R5)

            // 1. Calculate Individual Factors (0-1)
            // Light: Optimal 60-90%
            const lightFactor = Math.min(1, Math.max(0, 1 - Math.abs(lightIntensity - 75) / 75));

            // CO2: Optimal 1000-1500ppm
            const co2Factor = Math.min(1, co2Level / 1200);

            // Temperature: Optimal 22-28°C
            const tempFactor = Math.min(1, Math.max(0, 1 - Math.abs(temperature - 25) / 15));

            const factors = { light: lightFactor, co2: co2Factor, temperature: tempFactor };

            // 2. Identify Limiting Factor
            let limitingFactor = 'None';
            let minVal = 1;

            Object.entries(factors).forEach(([name, val]) => {
                if (val < minVal) {
                    minVal = val;
                    limitingFactor = name.charAt(0).toUpperCase() + name.slice(1);
                }
            });

            if (minVal > 0.95) limitingFactor = 'None';

            // 3. Calculate Rate and Growth
            const waterEffect = waterLevel > 20 ? 1 : waterLevel / 20;
            const currentRate = lightFactor * co2Factor * tempFactor * waterEffect;
            const growthRate = 0.002 * currentRate;

            // 4. Calculate Health
            let healthChange = 0;
            if (waterLevel < 10) healthChange -= 0.5;
            if (lightIntensity > 95) healthChange -= 0.2; // Sunburn
            if (temperature > 40) healthChange -= 0.3; // Heat stress
            if (waterLevel > 98) healthChange -= 0.1; // Overwatering

            const newHealth = Math.max(0, Math.min(100, health + healthChange));
            const newBiomass = Math.max(0.1, biomass + (newHealth > 20 ? growthRate : -0.001));

            // 5. Resource Consumption
            const currentWater = useSimulationStore.getState().waterLevel;
            const waterConsumption = 0.05 + (lightIntensity / 400) + (temperature / 500);
            useSimulationStore.getState().setWaterLevel(Math.max(0, currentWater - waterConsumption));

            updateSimulation(newBiomass, newHealth, currentRate, limitingFactor, factors);
        }, 1000);

        return () => clearInterval(intervalRef.current);
    }, [isRunning, lightIntensity, co2Level, waterLevel, temperature, biomass, health, updateSimulation]);
}
