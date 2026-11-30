import { createFileRoute } from "@tanstack/react-router";
import DoorReadyApp from "@/components/doorready/DoorReadyApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DoorReady | Apartment delivery handover" },
      {
        name: "description",
        content: "Coordinate apartment deliveries, resident approvals, and secure reception handovers.",
      },
      { property: "og:title", content: "DoorReady | Apartment delivery handover" },
      {
        property: "og:description",
        content: "Coordinate apartment deliveries, resident approvals, and secure reception handovers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <DoorReadyApp />;
}
