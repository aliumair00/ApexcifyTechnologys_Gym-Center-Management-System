import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';

export function MemberCheckInPage() {
    const { user } = useAuth();
    const [checkedIn, setCheckedIn] = useState(false);
    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const [recentCheckIns, setRecentCheckIns] = useState([]);

    // Fetch QR code and recent check‑ins on mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                // QR code endpoint (returns image URL or base64)
                const qrRes = await fetch(`/api/attendance/qr/${user?.id}`);
                if (qrRes.ok) {
                    const qrData = await qrRes.json(); // assume { url: '...' }
                    setQrCodeUrl(qrData.url || '');
                }
                // Recent check‑ins endpoint
                const historyRes = await fetch(`/api/attendance/history/${user?.id}`);
                if (historyRes.ok) {
                    const history = await historyRes.json(); // assume array of { date, time, duration }
                    setRecentCheckIns(history);
                }
            } catch (err) {
                console.error('Error loading check‑in data', err);
            }
        };
        fetchData();
    }, [user?.id]);

    const handleCheckIn = async () => {
        try {
            const res = await fetch('/api/attendance/mark', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memberId: user?.id })
            });
            if (res.ok) {
                setCheckedIn(true);
                // Refresh recent check‑ins after successful check‑in
                const refreshed = await fetch(`/api/attendance/history/${user?.id}`);
                if (refreshed.ok) setRecentCheckIns(await refreshed.json());
            } else {
                console.error('Check‑in failed');
            }
        } catch (e) {
            console.error('Check‑in error', e);
        }
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Check-in</h1>
                <p className="text-gray-400 mt-1">Scan QR code or tap to check in to the gym</p>
            </header>

            {/* QR Code Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-[#152310] rounded-xl p-6 sm:p-8 border border-[#3f6831] text-center">
                    {!checkedIn ? (
                        <>
                            {qrCodeUrl ? (
                                <img src={qrCodeUrl} alt="Member QR Code" className="w-48 h-48 sm:w-64 sm:h-64 mx-auto rounded-2xl p-4 mb-6" />
                            ) : (
                                <div className="w-48 h-48 sm:w-64 sm:h-64 mx-auto bg-gray-200 rounded-2xl p-4 mb-6 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-gray-500 text-4xl">qr_code_2</span>
                                </div>
                            )}
                            <p className="text-white font-medium mb-2">Member: {user?.name || 'Member'}</p>
                            <p className="text-gray-400 text-sm mb-6">Present this QR code at the entrance</p>
                            <button
                                onClick={handleCheckIn}
                                className="w-full max-w-xs mx-auto py-3 bg-primary text-background-dark rounded-xl font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">login</span>
                                Quick Check-in
                            </button>
                        </>
                    ) : (
                        <div className="py-8">
                            <div className="w-24 h-24 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                                <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
                            </div>
                            <h2 className="text-white text-2xl font-bold mb-2">You're Checked In!</h2>
                            <p className="text-gray-400 mb-4">Welcome to FitPulse Gym</p>
                            <p className="text-primary font-medium">Time: {new Date().toLocaleTimeString()}</p>
                            <button
                                onClick={() => setCheckedIn(false)}
                                className="mt-6 px-6 py-2 bg-[#2c4922] text-white rounded-lg text-sm hover:bg-primary/20 transition-colors"
                            >
                                Check Out
                            </button>
                        </div>
                    )}
                </div>

                {/* Recent Check-ins */}
                <div className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831]">
                    <h3 className="text-white font-bold text-lg mb-4">Recent Check-ins</h3>
                    <div className="space-y-3">
                        {recentCheckIns.map((checkIn, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-[#2c4922]/30 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/20 rounded-lg">
                                        <span className="material-symbols-outlined text-primary">login</span>
                                    </div>
                                    <div>
                                        <p className="text-white font-medium text-sm">{checkIn.date}</p>
                                        <p className="text-gray-400 text-xs">{checkIn.time}</p>
                                    </div>
                                </div>
                                <span className="text-gray-300 text-sm">{checkIn.duration}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-4 bg-[#2c4922]/20 rounded-lg text-center">
                        <p className="text-gray-400 text-sm">This Week</p>
                        <p className="text-white text-2xl font-bold">5 visits</p>
                        <p className="text-primary text-sm">8h 30m total</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
