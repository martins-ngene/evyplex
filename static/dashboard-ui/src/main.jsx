import Answer from "./Answer";
import Assistant from "./Assistant";
import Dashboard from "./Dashboard";
import Export from "./Export";
import Freeze from "./Freeze";
import Frozen from "./Frozen";
import Gaps from "./Gaps";
import Options from "./Options";
import Packs from "./Packs";
import Period from "./Period";
import Preview from "./Preview";
import Ready from "./Ready";
import Report from "./Report";
import Scope from "./Scope";
import Verified from "./Verified";
import Verify from "./Verify";
import { mount } from "../../dashboard-ui/preview/mount";

mount({
  answer: Answer,
  assistant: Assistant,
  dashboard: Dashboard,
  export: Export,
  freeze: Freeze,
  frozen: Frozen,
  gaps: Gaps,
  options: Options,
  packs: Packs,
  period: Period,
  preview: Preview,
  ready: Ready,
  report: Report,
  scope: Scope,
  verified: Verified,
  verify: Verify,
}, "dashboard");
