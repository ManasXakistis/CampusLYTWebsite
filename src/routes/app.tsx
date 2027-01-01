import { createFileRoute } from "@tanstack/react-router";
import { CampusApp } from "@/components/campus/CampusApp";

export const Route = createFileRoute("/app")({
  component: CampusApp,
});
