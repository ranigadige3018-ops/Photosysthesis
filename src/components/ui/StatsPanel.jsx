import {
    Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import useSimulationStore from '../../stores/simulationStore';
import { Activity, Zap, Droplets, Clock, TrendingUp, AlertTriangle, Ruler } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function StatsPanel() {
    const { history, biomass, health, waterLevel, currentRate, limitingFactor, elapsedTime } = useSimulationStore();

    // Format time (MM:SS) (Prompt R9)
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const chartData = {
        labels: history.map(h => h.time),
        datasets: [
            {
                label: 'Photosynthesis Rate',
                data: history.map(h => h.rate),
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
        scales: {
            x: { display: false },
            y: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#6b7280', font: { size: 9 }, stepSize: 0.5 },
                min: 0,
                max: 1.2
            }
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-900/50 backdrop-blur-lg border-l border-slate-800 p-6 w-80 z-10 overflow-y-auto">
            <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary-500" />
                Live Monitoring
            </h3>

            {/* 2x2 Grid Stats (Prompt R9) */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <StatCard
                    label="Growth Rate"
                    value={`${(currentRate * 0.5).toFixed(2)}`}
                    unit="u/s"
                    icon={<TrendingUp className="w-3 h-3 text-emerald-400" />}
                    status={currentRate > 0.6 ? 'good' : 'bad'}
                />
                <StatCard
                    label="Total Height"
                    value={`${(biomass * 100).toFixed(1)}`}
                    unit="cm"
                    icon={<Ruler className="w-3 h-3 text-blue-400" />}
                />
                <StatCard
                    label="Time Elapsed"
                    value={formatTime(elapsedTime)}
                    icon={<Clock className="w-3 h-3 text-slate-400" />}
                />
                <StatCard
                    label="Limit Factor"
                    value={limitingFactor}
                    icon={<AlertTriangle className={`w-3 h-3 ${limitingFactor === 'None' ? 'text-slate-500' : 'text-amber-500'}`} />}
                    status={limitingFactor === 'None' ? 'neutral' : 'warning'}
                />
            </div>

            {/* Rate Chart (Prompt R8) */}
            <div className="h-40 mb-6 relative">
                <div className="absolute inset-0 bg-slate-800/20 rounded-2xl p-4 border border-slate-700/30">
                    <div className="flex justify-between items-center mb-2 px-1">
                        <span className="text-[9px] text-slate-500 uppercase font-bold">Rate History (60s)</span>
                        <span className="text-[10px] text-emerald-500 font-mono font-bold">{(currentRate * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-24">
                        <Line data={chartData} options={options} />
                    </div>
                </div>
            </div>

            {/* Survival Meter */}
            <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center px-2">
                    <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-2">
                        <Droplets className="w-3 h-3 text-blue-500" />
                        Irrigation Health
                    </span>
                    <span className={`text-xs font-bold ${health > 30 ? 'text-primary-500' : 'text-red-500 animate-pulse'}`}>
                        {Math.round(health)}%
                    </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                        className={`h-full transition-all duration-500 ${health > 30 ? 'bg-primary-500' : 'bg-red-500'}`}
                        style={{ width: `${health}%` }}
                    />
                </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-800">
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">System Status</span>
                    <div className="flex flex-wrap gap-2">
                        <StatusTag label="L-CORE" active={currentRate > 0.1} />
                        <StatusTag label="H2O-PUMP" active={waterLevel > 5} />
                        <StatusTag label="CO2-REG" active={true} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, unit, icon, status }) {
    const statusColors = {
        good: 'text-emerald-400',
        bad: 'text-red-400',
        warning: 'text-amber-400',
        neutral: 'text-slate-400'
    };

    return (
        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
            <div className="flex items-center gap-2 mb-1">
                {icon}
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tight">{label}</span>
            </div>
            <div className={`text-sm font-black italic tracking-tight ${status ? statusColors[status] : 'text-slate-100'}`}>
                {value}<span className="text-[10px] font-normal text-slate-500 ml-0.5 not-italic uppercase">{unit}</span>
            </div>
        </div>
    );
}

function StatusTag({ label, active }) {
    return (
        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${active ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-slate-800 border-slate-700 text-slate-600'
            }`}>
            {label}
        </span>
    );
}
