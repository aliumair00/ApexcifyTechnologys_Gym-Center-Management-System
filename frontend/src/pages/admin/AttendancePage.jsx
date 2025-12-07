import { useState, useEffect } from 'react';

export function AttendancePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDate, setSelectedDate] = useState('2024-10-26');
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(30);

    // Countdown timer for QR code refresh
    useEffect(() => {
        const timer = setInterval(() => {
            if (seconds > 0) {
                setSeconds(seconds - 1);
            } else if (minutes > 0) {
                setMinutes(minutes - 1);
                setSeconds(59);
            } else {
                // Reset timer when it reaches 0
                setMinutes(0);
                setSeconds(30);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [minutes, seconds]);

    const checkIns = [
        {
            id: 1,
            name: 'Liam Johnson',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR6ZdRAsebjzBOPSltG8iKQwB5Q4i25uJ6l4L1csWjXmpiXV3IOIryQdw1S56073HiY2k4_O9KHwwxxnVk_TK6t9S1jtGmchDyoupy6ClQogyZ3979xyXX_FLVBXb24rNYCBB4G_rIMFalZFhsihuc_UqvRMaL1S1ZbTVBntguHwQoVHJo1g_QKhNBjjBaJMYt883bE9TVyDle2lF8hVPEa-s9b7jSmzLqKy6tDnbbj8RtpaoQakdiBzQU35ul3gv8oScFV9pp51E',
            time: '09:03 AM',
            status: 'Checked In'
        },
        {
            id: 2,
            name: 'Olivia Chen',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfqZmp8EfPgCLJVG_oGflzkuXADPFOpccvIypdCu2GAPv89qlCfd1bhVpi_gjpoD5r6PfRoezJidgtBGucqR9eGw-oEZFQdL4vxu6Mju5TOP4-Ui6acmxRYUYkWFqYkbMOy41c8qFUicJC8_U5x0B5yHZlxac6sTYJFJTjYe7hqneR88iP4kGo98MyqNntJU5AXtpc7IW7zysdpif_whBiNIsPbkVQYT3Eu0qnoydEiD07_oJacuy3o0rpKj_WhWMdt9s8ZrfXNzE',
            time: '09:01 AM',
            status: 'Checked In'
        },
        {
            id: 3,
            name: 'Noah Patel',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHebmvAFIzflroIXJ7j-4NALN3w9MD2mtOg_8UKllUitQevbe25bZAWbWPyYd8kouuSE0SgOdZ8eEPOS4FUe8ycOuLyjy06wI_fXFIkC5VIU-FhexVr3jnLnx_ckk0wDc5kbmm8nLJ5GUqTvFPlP1uFWNrp6sA62y7ozLcYPCWa39Aheon0zVE95tF_48n0bmRTYkJRDXzNP47MER9-VO_rtZ8_HiC-zPsJsaGCf2bPwtt-3OaSkmsSUFbE6dBQ2uIuBALlbaxZho',
            time: '08:58 AM',
            status: 'Checked In'
        },
        {
            id: 4,
            name: 'Emma Rodriguez',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaEJ5A4CrOLFpUyuWqyyZRX4Hz3QXXimRCTtLRHVo2pf8KnrI46b7z2ViSSPwElA7qBhokMHpOJKo2qosY_DrPAq7WeTkHaFOym1pegznUZ66Txby3457jGvwcbLag-r5D4rHCZiKnWl8LYHBpoSeXyADHEgBm-mtD_a7a2UGTfDpPA3b96oKsC1GzaXS-XQex7beRwE51n0WBZHo3ZwwDmfqjwd8qmkn4E8b7ldTOpU-G8AG0nfG-23LYnBqczbYii4i4aZYWfvM',
            time: '08:55 AM',
            status: 'Checked In'
        },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto">
            <main className="flex flex-col gap-8 p-4 md:p-8">
                <div className="flex flex-wrap justify-between items-start gap-4">
                    <div className="flex min-w-72 flex-col gap-2">
                        <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">QR Code Attendance</p>
                        <p className="text-[#9fcb90] text-base font-normal leading-normal">Manage member attendance via QR codes.</p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <button className="flex items-center justify-center gap-2 px-6 h-12 rounded-lg bg-[#252832] border border-[#00BFFF] text-[#00BFFF] hover:bg-[#00BFFF]/10 transition-colors">
                            <span className="material-symbols-outlined">qr_code_scanner</span>
                            <span className="font-bold text-sm">Scan QR Code</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 px-6 h-12 rounded-lg bg-primary text-background-dark hover:bg-primary/90 transition-colors">
                            <span className="material-symbols-outlined">refresh</span>
                            <span className="font-bold text-sm">Generate New QR Code</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* QR Code Section */}
                    <div className="lg:col-span-1 flex flex-col gap-6 p-6 rounded-xl bg-[#252832]/50 border border-white/10">
                        <p className="text-white text-xl font-bold leading-normal text-center">Scan to Check In</p>
                        <div className="flex w-full grow">
                            <div className="w-full gap-1 overflow-hidden bg-white rounded-xl flex p-4">
                                <div
                                    className="w-full bg-center bg-no-repeat bg-cover aspect-square rounded-none flex-1"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJCde-w8buHyHybKrhNsElug8IcWTQ7iJrsyKXoM2MtLKPTEGZ2hxIJt5JOwEMs2DEhXY2qeeOvsqJPs42fYX_9mdYehGP8Nh-ZJkaTJ9KunzKUTMilSaApzM00TUZ8osj8tRwS6lTBrwS3Sl4uk856CDOJdy6jyPiBzuHJFLK8RaauZb5NxMvbLP1kg9GPRu-VwHsVZ80IoYkw_pYDCrAoKHZHnQxtmiN8E-5-QVRbZ9gcM-tAaz7Sgl3mzKLBtSm5IEc3AreSS4")' }}
                                ></div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <p className="text-white/70 text-sm font-normal leading-normal">Code refreshes in</p>
                            <div className="flex gap-4">
                                <div className="flex grow basis-0 flex-col items-stretch gap-2">
                                    <div className="flex h-14 w-16 grow items-center justify-center rounded-lg px-3 bg-[#142210]">
                                        <p className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">{String(minutes).padStart(2, '0')}</p>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <p className="text-white/70 text-xs font-normal leading-normal">Minutes</p>
                                    </div>
                                </div>
                                <div className="flex grow basis-0 flex-col items-stretch gap-2">
                                    <div className="flex h-14 w-16 grow items-center justify-center rounded-lg px-3 bg-[#142210]">
                                        <p className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">{String(seconds).padStart(2, '0')}</p>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <p className="text-white/70 text-xs font-normal leading-normal">Seconds</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Check-ins Section */}
                    <div className="lg:col-span-2 flex flex-col gap-6 p-6 rounded-xl bg-[#252832]/50 border border-white/10">
                        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                            <h3 className="text-white text-xl font-bold">Recent Check-ins</h3>
                            <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
                                <div className="relative w-full sm:w-60">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/50">search</span>
                                    <input
                                        className="w-full pl-10 pr-4 py-2 h-10 rounded-lg bg-[#142210] border-none text-white focus:ring-2 focus:ring-primary placeholder:text-white/50"
                                        placeholder="Search member..."
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <input
                                    className="w-full sm:w-auto px-4 py-2 h-10 rounded-lg bg-[#142210] border-none text-white focus:ring-2 focus:ring-primary"
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="p-4 text-sm font-semibold text-white/70">Member</th>
                                        <th className="p-4 text-sm font-semibold text-white/70">Check-in Time</th>
                                        <th className="p-4 text-sm font-semibold text-white/70">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/10">
                                    {checkIns.map((checkIn) => (
                                        <tr key={checkIn.id}>
                                            <td className="p-4">
                                                <div className="flex items-center gap-4">
                                                    <div
                                                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                                                        style={{ backgroundImage: `url("${checkIn.avatar}")` }}
                                                    ></div>
                                                    <span className="font-medium text-white">{checkIn.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-white/90">{checkIn.time}</td>
                                            <td className="p-4">
                                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary">
                                                    {checkIn.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
