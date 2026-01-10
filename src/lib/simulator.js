/**
 * Photosynthesis Simulation Engine
 * 
 * A simplified model implementing Liebig's Law of the Minimum
 * for educational purposes in the photosynthesis simulation app.
 */

class PhotosynthesisSimulator {
    /**
     * Create a new PhotosynthesisSimulator instance
     */
    constructor() {
        this.baseGrowthRate = 0.1; // cm per second at optimal conditions
        this.totalGrowth = 0;
        this.currentRate = 0;
    }

    /**
     * Calculate plant growth based on environmental factors
     * 
     * @param {number} light - Light intensity (0-100%)
     * @param {number} co2 - CO2 concentration (0-2000 ppm)
     * @param {number} temperature - Temperature (0-50°C)
     * @returns {Object} Results containing rate, limitingFactor, factors, and totalGrowth
     */
    update(light, co2, temperature) {
        // Calculate individual response factors
        const factors = {
            light: this.lightResponse(light),
            co2: this.co2Response(co2),
            temperature: this.temperatureResponse(temperature)
        };

        // Apply Liebig's Law: minimum factor limits growth
        const limitingValue = Math.min(factors.light, factors.co2, factors.temperature);

        // Identify which factor is limiting
        const limitingFactor = Object.keys(factors).find(
            key => factors[key] === limitingValue
        );

        // Calculate current growth rate
        this.currentRate = this.baseGrowthRate * limitingValue;

        // Accumulate total growth (assuming 500ms tick interval)
        this.totalGrowth += this.currentRate * 0.5;

        return {
            rate: this.currentRate,
            limitingFactor,
            factors,
            totalGrowth: this.totalGrowth
        };
    }

    /**
     * Calculate light response factor
     * Linear response up to 80% intensity, then saturates
     * 
     * @param {number} intensity - Light intensity (0-100%)
     * @returns {number} Factor between 0 and 1
     */
    lightResponse(intensity) {
        return Math.min(intensity / 80, 1.0);
    }

    /**
     * Calculate CO2 response factor
     * Saturates around 800 ppm with maximum multiplier of 1.5x
     * 
     * @param {number} ppm - CO2 concentration in ppm
     * @returns {number} Factor between 0 and 1
     */
    co2Response(ppm) {
        return Math.min(ppm / 400, 1.5) / 1.5;
    }

    /**
     * Calculate temperature response factor
     * Gaussian curve centered at 25°C with width 10
     * 
     * @param {number} temp - Temperature in Celsius
     * @returns {number} Factor between 0 and 1
     */
    temperatureResponse(temp) {
        return Math.exp(-Math.pow(temp - 25, 2) / 200);
    }

    /**
     * Reset the simulation to initial state
     */
    reset() {
        this.totalGrowth = 0;
        this.currentRate = 0;
    }
}

export default PhotosynthesisSimulator;
