import { createRoot } from "react-dom/client";
import Interaction from "../../../site/app/Interaction";
import "../../../site/app/globals.css";

export function mount(screens, initial) {
  if (window.parent !== window) {
    void import("@forge/bridge").then(({ view }) => view.theme.enable());
  }
  const root = createRoot(document.getElementById("root"));
  function render() {
    const requested = location.hash.slice(2);
    const name = Object.hasOwn(screens, requested) ? requested : initial;
    const Screen = screens[name];
    root.render(
      <Interaction>
        <main key={name} data-screen={name}><Screen /></main>
      </Interaction>,
    );
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();
}
