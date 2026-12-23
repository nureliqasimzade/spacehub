import Container from "@/components/Container";
import MissionCard from "@/components/MissionCard";
import TimeLabel from "@/components/TimeLabel";
import { getMissions } from "@/services/spaceService";

type QueryValue = string | string[] | undefined;

interface PageProps {
    searchParams: Promise<{
        search?: QueryValue;
        status?: QueryValue;
        sort?: QueryValue;
    }>;
}

function getValue(value: QueryValue) {
    return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

const inputClass = "rounded-lg border border-line bg-panel p-3 outline-none focus:border-primary";

export default async function MissionsPage({ searchParams }: PageProps) {
    const query = await searchParams;

    const search = getValue(query.search);
    const status = getValue(query.status);
    const sort = getValue(query.sort);

    const { missions, cachedAt } = await getMissions();

    const filteredMissions = missions.filter(mission => {
        const matchesSearch = mission.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesStatus = !status || mission.status === status;

        return matchesSearch && matchesStatus;
    });

    if (sort === "oldest") {
        filteredMissions.sort((a, b) => a.date.localeCompare(b.date));
    } else {
        filteredMissions.sort((a, b) => b.date.localeCompare(a.date));
    }

    return (
        <Container className="py-12">
            <h1 className="text-4xl font-bold">Missions</h1>

            <form
                key={`${search}-${status}-${sort}`}
                action="/missions"
                method="GET"
                className="my-6 flex flex-col gap-3 sm:flex-row"
            >
                <input
                    type="text"
                    name="search"
                    defaultValue={search}
                    placeholder="Search by name..."
                    className={`${inputClass} sm:flex-1`}
                />

                <select name="status" defaultValue={status} className={inputClass}>
                    <option value="">All statuses</option>
                    <option value="Active">Active</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                </select>

                <select name="sort" defaultValue={sort} className={inputClass}>
                    <option value="">Newest first</option>
                    <option value="oldest">Oldest first</option>
                </select>

                <button className="rounded-lg bg-primary px-6 py-3 font-semibold text-space hover:bg-cyan-300">
                    Apply
                </button>
            </form>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-muted">{filteredMissions.length} missions found</p>
                <TimeLabel label="Catalog cached at" time={cachedAt} />
            </div>

            {filteredMissions.length === 0 ? (
                <p>No missions found. Try another name or status.</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredMissions.map(mission => (
                        <MissionCard key={mission.id} mission={mission} />
                    ))}
                </div>
            )}
        </Container>
    );
}
