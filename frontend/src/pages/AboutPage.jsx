import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import dp from '../assets/images/dp.jpg';

export function AboutPage() {
    const timeline = [
        {
            icon: 'lightbulb',
            title: 'The Spark',
            year: '2020',
            description: 'Born from a passion for fitness and a frustration with outdated management tools, the idea for FitPulse was conceived to bring gym operations into the modern age.',
            isFirst: true
        },
        {
            icon: 'code',
            title: 'First Prototype',
            year: '2021',
            description: 'After countless hours of development and collaboration with fitness professionals, the first FitPulse prototype was launched with a select group of pilot gyms.'
        },
        {
            icon: 'rocket_launch',
            title: 'Official Launch',
            year: '2022',
            description: 'FitPulse officially launched to the public, offering a comprehensive suite of tools to streamline operations and enhance member engagement.'
        },
        {
            icon: 'trophy',
            title: '1000+ Gyms Empowered',
            year: 'Today',
            description: "We're proud to support over a thousand gyms worldwide, continuously innovating to meet the evolving needs of the fitness industry.",
            isLast: true
        }
    ];

    const team = [
        {
            name: 'Ali Umair',
            role: 'Founder & CEO',
            image: dp
        },
        {
            name: 'Maria Garcia',
            role: 'Chief Technology Officer',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC20DC5h0gAtm6iujq2Yo3odoDZ97D7Y8ctKW2E0jLorG_MceO4oBT8UUczik_tMTke2ypQdFZrpZay8bCCS3C_Qv7DFr_9hZ-O98JdE8lyc1QgBJ-L23_cKxqTmLhJCNQlP8z-xrMhuE-GnxFwJHm2zeFUxlQlJQxPES21ly3wITaXjuhVlYK7fKwBrC5OUfjP80Dbzgi14kW0TlgFpdZ44wxbzR6Rs5Uj9Ck37gcEpsX6hcPU-SoYErf0lUIzu7sJIQBhXyetX98'
        },
        {
            name: 'David Chen',
            role: 'Head of Product',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAgCq4kUYcbNL0XXs-uWb_NWwrHy1TS50As2lYyPkzhnydc5k52BkU9F_hcuQlOXaA3q9FhB1LfGRvAl2-8eAycBW0DZzgMqj-QSQuWIt5GHdqjaB_rytgvN46nILsl0p3ASQfNGHI0uH6IIVGOoSMhI01AAtyl2RihJORBwCzn5xAFTTt7TjGwCgIQSqD1Uc8-1gSpbXm-3VH9JJOeLlV9I5f-FauQ_Px1_Kz5iw8hMKAbSI7XVbL7X7jxIdF3sBizPpDDCtZX4A'
        }
    ];

    return (
        <div className="flex flex-col gap-16 md:gap-24 py-16 md:py-24">
            {/* Hero Section */}
            <div className="@container">
                <div className="@[480px]:p-4">
                    <div
                        className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(18, 18, 18, 0.6) 0%, rgba(18, 18, 18, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAMjw_cKxTgxv1IeJehKnQwUzp1WmtxxMX_4_rgpUX-c_xttLTO8hUe4dwprh8xVF_br26XDAvmtKMKXs5wRAaB9GB46mztaD5gTGQhOeZITgiOJLz1uxxZxqllY3JzMahxTQPqlFzIvP-JiNSYAE2t0UO1VgxiAPQRs-i5bieFsrVxeEi7gDoL8-ikGrjeH9Q8vsjT_Xec6ZQQv4xH9F_iqS-ckp08f4-RlhrKsQARH9AB7PPHk0BxRdDyxZ31JKSZ4fKY2GYUh3U")'
                        }}
                    >
                        <div className="flex flex-col gap-4 text-center max-w-2xl">
                            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
                                About FitPulse
                            </h1>
                            <p className="text-white/80 text-base font-normal leading-normal @[480px]:text-lg">
                                Revolutionizing fitness management with passion and technology. We're building the future of gym operations, one empowered owner at a time.
                            </p>
                        </div>
                        <Link to="/features">
                            <Button className="rounded-full">Explore Features</Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Our Story Section */}
            <section className="flex flex-col gap-6 px-4">
                <h2 className="text-white text-[28px] md:text-[32px] font-bold leading-tight tracking-[-0.015em]">Our Story</h2>
                <div className="grid grid-cols-[40px_1fr] gap-x-4">
                    {timeline.map((item, index) => (
                        <div key={index} className="contents">
                            <div className="flex flex-col items-center gap-2 pt-3">
                                {!item.isFirst && <div className="w-[2px] bg-white/10 h-4"></div>}
                                <div className="text-cyan-400 p-1.5 bg-cyan-400/10 rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                                </div>
                                {!item.isLast && <div className="w-[2px] bg-white/10 flex-1"></div>}
                            </div>
                            <div className="flex flex-1 flex-col pb-8">
                                <p className="text-white text-lg font-medium leading-normal">{item.title}</p>
                                <p className="text-white/70 text-base font-normal leading-normal">{item.year}</p>
                                <p className="text-white/90 text-base font-normal leading-normal mt-2">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Mission & Vision */}
            <section className="flex flex-col gap-6 px-4">
                <h2 className="text-white text-[28px] md:text-[32px] font-bold leading-tight tracking-[-0.015em]">Our Mission & Vision</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/5 p-8 rounded-lg border border-white/10 flex flex-col gap-4 transition-all duration-300 hover:scale-105 hover:border-primary/50">
                        <h3 className="text-primary text-2xl font-bold">Our Mission</h3>
                        <p className="text-white/90">To empower gym owners and fitness professionals with intuitive, powerful, and innovative technology that simplifies management, fosters community, and drives business growth.</p>
                    </div>
                    <div className="bg-white/5 p-8 rounded-lg border border-white/10 flex flex-col gap-4 transition-all duration-300 hover:scale-105 hover:border-cyan-400/50">
                        <h3 className="text-cyan-400 text-2xl font-bold">Our Vision</h3>
                        <p className="text-white/90">To be the leading global platform that connects the fitness world, creating a seamless and engaging experience for everyone, from gym owners to members.</p>
                    </div>
                </div>
            </section>

            {/* Meet the Team */}
            <section className="flex flex-col gap-8 px-4">
                <h2 className="text-white text-[28px] md:text-[32px] font-bold leading-tight tracking-[-0.015em]">Meet the Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center gap-4 bg-white/5 p-6 rounded-lg transition-all duration-300 hover:scale-105 hover:bg-white/10"
                        >
                            <img
                                className="h-32 w-32 rounded-full object-cover border-2 border-primary"
                                src={member.image}
                                alt={`${member.name} - ${member.role}`}
                            />
                            <div>
                                <p className="text-white text-lg font-bold leading-tight">{member.name}</p>
                                <p className="text-primary text-sm font-medium">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="px-4">
                <div className="bg-primary/90 text-background-dark p-10 md:p-16 rounded-lg flex flex-col items-center justify-center text-center gap-6">
                    <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tighter">Ready to Elevate Your Gym?</h2>
                    <p className="max-w-xl">Join hundreds of successful gym owners who trust FitPulse to streamline their operations and grow their business. Let's build a stronger future, together.</p>
                    <Link to="/book-demo">
                        <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-background-dark text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-background-dark/90 transition-colors">
                            <span className="truncate">Get a Free Demo</span>
                        </button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
