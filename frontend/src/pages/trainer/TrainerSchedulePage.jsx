import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';


export function TrainerSchedulePage() {
    const { user } = useAuth();
    const [viewMode, setViewMode] = useState('Week');

    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                if (!user?.id) return;

                const classesRes = await api.getClasses({ instructor: user.id });
                const classes = classesRes.classes || [];

                // Format for display
                // Generate next 7 days for view
                const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
                const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                const today = new Date();

                const weekSchedule = Array.from({ length: 7 }, (_, i) => {
                    const date = new Date(today);
                    date.setDate(today.getDate() + i);
                    const dayName = fullDays[date.getDay()];

                    // Filter classes for this day
                    const dayClasses = classes.filter(c => c.schedule.dayOfWeek === dayName).map(c => ({
                        name: c.name,
                        time: `${c.schedule.startTime} - ${c.schedule.endTime}`,
                        location: c.location || 'Main Gym',
                        enrolled: c.enrolledMembers ? c.enrolledMembers.length : 0,
                        color: 'border-primary' // static color for now
                    }));

                    return {
                        day: daysOfWeek[date.getDay()],
                        date: date.getDate(),
                        classes: dayClasses
                    };
                });

                setSchedule(weekSchedule);

            } catch (error) {
                console.error('Failed to fetch schedule', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSchedule();
    }, [user]);

    const allClasses = schedule.flatMap(day => day.classes.map(c => ({ ...c, dayLabel: `${day.day} ${day.date}` })));

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">My Schedule</h1>
                    <p className="text-gray-400 mt-1">View and manage your class schedule</p>
                </div>
                <div className="flex gap-2">
                    {['Day', 'Week', 'Month'].map((mode) => (
                        <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${viewMode === mode ? 'bg-primary text-background-dark' : 'bg-[#2c4922] text-white hover:bg-primary/20'
                                }`}
                        >
                            {mode}
                        </button>
                    ))}
                </div>
            </header>

            {/* Mobile List View */}
            <div className="block md:hidden">
                <div className="flex flex-col gap-3">
                    {allClasses.length > 0 ? allClasses.map((classItem, idx) => (
                        <div key={idx} className={`bg-[#152310] p-4 rounded-xl border-l-4 ${classItem.color} border border-[#3f6831]`}>
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <p className="font-bold text-base text-white">{classItem.name}</p>
                                    <p className="text-xs text-white/60">{classItem.dayLabel}</p>
                                </div>
                                <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">{classItem.enrolled} enrolled</span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-white/70">
                                <span>{classItem.time}</span>
                                <span>{classItem.location}</span>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-8 text-gray-400">No classes scheduled</div>
                    )}
                </div>
            </div>

            {/* Desktop Calendar Grid */}
            <div className="hidden md:block">
                <div className="grid grid-cols-7 gap-px bg-[#3f6831]/50 rounded-xl overflow-hidden">
                    {schedule.map((day, index) => (
                        <div key={index} className="bg-[#152310]">
                            <div className="text-center py-3 text-sm font-bold text-white border-b border-[#3f6831]">
                                <span className="text-gray-400">{day.day}</span>
                                <span className="block text-lg">{day.date}</span>
                            </div>
                            <div className="p-2 min-h-[200px] flex flex-col gap-2">
                                {day.classes.map((classItem, idx) => (
                                    <div key={idx} className={`bg-[#2c4922] p-3 rounded-lg border-l-4 ${classItem.color} hover:bg-[#3a5e2d] transition-colors cursor-pointer`}>
                                        <p className="font-bold text-sm text-white truncate">{classItem.name}</p>
                                        <p className="text-xs text-white/70 mt-1">{classItem.time}</p>
                                        <p className="text-xs text-white/60">{classItem.location}</p>
                                        <p className="text-xs text-primary mt-1">{classItem.enrolled} enrolled</p>
                                    </div>
                                ))}
                                {day.classes.length === 0 && (
                                    <p className="text-center text-gray-500 text-xs py-4">No classes</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
