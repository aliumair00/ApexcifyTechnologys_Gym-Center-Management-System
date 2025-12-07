import { cn } from '../lib/utils';

export function Card({ children, className, ...props }) {
    return (
        <div
            className={cn(
                "rounded-xl border border-white/10 bg-[#1a2e14] p-6 backdrop-blur-md shadow-xl",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

