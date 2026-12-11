"use client"
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { BiMinus, BiPlus } from "react-icons/bi";

import SectionTitle from "./SectionTitle";
import { faqs } from "@/data/faq";

const FAQ: React.FC = () => {
    return (
        <section id="faq" className="py-10 lg:py-20">
            <div className="flex flex-col lg:flex-row gap-10">
                <div className="">
                    <p className="hidden lg:block text-foreground-accent">FAQ&apos;S</p>
                    <SectionTitle>
                        <h2 className="my-3 !leading-snug lg:max-w-sm text-center lg:text-left">Veelgestelde Vragen</h2>
                    </SectionTitle>
                    {/* Blog route (partner site: nothing sells here, own_sites.py partner-sales) */}
                    <div className="mt-8 lg:mt-10 bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] rounded-2xl p-8 text-center text-white shadow-2xl relative overflow-hidden border border-yellow-500/30">
                        <h3 className="text-xl font-bold mb-3 relative z-10">Meer lezen?</h3>
                        <p className="text-gray-300 mb-6 text-sm leading-relaxed relative z-10">
                            In onze artikelen lees je hoe vakmensen hun telefoon, offertes, reviews en planning regelen, met voorbeelden uit de praktijk.
                        </p>
                        <a href="/blog" className="relative z-10 inline-block w-full px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold hover:from-yellow-300 hover:to-yellow-500 transition-all shadow-lg">
                            Lees onze artikelen
                        </a>
                    </div>
                </div>

                <div className="w-full lg:max-w-2xl mx-auto border-b">
                    {faqs.map((faq, index) => (
                        <div key={index} className="mb-7">
                            <Disclosure>
                                {({ open }) => (
                                    <div className="w-full">
                                        <DisclosureButton className="flex items-center justify-between w-full px-4 pt-7 text-lg text-left border-t">
                                            <span className="text-2xl font-semibold">{faq.question}</span>
                                            {open ? <BiMinus className="w-5 h-5 text-secondary" /> : <BiPlus className="w-5 h-5 text-secondary" />}
                                        </DisclosureButton>
                                        <DisclosurePanel className="px-4 pt-4 pb-2 text-foreground-accent">
                                            {faq.answer}
                                        </DisclosurePanel>
                                    </div>
                                )}
                            </Disclosure>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;