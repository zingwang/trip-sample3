import PageWrapper from "@/components/PageWrapper";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Snapshot from "@/components/Snapshot";
import Schedule from "@/components/Schedule";
import Eat from "@/components/Eat";
import Stay from "@/components/Stay";
import Expense from "@/components/Expense";
import Tips from "@/components/Tips";
import Packing from "@/components/Packing";
import Review from "@/components/Review";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <PageWrapper>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Snapshot />
        <WaveDivider variant={1} color="var(--surface)" />
        <Schedule />
        <WaveDivider variant={2} color="var(--background)" flip />
        <Eat />
        <WaveDivider variant={3} color="var(--background)" />
        <Stay />
        <WaveDivider variant={1} color="var(--surface)" flip />
        <Expense />
        <WaveDivider variant={2} color="var(--background)" />
        <Tips />
        <WaveDivider variant={3} color="var(--surface)" flip />
        <Packing />
        <Review />
      </main>
      <Footer />
    </PageWrapper>
  );
}
