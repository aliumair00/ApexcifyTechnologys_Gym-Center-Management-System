import { cn } from '../lib/utils';

export function Button({ children, className, variant = 'primary', ...props }) {
    const baseStyles = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ring-offset-background-dark";

    const variants = {
        primary: "bg-primary text-background-dark hover:opacity-90 focus:ring-primary",
        secondary: "bg-secondary text-background-dark hover:opacity-90 focus:ring-secondary",
        outline: "border border-white/20 bg-white/5 text-white hover:bg-white/10 focus:ring-white",
        ghost: "text-white/80 hover:text-white hover:bg-white/5",
        danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
}
