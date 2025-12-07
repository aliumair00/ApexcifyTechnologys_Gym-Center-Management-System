export function HelpSupportPage() {
    const categories = [
        { id: 1, icon: 'rocket_launch', title: 'Getting Started', description: 'Onboarding and initial setup' },
        { id: 2, icon: 'group', title: 'Member Management', description: 'Adding and tracking members' },
        { id: 3, icon: 'credit_card', title: 'Billing & Payments', description: 'Subscriptions and invoices' },
        { id: 4, icon: 'calendar_month', title: 'Class Scheduling', description: 'Bookings and timetables' },
        { id: 5, icon: 'build', title: 'Troubleshooting', description: 'Common issues and bug reports' },
        { id: 6, icon: 'manage_accounts', title: 'Account Settings', description: 'Profile, security and notifications' },
    ];

    return (
        <div className="w-full max-w-[960px] mx-auto">
            <main className="flex-1 mt-8">
                <div className="flex flex-wrap justify-between gap-3 p-4">
                    <div className="flex w-full flex-col gap-3 text-center items-center">
                        <p className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-[-0.033em]">How can we help?</p>
                        <p className="text-white/70 text-base font-normal leading-normal max-w-lg">Find answers to your questions, connect with our support team, and explore our resources.</p>
                    </div>
                </div>

                <div className="px-4 py-3 mt-4">
                    <label className="flex flex-col min-w-40 h-14 w-full">
                        <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                            <div className="text-white/70 flex border-none bg-white/5 items-center justify-center pl-4 rounded-l-xl border-r-0">
                                <span className="material-symbols-outlined text-2xl">search</span>
                            </div>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white/5 h-full placeholder:text-white/60 px-4 text-base font-normal leading-normal"
                                placeholder="Search our knowledge base..."
                            />
                        </div>
                    </label>
                </div>

                <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8">Browse by category</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-white/5 hover:border-primary/50 hover:bg-primary/10 transition-all p-4 flex-col cursor-pointer"
                        >
                            <span className="material-symbols-outlined text-primary">{category.icon}</span>
                            <div className="flex flex-col gap-1">
                                <h2 className="text-white text-base font-bold leading-tight">{category.title}</h2>
                                <p className="text-white/60 text-sm font-normal leading-normal">{category.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="my-10 p-4">
                    <div className="border-t border-white/10"></div>
                </div>

                <div className="flex flex-col items-center justify-center gap-6 text-center p-4">
                    <h3 className="text-2xl font-bold text-white">Can't find an answer?</h3>
                    <p className="text-white/70 max-w-md">Our support team is here to help you. Get in touch with us for personalized assistance.</p>
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                        <button className="flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-6 rounded-xl bg-primary text-background-dark font-bold hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined">confirmation_number</span>
                            <span>Submit a Ticket</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-6 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-colors">
                            <span className="material-symbols-outlined">chat_bubble</span>
                            <span>Start Live Chat</span>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
