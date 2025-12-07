import { useState, useEffect } from 'react';
import api from '../../services/api';

export function RevenueStatsPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedPeriod, setSelectedPeriod] = useState('Last 90 Days');
    const [memberCount, setMemberCount] = useState(0);

    const periods = ['Last 90 Days', 'Last 12 Months']; // Simplified for now

    useEffect(() => {
        fetchData();
    }, [selectedPeriod]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const periodDays = selectedPeriod === 'Last 90 Days' ? 90 : 365;

            // Parallel fetch
            const [statsRes, usersRes] = await Promise.all([
                api.getRevenueStats(periodDays),
                api.getUsers() // Admin can fetch all users to get count
            ]);

            setStats(statsRes.data || statsRes); // Handle nested data if any

            // Calculate member count (excluding admins preferably, but total is fine for rough calc)
            const users = usersRes.data?.users || usersRes.users || [];
            const members = users.filter(u => u.role === 'member').length;
            setMemberCount(members);

        } catch (error) {
            console.error('Failed to fetch revenue stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
            </div>
        );
    }

    if (!stats) return null;

    // Calculations
    const totalRevenue = stats.totalRevenue || 0;
    const avgRevenue = memberCount > 0 ? (totalRevenue / memberCount).toFixed(2) : 0;

    // Revenue Sources (Monthly vs Annual)
    const monthlySource = stats.revenueSources?.find(s => s._id === 'Monthly')?.total || 0;
    const annualSource = stats.revenueSources?.find(s => s._id === 'Annual')?.total || 0;
    const totalSource = monthlySource + annualSource;

    // Percentages for Pie Chart (approximate)
    const monthlyPct = totalSource > 0 ? (monthlySource / totalSource) * 100 : 0;
    const annualPct = totalSource > 0 ? (annualSource / totalSource) * 100 : 0;

    // Revenue by Plan
    const plans = stats.revenueByPlan || [];
    const maxPlanRevenue = Math.max(...plans.map(p => p.total), 1); // Avoid div by zero

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* PageHeading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Revenue Stats</h1>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-80 transition-opacity">
                    <span className="truncate">Export Report</span>
                </button>
            </div>

            {/* Chips */}
            <div className="flex gap-3 overflow-x-auto pb-2">
                {periods.map((period) => (
                    <button
                        key={period}
                        onClick={() => setSelectedPeriod(period)}
                        className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 transition-colors ${selectedPeriod === period
                            ? 'bg-primary text-background-dark'
                            : 'bg-primary/20 text-white hover:bg-primary/30'
                            }`}
                    >
                        <p className="text-sm font-medium leading-normal">{period}</p>
                    </button>
                ))}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex flex-1 flex-col gap-2 rounded-lg p-6 border border-primary/30 bg-primary/10">
                    <p className="text-white/80 text-base font-medium leading-normal">Total Revenue</p>
                    <p className="text-white tracking-light text-4xl font-bold leading-tight">
                        ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    {/* <p className="text-primary text-base font-medium leading-normal">+12.5%</p> */}
                </div>
                <div className="flex flex-1 flex-col gap-2 rounded-lg p-6 border border-primary/30 bg-primary/10">
                    <p className="text-white/80 text-base font-medium leading-normal">Avg. Revenue Per Member</p>
                    <p className="text-white tracking-light text-4xl font-bold leading-tight">${avgRevenue}</p>
                    <p className="text-white/50 text-xs mt-1">{memberCount} Active Members</p>
                </div>
                <div className="flex flex-1 flex-col gap-2 rounded-lg p-6 border border-primary/30 bg-primary/10">
                    <p className="text-white/80 text-base font-medium leading-normal">Monthly vs Annual</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight">
                        ${monthlySource.toLocaleString()} <span className="text-white/50 text-lg">/</span> ${annualSource.toLocaleString()}
                    </p>
                    <div className="w-full bg-white/10 h-2 rounded-full mt-2 overflow-hidden flex">
                        <div className="bg-primary h-full" style={{ width: `${monthlyPct}%` }} title="Monthly" />
                        <div className="bg-cyan-400 h-full" style={{ width: `${annualPct}%` }} title="Annual" />
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Monthly Revenue Trends (Bar Chart) */}
                <div className="flex flex-col gap-4 rounded-lg border border-primary/30 p-6 bg-primary/10 lg:col-span-2 min-h-[400px]">
                    <p className="text-white text-lg font-medium leading-normal">Monthly Revenue Trends</p>
                    <div className="flex items-end justify-between flex-1 gap-2 pt-4 pb-2">
                        {stats.monthlyTrends?.length > 0 ? (
                            stats.monthlyTrends.map((month) => {
                                const maxTrend = Math.max(...stats.monthlyTrends.map(m => m.total), 1);
                                const heightPct = (month.total / maxTrend) * 100;
                                return (
                                    <div key={month.monthName} className="flex flex-col items-center gap-2 flex-1 group">
                                        <div className="w-full max-w-[40px] bg-primary/20 rounded-t-sm relative group-hover:bg-primary/40 transition-colors flex flex-col justify-end overflow-hidden" style={{ height: '200px' }}>
                                            <div
                                                className="bg-primary w-full transition-all duration-500 ease-out"
                                                style={{ height: `${heightPct}%` }}
                                            />
                                        </div>
                                        <p className="text-white/60 text-xs font-medium">{month.monthName}</p>
                                        <div className="absolute -mt-8 bg-black/80 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            ${month.total.toLocaleString()}
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="flex flex-1 items-center justify-center text-white/40">No revenue data yet</div>
                        )}
                    </div>
                </div>

                {/* Revenue Breakdown Pie (Donut) */}
                <div className="flex flex-col gap-4 rounded-lg border border-primary/30 p-6 bg-primary/10">
                    <p className="text-white text-lg font-medium leading-normal">Revenue Sources</p>
                    <div className="flex flex-1 flex-col items-center justify-center py-4 gap-6">
                        {/* CSS Conic Gradient Donut Chart */}
                        <div
                            className="relative size-48 rounded-full"
                            style={{
                                background: `conic-gradient(
                                    #46f20d 0% ${monthlyPct}%, 
                                    #22d3ee ${monthlyPct}% 100%
                                )`
                            }}
                        >
                            <div className="absolute inset-4 bg-[#152310] rounded-full flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold text-white">${totalRevenue.toLocaleString(undefined, { notation: 'compact' })}</span>
                                <span className="text-sm text-white/60">Total</span>
                            </div>
                        </div>

                        <div className="flex flex-col w-full gap-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="size-3 rounded-full bg-primary"></div>
                                    <p className="text-sm font-medium text-white">Monthly</p>
                                </div>
                                <p className="text-sm font-bold text-white">${monthlySource.toLocaleString()}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="size-3 rounded-full bg-cyan-400"></div>
                                    <p className="text-sm font-medium text-white">Annual</p>
                                </div>
                                <p className="text-sm font-bold text-white">${annualSource.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Revenue by Subscription Plan */}
                <div className="flex flex-col gap-4 rounded-lg border border-primary/30 p-6 bg-primary/10 lg:col-span-3">
                    <p className="text-white text-lg font-medium leading-normal">Revenue by Membership Plan</p>

                    <div className="grid grid-flow-col auto-cols-fr gap-4 sm:gap-8 items-end h-[200px] pt-8">
                        {plans.length > 0 ? plans.map((plan) => (
                            <div key={plan._id} className="flex flex-col items-center gap-2 h-full justify-end group">
                                <div className="w-full max-w-[60px] bg-primary/20 rounded-t relative group-hover:bg-primary/30 transition-colors flex flex-col justify-end" style={{ height: '100%' }}>
                                    <div
                                        className="bg-primary w-full rounded-t transition-all duration-500"
                                        style={{ height: `${(plan.total / maxPlanRevenue) * 100}%` }}
                                    />
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/90 px-2 py-1 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                        ${plan.total.toLocaleString()}
                                    </div>
                                </div>
                                <p className="text-white/60 text-xs sm:text-sm font-bold capitalize text-center">{plan._id}</p>
                            </div>
                        )) : (
                            <div className="col-span-full flex items-center justify-center text-white/40 h-full">
                                No plan data available
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
