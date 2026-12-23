import Link from "next/link";

export default function MissionNotFound() {
    return (
        <div className="px-4 py-24 text-center">
            <p className="text-7xl">🛸</p>

            <h1 className="mt-5 text-3xl font-bold">
                Mission Not Found
            </h1>

            <p className="my-5 text-muted">
                There is no mission with this ID.
            </p>

            <Link
                href="/missions"
                className="inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-space"
            >
                Back to Missions
            </Link>
        </div>
    );
}
