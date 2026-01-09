/**
 * Local Storage Service for Experiment Data
 * 
 * Provides save/load functionality for photosynthesis simulation experiments
 * using browser localStorage.
 */

const STORAGE_KEY = 'photosynthesis_experiment';

/**
 * Check if localStorage is available
 * @returns {boolean}
 */
function isStorageAvailable() {
    try {
        const test = '__storage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        return false;
    }
}

/**
 * Save experiment data to localStorage
 * 
 * @param {Object} experimentData - The experiment data to save
 * @param {string} experimentData.name - Name of the experiment
 * @param {Object} experimentData.settings - Environmental settings
 * @param {number} experimentData.settings.light - Light intensity (0-100%)
 * @param {number} experimentData.settings.co2 - CO2 concentration (ppm)
 * @param {number} experimentData.settings.temperature - Temperature (°C)
 * @param {Object} experimentData.results - Experiment results
 * @param {number} experimentData.results.finalGrowth - Final growth amount
 * @param {number} experimentData.results.duration - Duration in seconds
 * @returns {boolean} True on success, false on failure
 */
export function saveExperiment(experimentData) {
    if (!isStorageAvailable()) {
        console.warn('localStorage is not available');
        return false;
    }

    try {
        const dataToSave = {
            name: experimentData.name,
            timestamp: Date.now(),
            settings: {
                light: experimentData.settings.light,
                co2: experimentData.settings.co2,
                temperature: experimentData.settings.temperature
            },
            results: {
                finalGrowth: experimentData.results.finalGrowth,
                duration: experimentData.results.duration
            }
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
        return true;
    } catch (error) {
        console.error('Failed to save experiment:', error);
        return false;
    }
}

/**
 * Load experiment data from localStorage
 * 
 * @returns {Object|null} The saved experiment data or null if not found/invalid
 */
export function loadExperiment() {
    if (!isStorageAvailable()) {
        console.warn('localStorage is not available');
        return null;
    }

    try {
        const data = localStorage.getItem(STORAGE_KEY);

        if (!data) {
            return null;
        }

        const parsed = JSON.parse(data);

        // Basic validation
        if (!parsed.name || !parsed.settings || !parsed.results) {
            return null;
        }

        return parsed;
    } catch (error) {
        console.error('Failed to load experiment:', error);
        return null;
    }
}

/**
 * Clear the saved experiment from localStorage
 * 
 * @returns {boolean} Always returns true
 */
export function clearExperiment() {
    if (isStorageAvailable()) {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error('Failed to clear experiment:', error);
        }
    }
    return true;
}

/**
 * Export the saved experiment as a downloadable JSON file
 * 
 * @returns {boolean} True if download initiated, false if no data or error
 */
export function exportExperimentAsJSON() {
    const experiment = loadExperiment();

    if (!experiment) {
        console.warn('No experiment data to export');
        return false;
    }

    try {
        const jsonString = JSON.stringify(experiment, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const filename = `experiment-${timestamp}.json`;

        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
        return true;
    } catch (error) {
        console.error('Failed to export experiment:', error);
        return false;
    }
}

/**
 * Check if a saved experiment exists
 * 
 * @returns {boolean} True if saved data exists, false otherwise
 */
export function hasExperiment() {
    if (!isStorageAvailable()) {
        return false;
    }

    try {
        return localStorage.getItem(STORAGE_KEY) !== null;
    } catch (error) {
        return false;
    }
}
