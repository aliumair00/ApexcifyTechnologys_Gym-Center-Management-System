import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';

export function MemberBillingPage() {
    const { user } = useAuth();

    const [currentPlan, setCurrentPlan] = useState(null);
    const [paymentHistory, setPaymentHistory] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Active Subscription
                const subRes = await fetch('/api/subscription/active');
                if (subRes.ok) {
                    const subData = await subRes.json();
                    // Note: subData might be null if no active subscription
                    if (subData) {
                        setCurrentPlan({
                            name: subData.plan ? subData.plan.charAt(0).toUpperCase() + subData.plan.slice(1) + ' Plan' : 'No Active Plan',
                            price: subData.price ? `$${subData.price}` : '-',
                            nextBilling: subData.endDate ? new Date(subData.endDate).toLocaleDateString() : '-',
                            paymentMethod: '**** **** **** 4242',
                            status: subData.status ? subData.status.charAt(0).toUpperCase() + subData.status.slice(1) : 'Inactive'
                        });
                    } else {
                        setCurrentPlan(null);
                    }
                }

                // Fetch Payment History
                const payRes = await fetch('/api/payment/history');
                if (payRes.ok) {
                    const payData = await payRes.json();
                    // specific for paginated response: { payments: [], pagination: {} }
                    const payments = payData.payments || [];
                    setPaymentHistory(payments.map(p => ({
                        id: p._id,
                        date: new Date(p.createdAt).toLocaleDateString(),
                        description: p.description,
                        amount: `$${p.amount}`,
                        status: p.status.charAt(0).toUpperCase() + p.status.slice(1)
                    })));
                }
            } catch (err) {
                console.error('Error fetching billing data', err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Billing & Payments</h1>
                <p className="text-gray-400 mt-1">Manage your subscription and payment methods</p>
            </header>

            {/* Current Plan & Payment Method */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Current Plan */}
                <div className="bg-gradient-to-br from-primary/20 to-[#152310] rounded-xl p-4 sm:p-6 border border-primary/30">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-gray-400 text-sm">Current Plan</p>
                            <h2 className="text-white text-xl sm:text-2xl font-bold">{currentPlan?.name || 'No Plan'}</h2>
                        </div>
                        <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full">{currentPlan?.status || 'Inactive'}</span>
                    </div>
                    <div className="space-y-3 mb-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-400">Price</span>
                            <span className="text-white font-bold text-lg">{currentPlan?.price || '-'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-400">Next billing</span>
                            <span className="text-white">{currentPlan?.nextBilling || '-'}</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex-1 py-2.5 bg-primary text-background-dark rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                            Upgrade Plan
                        </button>
                        <button className="flex-1 py-2.5 bg-[#2c4922] text-white rounded-lg font-bold text-sm hover:bg-primary/20 transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831]">
                    <h3 className="text-white font-bold text-lg mb-4">Payment Method</h3>
                    <div className="flex items-center gap-4 p-4 bg-[#2c4922]/30 rounded-xl mb-4">
                        <div className="p-3 bg-blue-500/20 rounded-lg">
                            <span className="material-symbols-outlined text-blue-400 text-2xl">credit_card</span>
                        </div>
                        <div className="flex-1">
                            <p className="text-white font-medium">Visa ending in 4242</p>
                            <p className="text-gray-400 text-sm">Expires 12/26</p>
                        </div>
                        <button className="p-2 hover:bg-[#3f6831] rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-white">edit</span>
                        </button>
                    </div>
                    <button className="w-full py-2.5 border border-dashed border-[#3f6831] rounded-xl text-gray-400 text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined">add</span>
                        Add Payment Method
                    </button>
                </div>
            </div>

            {/* Payment History */}
            <div className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831]">
                <h3 className="text-white font-bold text-lg mb-4">Payment History</h3>

                {/* Mobile Card View */}
                <div className="block sm:hidden space-y-3">
                    {paymentHistory.map((payment) => (
                        <div key={payment.id} className="p-4 bg-[#2c4922]/30 rounded-xl">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-white font-medium text-sm">{payment.description}</p>
                                <span className="text-primary font-bold">{payment.amount}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-xs">{payment.date}</span>
                                <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">{payment.status}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full">
                        <thead className="border-b border-[#3f6831]">
                            <tr>
                                <th className="px-4 py-3 text-left text-gray-400 text-sm font-medium">Date</th>
                                <th className="px-4 py-3 text-left text-gray-400 text-sm font-medium">Description</th>
                                <th className="px-4 py-3 text-left text-gray-400 text-sm font-medium">Amount</th>
                                <th className="px-4 py-3 text-left text-gray-400 text-sm font-medium">Status</th>
                                <th className="px-4 py-3 text-left text-gray-400 text-sm font-medium"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paymentHistory.map((payment, index) => (
                                <tr key={payment.id} className={index < paymentHistory.length - 1 ? 'border-b border-[#3f6831]/50' : ''}>
                                    <td className="px-4 py-4 text-gray-300 text-sm">{payment.date}</td>
                                    <td className="px-4 py-4 text-white text-sm">{payment.description}</td>
                                    <td className="px-4 py-4 text-white font-medium text-sm">{payment.amount}</td>
                                    <td className="px-4 py-4">
                                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">{payment.status}</span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <button className="p-1 hover:bg-[#2c4922] rounded transition-colors">
                                            <span className="material-symbols-outlined text-gray-400 text-lg">download</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
