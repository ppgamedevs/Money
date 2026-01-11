"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Company } from "@/lib/actions";

interface CompanyFAQProps {
    company: Company;
}

export default function CompanyFAQ({ company }: CompanyFAQProps) {
    const questions = [
        {
            q: `Este ${company.name} o companie profitabilă?`,
            a: company.latestProfit && company.latestProfit > 0
                ? `Da, ${company.name} a raportat un profit net de ${company.latestProfit.toLocaleString()} ${company.currency || 'RON'} în ultimul an fiscal disponibil.`
                : company.latestProfit && company.latestProfit < 0
                    ? `Nu, în ultimul an fiscal raportat, ${company.name} a înregistrat o pierdere de ${Math.abs(company.latestProfit).toLocaleString()} ${company.currency || 'RON'}.`
                    : `Informațiile despre profitabilitatea ${company.name} nu sunt disponibile momentan sau sunt confidențiale.`
        },
        {
            q: `Care este cifra de afaceri a ${company.name}?`,
            a: company.latestRevenue
                ? `Cifra de afaceri raportată pentru ${company.name} este de aproximativ ${company.latestRevenue.toLocaleString()} ${company.currency || 'RON'}.`
                : `Cifra de afaceri exactă pentru ${company.name} nu este publică sau nu a fost actualizată recent.`
        },
        {
            q: `Câți angajați are ${company.name}?`,
            a: company.employees
                ? `${company.name} figurează cu un număr de ${company.employees} angajați înregistrați conform ultimelor date oficiale.`
                : `Numărul exact de angajați pentru ${company.name} nu este specificat în baza noastră de date.`
        },
        {
            q: `Unde este sediul ${company.name}?`,
            a: `${company.name} are sediul social înregistrat în ${company.city || "România"}, având codul unic de înregistrare (CUI) ${company.registrationCode}.`
        }
    ];

    return (
        <section className="mt-12 mb-8 bg-card border border-border rounded-xl p-6 shadow-sm" itemScope itemType="https://schema.org/FAQPage">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Întrebări Frecvente despre {company.name}</h2>
            <Accordion type="single" collapsible className="w-full">
                {questions.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                        <AccordionTrigger className="text-left font-medium" itemProp="name">{item.q}</AccordionTrigger>
                        <AccordionContent itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                            <div itemProp="text">
                                {item.a}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </section>
    );
}
