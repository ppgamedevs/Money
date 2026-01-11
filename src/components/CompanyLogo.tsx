"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";

interface CompanyLogoProps {
    logoUrl?: string | null;
    name: string;
    className?: string;
    variant?: "table" | "detail";
}

export default function CompanyLogo({ logoUrl, name, className = "", variant = "table" }: CompanyLogoProps) {
    const [hasError, setHasError] = useState(false);

    if (logoUrl && !hasError) {
        return (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
                src={logoUrl}
                alt={`${name} logo`}
                className={`object-contain ${className}`}
                onError={(e) => {
                    // Fallback to Google Favicon service if Clearbit/Primary fails
                    const target = e.target as HTMLImageElement;
                    // Extract domain from logoUrl if possible, or we need a domain prop.
                    // Since logoUrl is often "logo.clearbit.com/domain.com", we can extract it.
                    try {
                        const urlObj = new URL(logoUrl);
                        const domain = urlObj.pathname.replace(/^\//, '');
                        if (!target.src.includes('google.com') && domain.includes('.')) {
                            target.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
                        } else {
                            setHasError(true);
                        }
                    } catch (err) {
                        setHasError(true);
                    }
                }}
            />
        );
    }

    // Fallback
    return (
        <div className={`flex items-center justify-center bg-primary/10 text-primary font-bold rounded-lg ${className}`}>
            {variant === "table" ? (
                <span className="text-lg">{name.substring(0, 1)}</span>
            ) : (
                <span className="text-2xl">{name.substring(0, 1)}</span>
            )}
        </div>
    );
}
