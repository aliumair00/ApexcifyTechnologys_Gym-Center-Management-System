import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function FeaturesPage() {
    return (
        <div className="flex flex-col bg-background-dark font-display text-white">
            {/* HeroSection */}
            <div className="@container">
                <div className="flex flex-col gap-6 px-4 py-16 text-center">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                            The Ultimate Toolkit for Gym Management
                        </h1>
                        <h2 className="text-white/80 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal max-w-2xl mx-auto">
                            Streamline your operations, empower your trainers, and create an unmatched member experience with our all-in-one platform.
                        </h2>
                    </div>
                    <div className="flex justify-center">
                        <Link to="/book-demo">
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] hover:opacity-90 transition-opacity">
                                <span className="truncate">Request a Demo</span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Feature Sections */}
            <div className="flex flex-col gap-16 px-4 py-10 max-w-[960px] mx-auto w-full">
                {/* Feature 1: Dashboard Analytics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">Dashboard Analytics</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Get a comprehensive overview of your business with powerful data visualizations. Track key metrics like membership growth, revenue, and class attendance to make informed, data-driven decisions that propel your gym forward.</p>
                    </div>
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5"
                        data-alt="Screenshot of the FitPulse analytics dashboard showing charts and graphs for member engagement."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHwQwfP_JfYHNu1beBpLPadr3m_TaF5MJZirgGJzZnCcjnw1gDi5i2EYhJIluTBodjSqb2qQ6WqoLi3nJ1PVFCAjw3Rt-ZJoydIHiOeYnvV-l6whEK-ugYlryV_X4-i1Qx5RsHUlcTopto8pqr70_grhWkA_l4-LnaG3cq0sftg5qGTZ5mYl5ANmvBqckuClzUEavFap6XhAwuZeb82iFOhLR0C7gv2ZiOWmT_yqpQbbH5S-ajxH6DYAZBcrG2AqURG1SMTMYIMQs")' }}
                    ></div>
                </div>

                {/* Feature 2: Trainer Management */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5 order-last md:order-first"
                        data-alt="A stylized graphic showing trainer profiles and schedules being managed on a tablet."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBpUgb6BMKtDOXCwwgfi9UlLjx1XP28qqKzQXgbUz-O4WhJDVWy946jEF-9TEsGO-hSokXh4W90ar81lQsqmXW9TJp_-P_Aq5Lkd05V4QQUAXFymlBo6jEhddVns1EJBd1CxI9SUOUljxM0i0YMXFIgxJ5SZ5jjVov5klZyvdb6hx1RJv-gXRGdsVX7iyS8hJ2_Y6-KfNL0O3GlquNJcwcBnNMkts0K6rmHJrW9EXUKjpRvHjgJVPA-S39U_gMLQ6ZsvR5GjjMRBlI")' }}
                    ></div>
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">Trainer Management</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Effortlessly manage trainer schedules, track performance, and handle payroll all from one centralized location. Empower your trainers with the tools they need to succeed and keep your team perfectly synchronized.</p>
                    </div>
                </div>

                {/* Feature 3: Workout & Diet Plans */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">Workout &amp; Diet Plans</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Create, customize, and assign detailed workout and diet plans directly to your members. Help them achieve their fitness goals faster with personalized guidance and progress tracking, enhancing member satisfaction and retention.</p>
                    </div>
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5"
                        data-alt="Interface showing a user creating a custom workout plan on the FitPulse app."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD-vvYrxC7p8bH-nWMXzcoVI5utHPssorsTiBg6hmox8DjDlq20UVjPJZE3gvlbt4g3Aytm1TzuAFUt9EYC23OcN8XzfRm5uccv3AvmTzTvo8SPqxus-fWNu8d9o2mzYfIA1VEJ2jNHUOFNSHASoLvK-AFDkxnRc2IgPRyzCZvX6XJd7wVKE8k3JkzlZfh5kq0Tlt1hXONolWUcGP_dSidnJ4zKrYdUGF87GgeQ52W7aUWAxgncclKY-yzEkv0LrWzErKcmfLXxjrw")' }}
                    ></div>
                </div>

                {/* Feature 4: QR Code Attendance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5 order-last md:order-first"
                        data-alt="A person scanning a QR code with their smartphone at a gym entrance."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBKk73qomFeLo4VaYpimQXzrdc6e5gXnI9mD3s7mhG5t8yP7zmwRF1y0YBDlnl2x5oS1enJUncP1TcwTWev_SVhRYwOo6biTFXs120v1hg2vIdHcoa3GL5OA0K2_wHYF6LsXrBv7Y-WzI0QhUeXWapAbCZ4euBsvzN5PBp7BQ5nVMczXJBwfXM6XaaOLA9nhlrT4KZtVmFIDhVlJ582SjRoF0r1fguC679ty_C2i2djoaWWqMtsMY4ddPEKkj2AIQy21KUjTLpDcf8")' }}
                    ></div>
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">QR Code Attendance</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Implement a modern, seamless check-in system for your members. A quick scan of a QR code provides quick, secure, and touchless access, streamlining entry and improving the overall member experience from the moment they arrive.</p>
                    </div>
                </div>

                {/* Feature 5: Stripe/PayPal Integration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">Stripe/PayPal Integration</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Offer secure and convenient payment options with fully integrated Stripe and PayPal processing. Automate billing, manage subscriptions, and accept payments for memberships and services effortlessly, ensuring a smooth financial workflow.</p>
                    </div>
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5"
                        data-alt="Logos of Stripe and PayPal side-by-side with a secure transaction icon."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDKXLcU0RKYSIMbp-3Uq_dIzCebBwWW7wPEvB5Bnnw4io3PauTfhDqHamAn5HoSz7hpAXAXPmpotJXsfoCnoHRmNjXEv4yYd_vquLk6TcL3YR9L1BL2Ef-Y87AK8uAP7TD-0UUrpErUR9iFwqNlDNQghwDfbVmo63otYH3qJIiqROHJIuvXXxc1YoXM6IEj2Tl8b6AbMT-dUmlmRqcwlHPiDPidp-2VNNwkm3_CC-paR8ipHsixM6KbEohNCM9wJU0OtnxektGgGKc")' }}
                    ></div>
                </div>

                {/* Feature 6: Role-Based Access */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl bg-white/5 order-last md:order-first"
                        data-alt="A diagram showing different user roles (admin, trainer, member) with varying levels of access permissions."
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVI6l_O9AhGelYNuclGBf3Au1QUr8TXmagLOUf5wG8qlgiIs04EiK0Ly512r4vu8qxXCY7CLNUxPBV-sC2iWfOKqXNPvHrGOd7DUNmyDU0RkXq7lUVe_ehSTqjPp9UUeGGXWJwz37UuPcSCIUBb3tnO21N-XqUAbYcHozM_40VK1sGdLOsZdWmPTEdgd-kCEBXODIufcDIOOkkjyMJsMRW-FGDmTr-irRTVT7AqTYK8Rde_hnxDUdAo2gg-8eYgpLB4jQ-mJPR9fM")' }}
                    ></div>
                    <div className="flex flex-col gap-4 text-left">
                        <h3 className="text-primary text-2xl font-bold leading-tight tracking-[-0.03em]">Role-Based Access</h3>
                        <p className="text-white/80 text-base font-normal leading-normal">Ensure data security and operational efficiency with secure access controls. Assign specific permissions to managers, staff, and trainers, so everyone sees only what they need to, protecting sensitive information and streamlining workflows.</p>
                    </div>
                </div>
            </div>

            {/* CTASection */}
            <div className="@container">
                <div className="flex flex-col justify-end gap-6 px-4 py-20 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20">
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px] mx-auto">
                            Ready to Energize Your Gym?
                        </h1>
                        <p className="text-white/80 text-base font-normal leading-normal max-w-[720px] mx-auto">Get started with FitPulse today and transform your fitness business.</p>
                    </div>
                    <div className="flex flex-1 justify-center">
                        <div className="flex justify-center">
                            <Link to="/book-demo">
                                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] grow hover:opacity-90 transition-opacity">
                                    <span className="truncate">Get Started</span>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="flex flex-col gap-6 px-5 py-10 text-center @container border-t border-solid border-white/10">
                <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
                    <a className="text-white/60 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">About Us</a>
                    <a className="text-white/60 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Careers</a>
                    <a className="text-white/60 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Privacy Policy</a>
                    <a className="text-white/60 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Terms of Service</a>
                    <a className="text-white/60 hover:text-primary text-base font-normal leading-normal min-w-40 transition-colors" href="#">Contact</a>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
                    <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">photo_camera</span></a>
                    <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">play_circle</span></a>
                    <a className="text-white/60 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">chat</span></a>
                </div>
                <p className="text-white/60 text-base font-normal leading-normal">© 2024 FitPulse. All rights reserved.</p>
            </footer>
        </div>
    );
}
