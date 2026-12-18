import { notFound } from "next/navigation";
import Dashboard from "../../../static/dashboard-ui/src/Dashboard";
import Frozen from "../../../static/dashboard-ui/src/Frozen";
import Period from "../../../static/dashboard-ui/src/Period";
import Gaps from "../../../static/dashboard-ui/src/Gaps";
import Packs from "../../../static/dashboard-ui/src/Packs";
import Verify from "../../../static/dashboard-ui/src/Verify";
import Verified from "../../../static/dashboard-ui/src/Verified";
import Export from "../../../static/dashboard-ui/src/Export";
import Options from "../../../static/dashboard-ui/src/Options";
import Ready from "../../../static/dashboard-ui/src/Ready";
import Report from "../../../static/dashboard-ui/src/Report";
import Answer from "../../../static/dashboard-ui/src/Answer";
import Scope from "../../../static/dashboard-ui/src/Scope";
import Assistant from "../../../static/dashboard-ui/src/Assistant";
import Issue from "../../../static/panel-ui/src/Issue";
import Controls from "../../../static/admin-ui/src/Controls";
import Settings from "../../../static/admin-ui/src/Settings";
import Framework from "../../../static/admin-ui/src/Framework";
import Requirements from "../../../static/admin-ui/src/Requirements";
import Test from "../../../static/admin-ui/src/Test";
import Freeze from "../../../static/dashboard-ui/src/Freeze";
import Production from "../../../static/admin-ui/src/Production";
import Preview from "../../../static/dashboard-ui/src/Preview";
const pages = {
  dashboard: Dashboard,
  frozen: Frozen,
  period: Period,
  gaps: Gaps,
  packs: Packs,
  verify: Verify,
  verified: Verified,
  export: Export,
  options: Options,
  ready: Ready,
  report: Report,
  answer: Answer,
  scope: Scope,
  assistant: Assistant,
  issue: Issue,
  controls: Controls,
  settings: Settings,
  framework: Framework,
  requirements: Requirements,
  test: Test,
  freeze: Freeze,
  production: Production,
  preview: Preview,
};
export function generateStaticParams() {
  return Object.keys(pages).map((screen) => ({ screen }));
}
export default async function Screen({ params }: PageProps<"/[screen]">) {
  const { screen } = await params;
  if (!Object.hasOwn(pages, screen)) notFound();
  const View = pages[screen as keyof typeof pages];
  return (
    <main data-screen={screen}>
      <View />
    </main>
  );
}
