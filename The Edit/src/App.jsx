"use client";

import React from "react";
import { 
    SmoothScroll, 
    Navbar, 
    Hero, 
    TheManifesto, 
    SpotlightGrid, 
    Lookbook, 
    TheDialogue, 
    Footer 
} from "@/src/components/CoreLandingPages/CompleteLandingPages/tsx/TheEdit";

// --- MAIN PAGE ---
export default function TheEditPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-[#F5F5F0] text-stone-900 selection:bg-stone-900 selection:text-stone-100 overflow-x-hidden">
                <Navbar />

                <main>
                    <Hero />
                    <TheManifesto />
                    <SpotlightGrid />
                    <Lookbook />
                    <TheDialogue />
                </main>

                <Footer />
            </div>
        </SmoothScroll>
    );
}
