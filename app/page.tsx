import Hero from "./components/Hero";
import Menu from "./components/Menu";
import InfoFooter from "./components/InfoFooter";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-charcoal-900 w-full overflow-x-hidden">
      <Hero />
      <Menu />
      <InfoFooter />
    </main>
  );
}
