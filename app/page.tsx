import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ActiveMissions from "@/components/ActiveMissions";
import Astronauts from "@/components/Astronauts";
import Badge from "@/components/Badge";
import Container from "@/components/Container";
import ProgressBar from "@/components/ProgressBar";
import SatelliteInfo from "@/components/SatelliteInfo";
import Section from "@/components/Section";
import Skeleton from "@/components/Skeleton";
import Statistics from "@/components/Statistics";
import Telemetry from "@/components/Telemetry";
import { formatDate } from "@/lib/format";
import { getMissions } from "@/services/spaceService";

export default async function HomePage() {
  const { missions } = await getMissions();

  const featured = missions[0];

  const upcoming = missions
    .filter((mission) => mission.status === "Upcoming")
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Container className="py-12">
      <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">
        Control every mission from <span className="text-primary">one place</span>
      </h1>

      <p className="mt-5 max-w-xl text-lg text-muted">
        Follow space missions, meet the astronauts and check the satellites.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/missions"
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-space hover:bg-cyan-300"
        >
          All Missions
        </Link>

        <Link
          href="/dashboard"
          className="rounded-lg border border-primary px-6 py-3 font-semibold text-primary hover:bg-panel"
        >
          Mission Control
        </Link>
      </div>

      <Section title="Statistics" href="/dashboard" linkText="Open dashboard">
        <Statistics />
      </Section>

      <Section title="Featured Mission" href="/missions" linkText="All missions">
        <div className="grid overflow-hidden rounded-2xl border border-line bg-panel lg:grid-cols-2">
          <Image
            src={featured.image}
            alt={featured.name}
            width={800}
            height={500}
            priority
            className="h-full w-full object-cover"
          />

          <div className="p-6 sm:p-8">
            <Badge status={featured.status} />
            <h3 className="mt-4 text-3xl font-bold">{featured.name}</h3>
            <p className="my-4 text-muted">{featured.description}</p>
            <ProgressBar value={featured.progress} />

            <Link
              href={`/missions/${featured.id}`}
              className="mt-6 inline-block rounded-lg bg-secondary px-6 py-3 font-semibold hover:bg-blue-600"
            >
              View Details
            </Link>
          </div>
        </div>
      </Section>

      <Section title="Upcoming Launches" href="/missions?status=Upcoming" linkText="All launches">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((mission) => (
            <Link
              key={mission.id}
              href={`/missions/${mission.id}`}
              className="rounded-2xl border border-line bg-panel p-5 transition hover:border-primary"
            >
              <p className="text-sm text-primary">{formatDate(mission.date)}</p>
              <h3 className="mt-2 text-lg font-bold">{mission.name}</h3>
              <p className="text-sm text-muted">{mission.destination}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Active Missions" href="/missions?status=Active" linkText="See active missions">
        <Suspense fallback={<Skeleton count={3} />}>
          <ActiveMissions />
        </Suspense>
      </Section>

      <Section title="Astronauts" href="/astronauts" linkText="All astronauts">
        <Suspense fallback={<Skeleton count={3} type="row" />}>
          <Astronauts />
        </Suspense>
      </Section>

      <Section title="Satellites" href="/satellites" linkText="All satellites">
        <Suspense fallback={<Skeleton count={3} type="row" />}>
          <SatelliteInfo />
        </Suspense>
      </Section>

      <Section title="Live Telemetry" href="/dashboard/telemetry" linkText="Open telemetry">
        <Suspense fallback={<Skeleton count={4} type="box" />}>
          <Telemetry />
        </Suspense>
      </Section>
    </Container>
  );
}
