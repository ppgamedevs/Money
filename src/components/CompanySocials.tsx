import { Facebook, Linkedin, Twitter, Instagram, Youtube, Globe } from "lucide-react";
import { CompanySocials } from "@/lib/actions";
import Link from "next/link";

interface Props {
    socials?: CompanySocials;
    website?: string | null;
    className?: string;
}

export default function CompanySocialsList({ socials, website, className = "" }: Props) {
    if (!socials && !website) return null;

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {website && (
                <Link
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                    title="Website Oficial"
                >
                    <Globe className="w-5 h-5" />
                </Link>
            )}

            {socials?.linkedin && (
                <Link
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-[#0077b5]/10 text-muted-foreground hover:text-[#0077b5] transition-colors"
                >
                    <Linkedin className="w-5 h-5" />
                </Link>
            )}

            {socials?.facebook && (
                <Link
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-[#1877F2]/10 text-muted-foreground hover:text-[#1877F2] transition-colors"
                >
                    <Facebook className="w-5 h-5" />
                </Link>
            )}

            {socials?.twitter && (
                <Link
                    href={socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-black/5 text-muted-foreground hover:text-black transition-colors"
                >
                    <Twitter className="w-5 h-5" />
                </Link>
            )}

            {socials?.instagram && (
                <Link
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-pink-600/10 text-muted-foreground hover:text-pink-600 transition-colors"
                >
                    <Instagram className="w-5 h-5" />
                </Link>
            )}

            {socials?.youtube && (
                <Link
                    href={socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-muted/50 hover:bg-red-600/10 text-muted-foreground hover:text-red-600 transition-colors"
                >
                    <Youtube className="w-5 h-5" />
                </Link>
            )}
        </div>
    );
}
