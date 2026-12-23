import Container from "@/components/Container";
import Skeleton from "@/components/Skeleton";

export default function MissionsLoading() {
    return (
        <Container className="py-12">
            <div className="mb-8 h-10 w-56 animate-pulse rounded-lg bg-panel" />
            <Skeleton count={6} />
        </Container>
    );
}
