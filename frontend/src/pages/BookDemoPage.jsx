import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function BookDemoPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        locations: '',
        demoDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setLoading(false);
        setSuccess(true);

        // Reset form after delay
        setTimeout(() => {
            setSuccess(false);
            setFormData({
                fullName: '',
                companyName: '',
                email: '',
                phone: '',
                locations: '',
                demoDate: ''
            });
            // Optional: redirect to home
            // navigate('/');
        }, 3000);
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col items-center bg-[#152310] overflow-x-hidden">
            {/* Background elements if needed */}
            <main className="flex w-full flex-1 flex-col items-center justify-center py-16 px-4">
                <div className="w-full max-w-2xl">
                    <div className="flex flex-col items-center text-center mb-10">
                        <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Book Your Free Demo</h1>
                        <p className="text-[#9fcb90] text-lg font-normal leading-normal mt-3 max-w-lg">Find out how FitPulse can revolutionize your gym management.</p>
                    </div>

                    {success ? (
                        <div className="bg-background-dark p-8 rounded-lg border border-green-500/50 shadow-2xl shadow-green-500/10 text-center animate-in fade-in zoom-in duration-300">
                            <div className="size-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="material-symbols-outlined text-green-400 text-3xl">check_circle</span>
                            </div>
                            <h2 className="text-white text-2xl font-bold mb-2">Request Received!</h2>
                            <p className="text-gray-400">Thank you for your interest. Our team will contact you shortly to confirm your demo.</p>
                        </div>
                    ) : (
                        <div className="bg-background-dark p-8 rounded-lg border border-[#2c4922] shadow-2xl shadow-primary/10">
                            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Full Name</p>
                                        <input
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            required
                                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] p-[15px] text-base font-normal leading-normal transition-all"
                                            placeholder="Enter your full name"
                                            type="text"
                                        />
                                    </label>
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Company Name</p>
                                        <input
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            required
                                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] p-[15px] text-base font-normal leading-normal transition-all"
                                            placeholder="Enter your company name"
                                            type="text"
                                        />
                                    </label>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Work Email</p>
                                        <input
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] p-[15px] text-base font-normal leading-normal transition-all"
                                            placeholder="you@company.com"
                                            type="email"
                                        />
                                    </label>
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Phone Number</p>
                                        <input
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] p-[15px] text-base font-normal leading-normal transition-all"
                                            placeholder="+1 (555) 000-0000"
                                            type="tel"
                                        />
                                    </label>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Number of Gym Locations</p>
                                        <select
                                            name="locations"
                                            value={formData.locations}
                                            onChange={handleChange}
                                            required
                                            className="appearance-none flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] px-[15px] text-base font-normal leading-normal transition-all"
                                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCNoqDpGHV_cDa_r7oZcjxppSu9zCewrUTrBamM1ylx57OZjGhvfREHQ1twYwlUlNMIYQEK6p27dgLrYUgXavoQwDmlph6ImAtakPvV4mPxX0bUHfDlDwM53QgLDXSHN4p65B3zBedfgX8fOeu28p1ytJmkEw0tHJUB8Eot50U94bq1jSq_F4g2x8uFu75vJEP2-xMWitibKM7uDzAHcmi5rM7re92xU3zLORhybpY32UYvjIrkc9Fcoy7dC2lNgudtj57cvm-h8uw')", backgroundPosition: "right 0.5rem center", backgroundRepeat: "no-repeat", backgroundSize: "1.5em 1.5em" }}
                                        >
                                            <option value="">Select number of locations</option>
                                            <option value="1">1</option>
                                            <option value="2-5">2-5</option>
                                            <option value="6-10">6-10</option>
                                            <option value="10+">10+</option>
                                        </select>
                                    </label>
                                    <label className="flex flex-col">
                                        <p className="text-white text-base font-medium leading-normal pb-2">Preferred Demo Date</p>
                                        <div className="relative">
                                            <input
                                                name="demoDate"
                                                value={formData.demoDate}
                                                onChange={handleChange}
                                                required
                                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-14 placeholder:text-[#9fcb90] pl-12 pr-[15px] text-base font-normal leading-normal transition-all"
                                                onBlur={(e) => (e.target.type = 'text')}
                                                onFocus={(e) => (e.target.type = 'date')}
                                                placeholder="Select a date"
                                                type="text"
                                            />
                                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9fcb90] pointer-events-none">calendar_today</span>
                                        </div>
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-6 mt-4 bg-primary text-background-dark text-lg font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                            Submitting...
                                        </span>
                                    ) : (
                                        <span className="truncate">Schedule Demo</span>
                                    )}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
