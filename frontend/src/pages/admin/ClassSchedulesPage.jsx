import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function ClassSchedulesPage() {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('Week');
    const [classes, setClasses] = useState([]); // Raw filtered classes
    const [weekDays, setWeekDays] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());

    // Helper: Get start of the week (Monday)
    const getStartOfWeek = (date) => {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
        return new Date(d.setDate(diff));
    };

    // Helper: Generate week days array
    const generateWeekDays = (baseDate) => {
        const start = getStartOfWeek(baseDate);
        const days = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(start);
            d.setDate(start.getDate() + i);
            days.push({
                date: d,
                dayName: d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(), // MON
                dayNumber: d.getDate(), // 21
                fullDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) // Oct 21
            });
        }
        return days;
    };

    useEffect(() => {
        setWeekDays(generateWeekDays(currentDate));
        fetchClasses();
    }, [currentDate]);

    const fetchClasses = async () => {
        try {
            setLoading(true);
            // Fetch all classes (limit=100 for now to cover week)
            // In a real app, we'd pass a date range to the API
            const response = await api.getClasses({ limit: 100 });
            setClasses(response.data?.classes || response.classes || []);
        } catch (error) {
            console.error('Failed to fetch classes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePrevWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() - 7);
        setCurrentDate(newDate);
    };

    const handleNextWeek = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + 7);
        setCurrentDate(newDate);
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    // organize classes by day for the view
    const classesByDay = weekDays.map(day => {
        // Map native Day name (MON) to Full Day name (Monday) for matching with DB
        const fullDayName = day.date.toLocaleDateString('en-US', { weekday: 'long' });

        const dayClasses = classes.filter(c =>
            c.schedule?.dayOfWeek === fullDayName && c.isActive
        );

        return {
            ...day,
            items: dayClasses.map(c => ({
                id: c._id || c.id,
                name: c.name,
                time: `${c.schedule.startTime} - ${c.schedule.endTime}`,
                trainer: c.instructor?.name || 'Unknown',
                enrolled: `${c.enrolledMembers?.length || 0} / ${c.capacity}`,
                color: getCategoryColor(c.category),
                dayLabel: `${day.dayName} ${day.dayNumber}`
            }))
        };
    });

    // Helper for category colors
    function getCategoryColor(category) {
        switch (category) {
            case 'yoga': return 'border-cyan-400';
            case 'hiit': return 'border-primary';
            case 'spinning': return 'border-amber-400';
            case 'strength': return 'border-rose-400';
            default: return 'border-white/50';
        }
    }

    // Flatten for mobile view
    const allClassesFlat = classesByDay.flatMap(day =>
        day.items.map(item => ({ ...item, dayLabel: day.dayLabel }))
    );

    return (
        <div className="flex flex-col gap-4 sm:gap-6 h-full w-full">
            {/* PageHeading - Responsive */}
            <header className="flex flex-col sm:flex-row sm:flex-wrap justify-between items-start sm:items-center gap-3 sm:gap-4">
                <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Class Schedules</h1>
                <button
                    onClick={() => navigate('/admin/classes/new')}
                    className="flex items-center justify-center overflow-hidden rounded-full h-9 sm:h-12 px-4 sm:px-6 bg-primary text-[#152310] text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] gap-2 hover:opacity-90 transition-opacity"
                >
                    <span className="material-symbols-outlined text-lg sm:text-xl">add</span>
                    <span className="truncate">Add Class</span>
                </button>
            </header>

            {/* ToolBar - Responsive */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-between sm:items-center p-2 sm:p-3 rounded-lg bg-[#152310]">
                <div className="flex items-center gap-1 sm:gap-2">
                    <button
                        onClick={handlePrevWeek}
                        className="p-1.5 sm:p-2 text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/10"
                    >
                        <span className="material-symbols-outlined text-xl">chevron_left</span>
                    </button>
                    <button
                        onClick={handleNextWeek}
                        className="p-1.5 sm:p-2 text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/10"
                    >
                        <span className="material-symbols-outlined text-xl">chevron_right</span>
                    </button>
                    <p className="text-white font-semibold text-xs sm:text-sm mx-1 sm:mx-2 whitespace-nowrap">
                        {weekDays.length > 0 ? `${weekDays[0].fullDate} - ${weekDays[6].fullDate}` : 'Loading...'}
                    </p>
                    <button
                        onClick={handleToday}
                        className="flex items-center gap-1 sm:gap-2 h-8 sm:h-10 px-2 sm:px-4 text-white text-xs sm:text-sm font-medium border border-white/20 rounded-full hover:bg-white/10 transition-colors"
                    >
                        Today
                    </button>
                </div>

                {/* SegmentedButtons */}
                <div className="flex h-9 sm:h-10 items-center justify-center rounded-full bg-[#2c4922] p-1 w-full sm:w-auto sm:max-w-xs">
                    {['Month', 'Week', 'Day'].map((mode) => (
                        <label
                            key={mode}
                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-3 sm:px-4 text-xs sm:text-sm font-medium leading-normal transition-colors ${viewMode === mode ? 'bg-[#152310] text-white' : 'text-[#9fcb90]'
                                }`}
                        >
                            <span className="truncate">{mode}</span>
                            <input
                                className="invisible w-0"
                                name="view-toggle"
                                type="radio"
                                value={mode}
                                checked={viewMode === mode}
                                onChange={(e) => setViewMode(e.target.value)}
                            />
                        </label>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                </div>
            ) : (
                <>
                    {/* Mobile List View */}
                    <div className="block md:hidden flex-1">
                        <div className="flex flex-col gap-3">
                            {allClassesFlat.length > 0 ? (
                                allClassesFlat.map((classItem, idx) => (
                                    <div
                                        key={idx}
                                        className={`bg-[#152310] p-4 rounded-xl border-l-4 ${classItem.color} border border-[#3f6831]`}
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <p className="font-bold text-base text-white">{classItem.name}</p>
                                                <p className="text-xs text-white/60 mt-0.5">{classItem.dayLabel}</p>
                                            </div>
                                            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">{classItem.enrolled}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-white/70">
                                            <span>{classItem.time}</span>
                                            <span>{classItem.trainer}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-white/60">
                                    <span className="material-symbols-outlined text-4xl mb-2">event_busy</span>
                                    <p>No classes scheduled for this week</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Desktop Calendar Grid */}
                    <div className="hidden md:block flex-1 overflow-x-auto">
                        <div className="grid grid-cols-7 gap-px bg-white/10 rounded-lg overflow-hidden min-w-[700px]">
                            {/* Calendar Header */}
                            {classesByDay.map((day, index) => (
                                <div key={index} className="text-center py-2 sm:py-3 text-xs sm:text-sm font-bold text-white bg-[#152310] border-b border-white/10">
                                    {day.dayName} {day.dayNumber}
                                </div>
                            ))}

                            {/* Calendar Body Cells */}
                            {classesByDay.map((day, index) => (
                                <div key={index} className="bg-[#152310] p-1.5 sm:p-2 flex flex-col gap-1.5 sm:gap-2 min-h-32 sm:min-h-48">
                                    {day.items.map((classItem, idx) => (
                                        <div
                                            key={idx}
                                            className={`bg-[#2c4922] p-2 sm:p-3 rounded-md border-l-4 ${classItem.color} hover:bg-[#3a5e2d] transition-colors cursor-pointer group relative`}
                                            title={`${classItem.name} with ${classItem.trainer}`}
                                        >
                                            <p className="font-bold text-xs sm:text-sm text-white truncate">{classItem.name}</p>
                                            <p className="text-[10px] sm:text-xs text-white/70 mt-0.5 sm:mt-1">{classItem.time}</p>
                                            <p className="text-[10px] sm:text-xs text-white/70 truncate">{classItem.trainer}</p>
                                            <p className="text-[10px] sm:text-xs text-primary/80 mt-1 sm:mt-2">{classItem.enrolled}</p>

                                            {/* Tooltip/Actions could go here */}
                                        </div>
                                    ))}
                                    {day.items.length === 0 && (
                                        <div className="flex-1 flex items-center justify-center text-white/10 text-xs">
                                            -
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
