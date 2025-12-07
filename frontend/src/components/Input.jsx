import { cn } from '../lib/utils';

export function Input({ className, ...props }) {
    return (
        <input
            className={cn(
                "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 transition-colors",
                "[&:-webkit-autofill]:bg-transparent [&:-webkit-autofill]:shadow-[0_0_0px_1000px_#1e1e1e_inset] [&:-webkit-autofill]:text-white [&:-webkit-autofill]:[-webkit-text-fill-color:white]",
                className
            )}
            {...props}
        />
    );
}
