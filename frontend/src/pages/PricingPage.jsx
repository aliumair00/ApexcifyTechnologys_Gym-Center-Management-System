import { useState } from 'react';
import { Link } from 'react-router-dom';

export function PricingPage() {
    const [billingCycle, setBillingCycle] = useState('Monthly');

    const toggleBilling = (cycle) => {
        setBillingCycle(cycle);
    };

    const calculatePrice = (basePrice) => {
        if (billingCycle === 'Annual') {
            // 20% discount, rounded to nearest integer
            return Math.round(basePrice * 0.8);
        }
        return basePrice;
    };

    return (
        <div className="flex flex-col items-center gap-8 py-10 sm:py-16">
            <div className="flex flex-wrap justify-center text-center gap-3 p-4">
                <div className="flex w-full flex-col items-center gap-4">
                    <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">
                        Simple, Powerful Pricing for Every Gym
                    </h1>
                    <p className="text-white/80 text-base font-normal leading-normal max-w-lg">
                        Choose the perfect plan to elevate your fitness business. Switch to annual billing and save.
                    </p>
                </div>
            </div>

            {/* Billing Toggle */}
            <div className="flex flex-col items-center gap-2 px-4 py-3">
                <div className="flex w-64 h-10 items-center justify-center rounded-xl bg-white/10 p-1">
                    <button
                        onClick={() => toggleBilling('Monthly')}
                        className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-colors ${billingCycle === 'Monthly'
                            ? 'bg-background-light text-black shadow-sm'
                            : 'text-white/60 hover:text-white'
                            }`}
                    >
                        <span className="truncate">Monthly</span>
                    </button>
                    <button
                        onClick={() => toggleBilling('Annual')}
                        className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-medium leading-normal transition-colors ${billingCycle === 'Annual'
                            ? 'bg-background-light text-black shadow-sm'
                            : 'text-white/60 hover:text-white'
                            }`}
                    >
                        <span className="truncate">Annual</span>
                    </button>
                </div>
                <p className="text-primary text-sm font-normal leading-normal py-1 px-4 text-center">
                    Save 20% with annual billing
                </p>
            </div>

            {/* Pricing Cards */}
            <div className="w-full max-w-[960px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 py-3">
                {/* Basic Plan */}
                <div className="flex flex-1 flex-col gap-6 rounded-xl border border-solid border-white/10 bg-white/5 p-6 transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-white text-base font-bold leading-tight">Basic</h2>
                        <p className="text-white/60 text-sm">For solo trainers or small studios getting started.</p>
                        <p className="flex items-baseline gap-1 text-white pt-2">
                            <span className="text-4xl font-black leading-tight tracking-[-0.033em]">${calculatePrice(29)}</span>
                            <span className="text-base font-bold leading-tight">/month</span>
                        </p>
                    </div>
                    <Link to="/signup">
                        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-white/10 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors">
                            <span className="truncate">Choose Plan</span>
                        </button>
                    </Link>
                    <div className="flex flex-col gap-3">
                        {['Member Management', 'Class Scheduling', 'Billing & Invoicing', 'Basic Reporting'].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm font-normal leading-normal text-white">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pro Plan */}
                <div className="flex flex-1 flex-col gap-6 rounded-xl border-2 border-solid border-primary bg-white/5 p-6 relative transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                    <p className="absolute -top-3 left-1/2 -translate-x-1/2 text-background-dark text-xs font-medium leading-normal tracking-[0.015em] rounded-full bg-primary px-3 py-1 text-center">
                        Most Popular
                    </p>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-white text-base font-bold leading-tight">Pro</h2>
                        <p className="text-white/60 text-sm">For growing fitness centers and established gyms.</p>
                        <p className="flex items-baseline gap-1 text-white pt-2">
                            <span className="text-4xl font-black leading-tight tracking-[-0.033em]">${calculatePrice(99)}</span>
                            <span className="text-base font-bold leading-tight">/month</span>
                        </p>
                    </div>
                    <Link to="/signup">
                        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                            <span className="truncate">Choose Plan</span>
                        </button>
                    </Link>
                    <div className="flex flex-col gap-3">
                        {['All Basic features', 'Advanced Reporting', 'Marketing Integrations', 'Mobile App Access'].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm font-normal leading-normal text-white">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Enterprise Plan */}
                <div className="flex flex-1 flex-col gap-6 rounded-xl border border-solid border-white/10 bg-white/5 p-6 transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-white text-base font-bold leading-tight">Enterprise</h2>
                        <p className="text-white/60 text-sm">For large chains or businesses with custom needs.</p>
                        <p className="flex items-baseline gap-1 text-white pt-2">
                            <span className="text-4xl font-black leading-tight tracking-[-0.033em]">Custom</span>
                        </p>
                    </div>
                    <Link to="/book-demo">
                        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-white/10 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors">
                            <span className="truncate">Contact Sales</span>
                        </button>
                    </Link>
                    <div className="flex flex-col gap-3">
                        {['All Pro features', 'Dedicated Support', 'Custom Branding', 'Full API Access'].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm font-normal leading-normal text-white">
                                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
