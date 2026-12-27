import { VehicleGrid } from "@/components/fleet/VehicleGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { vehicles } from "@/data/vehicles";

export function FleetSection() {
  return (
    <section id="fleet" className="py-24 lg:py-36">
      <Container>
        <SectionHeading
          layout="split"
          title="Find the Right Ride for Every Journey."
          description="Explore vehicle options suited to your travel needs, whether you're travelling solo, with family or in a group."
        />
        <VehicleGrid vehicles={vehicles} />
      </Container>
    </section>
  );
}
