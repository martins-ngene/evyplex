import Controls from "./Controls";
import Framework from "./Framework";
import Production from "./Production";
import Requirements from "./Requirements";
import Settings from "./Settings";
import Test from "./Test";
import { mount } from "../../dashboard-ui/preview/mount";

mount({
  controls: Controls,
  framework: Framework,
  production: Production,
  requirements: Requirements,
  settings: Settings,
  test: Test,
}, "framework");
