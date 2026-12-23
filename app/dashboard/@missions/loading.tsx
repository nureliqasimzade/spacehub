import Panel from "@/components/Panel";
import Skeleton from "@/components/Skeleton";

export default function MissionsLoading() {
    return (
        <Panel title="Active Missions">
            <Skeleton count={5} type="row" />
        </Panel>
    );
}
