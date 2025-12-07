import { useState, useEffect } from 'react';

export function MemberBookClassPage() {
    const [selectedDate, setSelectedDate] = useState('Today');
    const [availableClasses, setAvailableClasses] = useState([]);

    // Fetch classes from backend
    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const res = await fetch('/api/classes');
                if (res.ok) {
                    const data = await res.json();
                    setAvailableClasses(data);
                } else {
                    console.error('Failed to fetch classes');
                }
            } catch (err) {
                console.error('Error fetching classes', err);
            }
        };
        fetchClasses();
    }, []);


    const filteredClasses = selectedDate === 'All' ? availableClasses : availableClasses.filter(c => c.date === selectedDate);

    const getColorForClass = (name) => {
        const colors = { 'HIIT Training': 'border-primary', 'Yoga Flow': 'border-cyan-400', 'CrossFit': 'border-orange-400', 'Spin Class': 'border-purple-400', 'Pilates': 'border-pink-400', 'Boxing': 'border-red-400' };
        return colors[name] || 'border-gray-400';
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Book a Class</h1>
                <p className="text-gray-400 mt-1">Find and book fitness classes that fit your schedule</p>
            </header>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {['Today', 'Tomorrow', 'All'].map((date) => (
                        <button
                            key={date}
                            onClick={() => setSelectedDate(date)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedDate === date ? 'bg-primary text-background-dark' : 'bg-[#2c4922] text-white hover:bg-primary/20'
                                }`}
                        >
                            {date}
                        </button>
                    ))}
                </div>
                <div className="flex-1 flex items-stretch rounded-xl h-10 bg-[#2c4922]">
                    <div className="text-[#9fcb90] flex items-center justify-center pl-4">
                        <span className="material-symbols-outlined">search</span>
                    </div>
                    <input
                        className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-[#9fcb90] px-4 text-sm"
                        placeholder="Search classes..."
                    />
                </div>
            </div>

            {/* Classes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredClasses.map((classItem) => (
                    <div key={classItem.id} className={`bg-[#152310] rounded-xl p-4 sm:p-6 border-l-4 ${getColorForClass(classItem.name)} border border-[#3f6831] hover:border-primary/50 transition-all`}>
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <h3 className="text-white font-bold text-lg">{classItem.name}</h3>
                                <p className="text-gray-400 text-sm">{classItem.date}</p>
                            </div>
                            <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">{classItem.spots} spots</span>
                        </div>
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-gray-300 text-sm">
                                <span className="material-symbols-outlined text-lg">schedule</span>
                                {classItem.time}
                            </div>
                            <div className="flex items-center gap-2 text-gray-300 text-sm">
                                <span className="material-symbols-outlined text-lg">person</span>
                                {classItem.trainer}
                            </div>
                            <div className="flex items-center gap-2 text-gray-300 text-sm">
                                <span className="material-symbols-outlined text-lg">location_on</span>
                                {classItem.location}
                            </div>
                        </div>
                        <button
                            className="w-full py-2.5 bg-primary text-background-dark rounded-lg text-sm font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            onClick={async () => {
                                try {
                                    const res = await fetch('/api/classes/book', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ classId: classItem.id })
                                    });
                                    if (res.ok) {
                                        alert('Class booked successfully');
                                        // Optionally refresh class list
                                        const refreshed = await fetch('/api/classes/upcoming');
                                        if (refreshed.ok) setAvailableClasses(await refreshed.json());
                                    } else {
                                        alert('Failed to book class');
                                    }
                                } catch (e) {
                                    console.error('Booking error', e);
                                    alert('Error booking class');
                                }
                            }}
                        >
                            <span className="material-symbols-outlined text-lg">calendar_add_on</span>
                            Book Now
                        </button>
                    </div>
                ))}
            </div>

            {filteredClasses.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                    <span className="material-symbols-outlined text-5xl mb-2">event_busy</span>
                    <p>No classes available for {selectedDate}</p>
                </div>
            )}
        </div>
    );
}
