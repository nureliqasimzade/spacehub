import Container from "@/components/Container";
import Skeleton from "@/components/Skeleton";

export default function MissionDetailLoading() {
    return (
        <Container className="space-y-6 py-12">
            <div className="h-72 animate-pulse rounded-2xl bg-panel" />
            <Skeleton count={3} type="row" />
        </Container>
    );
}
