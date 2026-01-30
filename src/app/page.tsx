import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import ProblemSolution from "@/components/ProblemSolution";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Dashboards from "@/components/Dashboards";
import ProductPreview from "@/components/ProductPreview";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <Hero />
            <SocialProof />
            <ProblemSolution />
            <HowItWorks />
            <Features />
            <Dashboards />
            <ProductPreview />
            <UseCases />
            <Testimonials />
            <Pricing />
            <CTA />
            <Footer />
        </main>
    );
}
