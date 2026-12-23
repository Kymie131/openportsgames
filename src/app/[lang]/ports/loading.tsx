import { PortTileSkeleton } from "@/components/catalog/port-tile";
import { Container } from "@/components/layout/container";

export default function PortsLoading() {
  return (
    <Container className="py-8">
      <div
        role="status"
        aria-label="Loading"
        className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3"
      >
        {Array.from({ length: 12 }).map((_, index) => (
          <PortTileSkeleton key={index} className="w-full" />
        ))}
      </div>
    </Container>
  );
}
