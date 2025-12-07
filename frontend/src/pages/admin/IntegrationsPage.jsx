import { useState } from 'react';

export function IntegrationsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', 'Payment Gateways', 'Marketing', 'Wearables', 'Accounting'];

    const integrations = [
        {
            id: 1,
            name: 'Stripe',
            description: 'Securely process online payments for memberships, classes, and products.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYEPqk043hW6mbI9-LUcSi8kbaIpF9OjYR2zTg7hPX-i4-mU5nYC9NxvclkTDtyekIb72D9WmO9rEr6cM1TGNu3prGFBi7jXhXNN-1GSVjeGQe_3LYvSesN-MGkIbaKdvubFDf8W_h-vFBwdpnJ_Em7tl37IiwQLqKbqgh0sM3egJuvIw6jR24xJxwSN6VxZ7Y6s3oyI6Ey7I6nfUKjE8Csc2FHv-yVhPy0XXA8gVIdUJv-YaKawOvptiM1Mb5sJrnn36D7KTdk3w',
            connected: true,
            category: 'Payment Gateways'
        },
        {
            id: 2,
            name: 'PayPal',
            description: 'Offer a globally recognized and trusted payment option for your members.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDggBv9FL5H9729PUfmmqx1rGycmNmQ1TjvwgPblD5aPxLu9YDeOwnwbuX59v0slWiR8ZdMk6rKFWc1Grf7LfflFsE5NoybqrFgyujr4dQhOe-ng1jihu4DZGbwfMHo1u9H8kvsZj9IIxNPq7YNyJYO2gg2qujhV7n7dcFm-SEzfCAlyWxqXtoQGJvHOMgNpkLtqrx4_eeQZyEsASewgy2FvIk72pN1zGChgoG5STuOwKylLs87iPqNiNyeumOpLbztgdhw7PeSo14',
            connected: false,
            category: 'Payment Gateways'
        },
        {
            id: 3,
            name: 'Mailchimp',
            description: 'Sync your member list to create targeted email marketing campaigns.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtRNmaXuf5GfBEAB4hWdpZUG6MRM2x8q7kUQQK_iSH4IKkM7l9vouAyH8HlZcp8o44ZZquZ_qFlntKu8gMF-VMqv-tfJsFVBtntJPnYrurz0jvnNcP2Zr0B090qbkpO0Xo0SBirP97h0eg5KimjLy7idEUJt3ATX_JrN1j8bBmLPixTa6SRABT3fIXfBFLlxSO7MnIldqDSHbP6M6r12ioIq-pMpeSsmyxA89TB8rUfUtx90d23asJOJQA9l4c5fut3Yd8Qh_o9DI',
            connected: false,
            category: 'Marketing'
        },
        {
            id: 4,
            name: 'Garmin',
            description: 'Allow members to sync their workout data from Garmin devices.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJtgJyKZVv3p0Qt3-YPV7vgqwOZkXfQSVCzzG7XTujzazPCb86GrTr5BsYR2rv5Nr5Oj2OctO1dSNgCispGGovyHfIOSqiQaqHe7Pp_mpfHQLO-bDuR29OFtKUrPHDb2D1QBMNfhhIRhVBiMrCOq_GEQVUIJ3qGobSe3qSFMsXNnjgv_z6-FuWQTiPdeSUs8ubWqDteuNhZKS4zVoWHHNAh_V-HmJCllBzdK6GAVDm63bpqbDKA6NOQXGiQCsBgLdu_Y6EWpEQHCU',
            connected: true,
            category: 'Wearables'
        },
        {
            id: 5,
            name: 'Fitbit',
            description: 'Enable members to automatically track their fitness activity from Fitbit.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5Mf9v4V8AJu8MVN72iEnH4vBFlGDJtQfbLgLaJ9Q2dii_DFxEdWTk1tK32r_TsU4Z2NRVbt_2-BuRU5gITTQ1Yo0IrOKfOELlv2DMm7phiwxETd3npYydkMftOOghGSFzH4GmRfGv3CMt7LPhoFE0NklrVpcsPiMiuuzFJebA2LX0rQdP5U6OKn53OewGvCTJzGVXpL4fVCxDS1wnKszVX4ZyFoTijStP1cjx8gcG4xgBvpeZEL1XvlpWqIkOFyC6Nhs5Lwr3GD4',
            connected: false,
            category: 'Wearables'
        },
        {
            id: 6,
            name: 'QuickBooks',
            description: 'Automate your accounting by syncing payments and member data.',
            logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOXJXNbW-3KUldiirIuji2xLP6q36I9I8gBXgO7ONowMGN683s7Bcysh9s9p2w2MDIN4B0eJYZaRqhKk5v7AslACyE-UDWSuso5T2tVjlrWahuitDsFtKguFkwyGlnPL8Jvihh8eIkDkXXH5QckpiCaY6x0HPhCFUYszRvAQa3HFiR86OqtIrF63DykAB6ZJX_YX7Mq_CFkPmsOl6f4hvltjyOMPtWMzl28gWMg_lVPi2R1FBLks2oskvwoL_GrzmOEQooHJXBY5Q',
            connected: false,
            category: 'Accounting'
        },
    ];

    return (
        <div className="mx-auto max-w-7xl">
            <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Integrations</h1>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Connect and manage your favorite third-party apps to supercharge FitPulse.</p>
                </div>
            </header>

            <div className="mb-8">
                <div className="mb-4">
                    <label className="flex flex-col min-w-40 h-12 w-full max-w-md">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                            <div className="text-[#9fcb90] flex border-none bg-[#2c4922] items-center justify-center pl-4 rounded-l-lg border-r-0">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#2c4922] h-full placeholder:text-[#9fcb90] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                                placeholder="Search integrations..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </label>
                </div>
                <div className="flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg pl-4 pr-4 transition-colors ${selectedCategory === category
                                    ? 'bg-primary text-background-dark'
                                    : 'bg-[#2c4922] text-white hover:bg-primary/30'
                                }`}
                        >
                            <p className="text-sm font-medium leading-normal">{category}</p>
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
                {integrations.map((integration) => (
                    <div key={integration.id} className="flex flex-col gap-4 rounded-xl bg-[#152310] p-6 border border-white/10 hover:border-white/20 transition-all">
                        <div className="flex items-start justify-between">
                            <div
                                className="size-14 bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                                style={{ backgroundImage: `url("${integration.logo}")` }}
                            ></div>
                            <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${integration.connected
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-gray-500/20 text-gray-400'
                                }`}>
                                <div className={`size-2 rounded-full ${integration.connected ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                                {integration.connected ? 'Connected' : 'Disconnected'}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-white text-lg font-medium leading-normal">{integration.name}</h3>
                            <p className="text-[#9fcb90] text-sm font-normal leading-normal">{integration.description}</p>
                        </div>
                        <button className={`mt-auto h-10 w-full rounded-lg text-sm font-semibold transition-all ${integration.connected
                                ? 'bg-white/10 text-white hover:bg-white/20'
                                : 'bg-primary text-background-dark hover:scale-105'
                            }`}>
                            {integration.connected ? 'Manage Settings' : 'Connect'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
