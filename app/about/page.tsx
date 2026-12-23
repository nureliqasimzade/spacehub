import Container from "@/components/Container";

const topics = [
    { title: "Streaming", text: "Every section on the home page loads alone. Fast parts do not wait for slow parts." },
    { title: "Parallel Routes", text: "The dashboard shows missions, crew and statistics as three separate slots." },
    { title: "Caching", text: "Missions, astronauts and satellites are cached. Telemetry is always new." },
];

export default function AboutPage() {
    return (
        <Container className="py-12">
            <h1 className="text-4xl font-bold">About SpaceHub</h1>

            <p className="mt-5 max-w-2xl text-muted">
                SpaceHub is a study project built with Next.js, TypeScript and
                Tailwind CSS. The goal is to manage space missions, astronauts
                and satellites in one platform and to practice streaming,
                parallel routes and caching.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
                {topics.map(topic => (
                    <div key={topic.title} className="rounded-2xl border border-line bg-panel p-6">
                        <h2 className="text-xl font-bold text-primary">{topic.title}</h2>
                        <p className="mt-3 text-muted">{topic.text}</p>
                    </div>
                ))}
            </div>

            <p className="mt-10 text-muted">
                All missions, people and numbers are not real. They are made for this project.
            </p>
        </Container>
    );
}
