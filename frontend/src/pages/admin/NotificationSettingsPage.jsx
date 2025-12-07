import { useState } from 'react';

export function NotificationSettingsPage() {
    const [activeTab, setActiveTab] = useState('Member Notifications');
    const [accountActivity, setAccountActivity] = useState(true);
    const [newMemberSignup, setNewMemberSignup] = useState(true);
    const [classBooking, setClassBooking] = useState(true);
    const [paymentReminder, setPaymentReminder] = useState(false);

    const tabs = ['Member Notifications', 'Trainer Notifications', 'Admin Alerts'];

    const notifications = [
        {
            id: 1,
            icon: 'person_add',
            title: 'New Member Sign-up',
            description: 'Notify when a new member joins FitPulse.',
            enabled: newMemberSignup,
            setter: setNewMemberSignup
        },
        {
            id: 2,
            icon: 'event_available',
            title: 'Class Booking Confirmation',
            description: 'Send a confirmation when a class is booked.',
            enabled: classBooking,
            setter: setClassBooking
        },
        {
            id: 3,
            icon: 'credit_card',
            title: 'Payment Reminder',
            description: 'Notify members about upcoming payments.',
            enabled: paymentReminder,
            setter: setPaymentReminder
        },
    ];

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex min-w-72 flex-col gap-3">
                    <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Notification Settings</p>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Manage notification preferences for members, trainers, and internal systems.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center justify-center rounded-lg border border-primary bg-transparent px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10 transition-colors">
                        Reset to Default
                    </button>
                    <button className="flex items-center justify-center rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-bold text-background-dark hover:bg-primary/90 transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="mt-8">
                {/* Tabs */}
                <div className="pb-3">
                    <div className="flex border-b border-[#3f6831] gap-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors ${activeTab === tab
                                        ? 'border-b-primary'
                                        : 'border-b-transparent'
                                    }`}
                            >
                                <p className={`text-sm font-bold leading-normal tracking-[0.015em] ${activeTab === tab ? 'text-white' : 'text-[#9fcb90] hover:text-white'
                                    }`}>
                                    {tab}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Settings Content */}
                <div className="mt-6 flex flex-col gap-8">
                    {/* Account Activity Toggle */}
                    <div className="flex flex-1 flex-col items-start justify-between gap-4 rounded-xl border border-[#3f6831] bg-[#152310] p-5 md:flex-row md:items-center">
                        <div className="flex flex-col gap-1">
                            <p className="text-white text-base font-bold leading-tight">Account Activity</p>
                            <p className="text-[#9fcb90] text-base font-normal leading-normal">Enable or disable all notifications in this category.</p>
                        </div>
                        <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none p-0.5 transition-all" style={{ backgroundColor: accountActivity ? '#46f20d' : '#2c4922', justifyContent: accountActivity ? 'flex-end' : 'flex-start' }}>
                            <div className="h-full w-[27px] rounded-full bg-white" style={{ boxShadow: 'rgba(0, 0, 0, 0.15) 0px 3px 8px, rgba(0, 0, 0, 0.06) 0px 3px 1px' }}></div>
                            <input
                                checked={accountActivity}
                                onChange={(e) => setAccountActivity(e.target.checked)}
                                className="invisible absolute"
                                type="checkbox"
                            />
                        </label>
                    </div>

                    {/* List of Notifications */}
                    <div className="flex flex-col divide-y divide-[#3f6831] rounded-xl border border-[#3f6831] bg-[#152310]">
                        {notifications.map((notification) => (
                            <div key={notification.id} className="flex items-center gap-4 p-4 min-h-[72px] justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="text-white flex items-center justify-center rounded-lg bg-[#2c4922] shrink-0 size-12">
                                        <span className="material-symbols-outlined">{notification.icon}</span>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <p className="text-white text-base font-medium leading-normal line-clamp-1">{notification.title}</p>
                                        <p className="text-[#9fcb90] text-sm font-normal leading-normal line-clamp-2">{notification.description}</p>
                                    </div>
                                </div>
                                <div className="shrink-0">
                                    <label className="relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none p-0.5 transition-all" style={{ backgroundColor: notification.enabled ? '#46f20d' : '#2c4922', justifyContent: notification.enabled ? 'flex-end' : 'flex-start' }}>
                                        <div className="h-full w-[27px] rounded-full bg-white" style={{ boxShadow: 'rgba(0, 0, 0, 0.15) 0px 3px 8px, rgba(0, 0, 0, 0.06) 0px 3px 1px' }}></div>
                                        <input
                                            checked={notification.enabled}
                                            onChange={(e) => notification.setter(e.target.checked)}
                                            className="invisible absolute"
                                            type="checkbox"
                                        />
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
