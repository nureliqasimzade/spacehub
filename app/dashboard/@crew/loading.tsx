import Panel from "@/components/Panel";
import Skeleton from "@/components/Skeleton";

export default function CrewLoading() {
    return (
        <Panel title="Crew">
            <Skeleton count={5} type="row" />
        </Panel>
    );
}
