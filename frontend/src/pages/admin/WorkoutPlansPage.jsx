import { useState } from 'react';

export function WorkoutPlansPage() {
    const [planType, setPlanType] = useState('Workout Plans');

    const plans = [
        {
            id: 1,
            category: 'Strength Training',
            title: 'Full Body Blast',
            description: 'A comprehensive workout targeting all major muscle groups for balanced strength.',
            creator: 'Alex Morgan',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCN_CyPJKcAw13uVK5STkuTuncb2UOkF5BmX_bPVLd7xPEiTDcKSJVPfU1nzMCGiwi35ei6-fubJ1KRjiVLiEu1Q-gSZzSeb39U3B4N_7m8RX4KEiyXpJHhMAZtbenTx0NxEFEcsjrWo2bzN2FUl4lqUapZCyN5BJ7G4rMIg2sTrD5LQZGipP1Ez29MSwAtmdUDkD3_Ky_gf9F774mGhmpEBC59rD02jTiYSXRKlzBTe307X1uOIA6SE-mVQTQKCyzYIIPvAlVSkUM'
        },
        {
            id: 2,
            category: 'Cardio',
            title: 'HIIT Cardio Burner',
            description: 'High-intensity interval training to maximize calorie burn and improve cardiovascular health.',
            creator: 'Jess Carter',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwjuu3YXqog4hwMadlUaUxOiLpGFbRUs5DYiiDFlkrqbqiT3aTaySP6ygqaOW8lF3jB-PhyDxzrPQYEYeqgKmGbXpIkEc2GNnZAh3QfXWWFuz-oTlkepSG6hANJSnjk7mptnwKZ1VM75xYufUROFslHN4YP0V7vANhVlWVVK5QEVjqztD5yqVxYMf1LsIJalu8EzCzLIqJy68GxGtln4Ha3xuICk3-Rx0tVWKqVQV8Kttijz1YQwvRL3SNKWLt8IeKP0X7gLnp5fw'
        },
        {
            id: 3,
            category: 'Bodybuilding',
            title: 'Upper Body Focus',
            description: 'Sculpt and strengthen your chest, back, shoulders, and arms with this targeted routine.',
            creator: 'Alex Morgan',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUJGhoW59FxXae01wfsj0AVd5CXeTd7dBtKGffyeyVQMSfNkt6vgGCfXqyQjp2bFLDrixEy3wOscnm--jnL-O9-7qyKmhTml9D3MfGYBmqQY-PUZmvQr0rMkYh8YykXTn5l0Q97Pi9j7GUPKqtxM930pZ0eYU5yflAL6xg_CU5JTkVYXzS2v9-wcpiZAbf_OoyiAGAQT2DL8LgG0jY02zNpX98ECDoFislG9cbvdBLW-UghwXpn7twjoS0abhjepqWCQOUNsldlkw'
        },
        {
            id: 4,
            category: 'Flexibility',
            title: 'Dynamic Stretching',
            description: 'Improve your range of motion and reduce injury risk with this pre-workout stretching routine.',
            creator: 'Emily White',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW_qS1BDVLr4lbhLfVxRzZh9AQs8E_6_WkTNuDHcuMkVFR9jKC9t8U0uwujj-qfJpa9D2ODdCxQno6CYUq9QrBWg6UitjiNqdpgWt7Q1RO-OOHgRPi42zlLhcU92zBkex7Ql7MM1oL6jpHe-zHRng7-LkJrituu5oRw9RQWglr8qbTytMmjDs49PSst3PvOK__hlui9ubey3vk1U1_1sQHeyMRyE1Fajxy1ydtMy60aaEWRlmvcpVJzbXU5UNRRrPDgl5UiHYRU6Q'
        },
        {
            id: 5,
            category: 'Strength Training',
            title: 'Leg Day Domination',
            description: 'Build powerful glutes, quads, and hamstrings. Prepare for a serious lower body challenge.',
            creator: 'Jess Carter',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVM-qntXHilmMWLMNWkxYDX454_AEZH98j315PHToPpUxpx-4OohG4OP9zzOKx5hzk3fzJI0yMeeRduix630WSOSq8jEjQvkdtdUV1Aho8uCG8elqsC85C13FpnsCwjp_fGgicPgHFa0aROXaGaaoPfp8YuPaV3VKqFwntNgXD64xiJtY-wSUwbvcjumf1hOG5K053SJAJxK3Tf-NlGnCZqVleN9wIFtv_kep20FYtqYUp0NzdcTxJs-ybBPvGMIy230KeWGxzZlw'
        },
        {
            id: 6,
            category: 'Core',
            title: 'Abs & Core Sculpt',
            description: 'A focused session to strengthen your core, improve posture, and define your abs.',
            creator: 'Emily White',
            creatorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiapgfrEOBjygqAy3UVq9gEoGvfq8bT7XH1n1UQvo3cXtu6PfehuVwQ2ETrFxrCeZ2LjdCAx6_9TOuFFrPsEphmtdj0xsbTX_6GszOfrvZ6Sab7tvDtggNkOu4nJ5RJTEOU7J9I3o73_ro2eUB1iS1QasX9fT2ZKNr4pDma6248cUZ9rQprW-CfM5lnseu9UjfZ7ryby7eHrWlBP248EmWS28qw5QYA6B5CdlNICERWP47G8Vb_Sor1Pzecnyjrajg1RpB6knXfN0'
        },
    ];

    return (
        <div className="w-full max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-between items-center gap-4 py-6">
                <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Workout & Diet Plans</p>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3">
                <div className="flex w-full md:w-auto">
                    <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-white/5 p-1 max-w-md">
                        <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 sm:px-6 transition-colors ${planType === 'Workout Plans' ? 'bg-white/10 shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white' : 'text-white/60'} text-sm font-medium leading-normal`}>
                            <span className="truncate">Workout Plans</span>
                            <input
                                className="invisible w-0"
                                name="plan_type_toggle"
                                type="radio"
                                value="Workout Plans"
                                checked={planType === 'Workout Plans'}
                                onChange={(e) => setPlanType(e.target.value)}
                            />
                        </label>
                        <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 sm:px-6 transition-colors ${planType === 'Diet Plans' ? 'bg-white/10 shadow-[0_0_4px_rgba(0,0,0,0.1)] text-white' : 'text-white/60'} text-sm font-medium leading-normal`}>
                            <span className="truncate">Diet Plans</span>
                            <input
                                className="invisible w-0"
                                name="plan_type_toggle"
                                type="radio"
                                value="Diet Plans"
                                checked={planType === 'Diet Plans'}
                                onChange={(e) => setPlanType(e.target.value)}
                            />
                        </label>
                    </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 text-white/70">
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined">filter_list</span>
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined">swap_vert</span>
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-primary">
                            <span className="material-symbols-outlined font-bold">grid_view</span>
                        </button>
                    </div>
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-primary text-background-dark gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-4 hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined font-bold text-lg">add</span>
                        <span className="truncate">Create New Plan</span>
                    </button>
                </div>
            </div>

            <div className="flex gap-3 py-3 overflow-x-auto">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/5 px-4 hover:bg-white/10 transition-colors">
                    <p className="text-white/80 text-sm font-medium leading-normal">Muscle Group</p>
                    <span className="material-symbols-outlined text-base text-white/60">arrow_drop_down</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/5 px-4 hover:bg-white/10 transition-colors">
                    <p className="text-white/80 text-sm font-medium leading-normal">Difficulty</p>
                    <span className="material-symbols-outlined text-base text-white/60">arrow_drop_down</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/5 px-4 hover:bg-white/10 transition-colors">
                    <p className="text-white/80 text-sm font-medium leading-normal">Creator</p>
                    <span className="material-symbols-outlined text-base text-white/60">arrow_drop_down</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/5 px-4 hover:bg-white/10 transition-colors">
                    <p className="text-white/80 text-sm font-medium leading-normal">Goal</p>
                    <span className="material-symbols-outlined text-base text-white/60">arrow_drop_down</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
                {plans.map((plan) => (
                    <div key={plan.id} className="flex flex-col gap-4 rounded-xl bg-white/5 p-5 border border-white/10 hover:border-white/20 transition-all cursor-pointer">
                        <div className="flex flex-col gap-2">
                            <p className="text-white/60 text-xs font-medium uppercase tracking-wider">{plan.category}</p>
                            <h3 className="text-white text-xl font-bold">{plan.title}</h3>
                            <p className="text-white/60 text-sm font-normal">{plan.description}</p>
                        </div>
                        <div className="flex-1"></div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div
                                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8"
                                    style={{ backgroundImage: `url("${plan.creatorImage}")` }}
                                ></div>
                                <p className="text-white/80 text-sm font-medium">{plan.creator}</p>
                            </div>
                            <button className="flex items-center justify-center rounded-lg h-8 w-8 text-white/70 hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined text-xl">more_vert</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
