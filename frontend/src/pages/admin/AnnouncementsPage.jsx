import { useState } from 'react';

export function AnnouncementsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const filters = ['All', 'Published', 'Draft', 'Archived'];

    const announcements = [
        { id: 1, title: 'New Year, New Timetable!', author: 'Admin', date: 'Jan 01, 2024', status: 'Published', statusColor: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300' },
        { id: 2, title: 'Upcoming Maintenance on Treadmills', author: 'Admin', date: 'Feb 15, 2024', status: 'Draft', statusColor: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300' },
        { id: 3, title: 'Holiday Opening Hours', author: 'Admin', date: 'Dec 20, 2023', status: 'Archived', statusColor: 'bg-gray-100 dark:bg-gray-700/50 text-gray-800 dark:text-gray-300' },
    ];

    return (
        <div className="mx-auto max-w-7xl">
            <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="flex flex-col gap-1">
                    <p className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Announcements & News</p>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Create, manage, and publish updates for members and trainers.</p>
                </div>
                <button className="flex items-center justify-center gap-2 overflow-hidden rounded-xl h-11 px-6 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                    <span className="material-symbols-outlined">add_circle</span>
                    <span className="truncate">Create New Announcement</span>
                </button>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 flex flex-col gap-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="flex flex-col w-full">
                                <div className="flex w-full flex-1 items-stretch rounded-xl h-12 bg-[#2c4922]">
                                    <div className="text-[#9fcb90] flex items-center justify-center pl-4">
                                        <span className="material-symbols-outlined">search</span>
                                    </div>
                                    <input
                                        className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-[#9fcb90] pl-2 text-base font-normal leading-normal"
                                        placeholder="Search announcements by title..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </label>
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-2">
                            {filters.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setSelectedFilter(filter)}
                                    className={`flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-xl pl-4 pr-4 transition-colors ${selectedFilter === filter
                                            ? 'bg-primary text-background-dark'
                                            : 'bg-[#2c4922] text-white hover:bg-primary/20'
                                        }`}
                                >
                                    <p className="text-sm font-medium leading-normal">{filter}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-[#3f6831] bg-[#152310]">
                        <table className="w-full">
                            <thead className="bg-[#1f3418]">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white w-2/5">Title</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white">Author</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white">Date</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-white"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#3f6831]">
                                {announcements.map((announcement) => (
                                    <tr key={announcement.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{announcement.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#9fcb90]">{announcement.author}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#9fcb90]">{announcement.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${announcement.statusColor}`}>
                                                {announcement.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-[#9fcb90] flex items-center gap-4">
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="xl:col-span-1">
                    <div className="sticky top-10 flex flex-col gap-6 rounded-xl border border-[#3f6831] bg-[#152310] p-6">
                        <h3 className="text-xl font-bold text-white">Create Announcement</h3>
                        <div className="flex flex-col gap-6">
                            <div>
                                <label className="block text-sm font-medium text-[#9fcb90] mb-2" htmlFor="title">Title</label>
                                <input
                                    className="w-full rounded-lg bg-[#2c4922] border-transparent focus:border-primary focus:ring-primary text-white px-4 py-2"
                                    id="title"
                                    placeholder="e.g. New Equipment Coming Soon!"
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#9fcb90] mb-2" htmlFor="author">Author</label>
                                <input
                                    className="w-full rounded-lg bg-[#2c4922] border-transparent text-white px-4 py-2"
                                    id="author"
                                    readOnly
                                    type="text"
                                    value="Admin"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#9fcb90] mb-2" htmlFor="content">Content</label>
                                <textarea
                                    className="w-full rounded-lg bg-[#2c4922] border-transparent focus:border-primary focus:ring-primary text-white px-4 py-2"
                                    id="content"
                                    placeholder="Write your announcement here..."
                                    rows={8}
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                ></textarea>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 mt-2">
                            <button className="flex-1 flex items-center justify-center gap-2 overflow-hidden rounded-xl h-11 px-6 bg-[#2c4922] text-white text-sm font-bold leading-normal hover:bg-[#3f6831] transition-colors">
                                <span className="truncate">Save Draft</span>
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 overflow-hidden rounded-xl h-11 px-6 bg-primary text-background-dark text-sm font-bold leading-normal hover:opacity-90 transition-opacity">
                                <span className="truncate">Publish Now</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
