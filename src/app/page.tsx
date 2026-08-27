import { CinematicHero } from "@/components/home/CinematicHero";
import { ConstructionScroll } from "@/components/home/ConstructionScroll";
import { InteractiveFloorPlan } from "@/components/home/InteractiveFloorPlan";
import { DesignSlider } from "@/components/home/DesignSlider";
import { DayNightToggle } from "@/components/home/DayNightToggle";
import { EnergyDashboard } from "@/components/home/EnergyDashboard";

export default function Home() {
  return (
    <div className="flex flex-col">
      <CinematicHero />
      <ConstructionScroll />
      <InteractiveFloorPlan />
      <DesignSlider />
      <DayNightToggle />
      <EnergyDashboard />
    </div>
  );
}
