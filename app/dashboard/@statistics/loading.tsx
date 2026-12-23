import Panel from "@/components/Panel";
import Skeleton from "@/components/Skeleton";

export default function StatisticsLoading() {
    return (
        <Panel title="Statistics">
            <Skeleton count={4} type="box" />
        </Panel>
    );
}
