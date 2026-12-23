import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import Container from "@/components/Container";
import MissionCrew from "@/components/MissionCrew";
import MissionUpdates from "@/components/MissionUpdates";
import ProgressBar from "@/components/ProgressBar";
import RelatedMissions from "@/components/RelatedMissions";
import Skeleton from "@/components/Skeleton";
import { formatDate } from "@/lib/format";
import { getMissionById, getMissionUpdates } from "@/services/spaceService";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function MissionDetailPage({ params }: PageProps) {
  const { id } = await params;

  const mission = await getMissionById(id);

  if (!mission) {
    notFound();
  }

  const updatesPromise = getMissionUpdates(id);

  return (
    <Container className="py-10">
      <div className="mb-6 flex flex-wrap gap-2 text-sm text-muted">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/missions">Missions</Link>
        <span>/</span>
        <span className="text-white">{mission.name}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Image
          src={mission.image}
          alt={mission.name}
          width={800}
          height={500}
          priority
          className="w-full rounded-2xl border border-line"
        />

        <div>
          <Badge status={mission.status} />
          <h1 className="mt-4 text-4xl font-bold">{mission.name}</h1>
          <p className="my-4 text-muted">{mission.description}</p>

          <div className="mb-6 space-y-2">
            <p>🚀 Spacecraft: <b>{mission.spacecraft}</b></p>
            <p>📍 Destination: <b>{mission.destination}</b></p>
            <p>📅 Launch date: <b>{formatDate(mission.date)}</b></p>
          </div>

          <ProgressBar value={mission.progress} />
        </div>
      </div>

      <h2 className="mb-4 mt-12 text-2xl font-bold">Stages</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {mission.stages.map((stage, index) => {
          const isDone =
            mission.progress >= ((index + 1) / mission.stages.length) * 100;

          return (
            <div
              key={stage}
              className={`rounded-2xl border bg-panel p-4 ${
                isDone ? "border-primary" : "border-line text-muted"
              }`}
            >
              <p className="text-sm">{isDone ? "✅ Done" : "⏳ Waiting"}</p>
              <p className="mt-1 font-semibold">{index + 1}. {stage}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Crew</h2>
          <Suspense fallback={<Skeleton count={2} type="row" />}>
            <MissionCrew crewIds={mission.crewIds} />
          </Suspense>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">Updates</h2>
          <Suspense fallback={<Skeleton count={2} type="row" />}>
            <MissionUpdates updatesPromise={updatesPromise} />
          </Suspense>
        </section>
      </div>

      <h2 className="mb-4 mt-12 text-2xl font-bold">Related Missions</h2>
      <Suspense fallback={<Skeleton count={3} />}>
        <RelatedMissions id={mission.id} status={mission.status} />
      </Suspense>
    </Container>
  );
}
