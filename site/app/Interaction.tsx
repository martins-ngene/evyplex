"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";

const stories = [
  [
    "38 changes discovered",
    "Map the full release",
    "Evyplex follows each change from its approved requirement through production.",
  ],
  [
    "4 open gaps",
    "Find missing evidence",
    "Identify changes without independent review or production approval.",
  ],
  [
    "Snapshot v3",
    "Prove what shipped",
    "Freeze the evidence and verify it against the recorded snapshot.",
  ],
];
const destinations = {
  Dashboard: "/dashboard",
  "Period evidence": "/period",
  "Evidence gaps": "/gaps",
  "Evidence packs": "/packs",
  "Print report": "/report",
  "Audit assistant": "/assistant",
  "PAY-138 · Update transaction risk threshold": "/issue",
  "Controls & rules": "/controls",
  Settings: "/settings",
};
function story(index: number) {
  document.querySelectorAll<HTMLElement>("#story-card p").forEach((p, i) => {
    p.textContent = i === 0 ? "0" + (index + 1) : stories[index][i - 1];
  });
  document
    .querySelectorAll("[data-action^=story]")
    .forEach((el, i) => el.setAttribute("aria-pressed", String(i === index)));
}
function filterChains(target: HTMLElement) {
  const filters = ["All statuses", "Complete", "1 gap", "Risk accepted"];
  const label = target.querySelector("p")!;
  const value =
    filters[(filters.indexOf(label.innerText.trim()) + 1) % filters.length];
  label.textContent = value;
  const table = document.querySelector<HTMLElement>("[data-part=Table]")!;
  const cells = Array.from(table.children) as HTMLElement[];
  let row = 2;
  for (let i = 5; i < cells.length; i += 5) {
    const show =
      value === filters[0] || cells[i + 1].innerText.trim() === value;
    for (const cell of cells.slice(i, i + 5)) {
      cell.hidden = !show;
      cell.style.gridRow = String(row);
    }
    if (show) row++;
  }
}
function download(
  filename: string,
  content: string,
  type = "application/json",
) {
  const blob = new Blob([content], { type });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
export default function Interaction({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState("");
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !dialog.current?.open)
        document
          .querySelector<HTMLAnchorElement>(
            '[data-part$="Dialog"] a[aria-label=Close]',
          )
          ?.click();
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, []);
  function open(title: string) {
    setPanel(title);
    setQuery("");
    dialog.current?.showModal();
  }
  function exportSample() {
    const chosen = document
      .querySelector('[data-choice="Export"][aria-pressed=true]')
      ?.textContent?.trim();
    const records = [
      { issue: "PAY-142", status: "Complete" },
      { issue: "PAY-138", status: "1 gap" },
      { issue: "PAY-135", status: "1 gap" },
      { issue: "PAY-129", status: "Risk accepted" },
    ];
    if (chosen?.startsWith("CSV"))
      download(
        "evyplex-demo.csv",
        [
          "Issue,Status",
          ...records.map((r) => [r.issue, r.status].join(",")),
        ].join("\r\n"),
        "text/csv",
      );
    else if (chosen?.startsWith("Canonical"))
      download(
        "evyplex-demo.json",
        JSON.stringify({ demo: true, release: "2.4", records }, null, 2),
      );
    else if (chosen?.startsWith("Confluence"))
      open("Confluence publishing requires a connected workspace");
    else router.push("/options");
  }
  function activate(el: HTMLElement) {
    const action = el.dataset.action;
    switch (action) {
      case "export":
        exportSample();
        break;
      case "choose":
        el.parentElement
          ?.querySelectorAll('[data-choice="' + el.dataset.choice + '"]')
          .forEach((item) =>
            item.setAttribute("aria-pressed", String(item === el)),
          );
        break;
      case "toggle":
        el.setAttribute(
          "aria-pressed",
          String(el.getAttribute("aria-pressed") !== "true"),
        );
        break;
      case "next":
        story(Number(document.querySelector("#story-card p")?.textContent) % 3);
        break;
      case "search":
        open("Search Evyplex");
        break;
      case "filter":
        filterChains(el);
        break;
      case "download":
        download(
          "evyplex-demo-verification.json",
          JSON.stringify(
            {
              demo: true,
              release: "2.4",
              snapshot: "v3",
              result: "Match",
              verifiedBy: "Grace Chen",
            },
            null,
            2,
          ),
        );
        break;
      case "print":
        window.print();
        break;
      case "security":
        open("Security overview");
        break;
      case "mismatch":
        open("Snapshot mismatch");
        break;
      case "discard":
        location.reload();
        break;
      case "save":
        document
          .querySelectorAll("main input")
          .forEach((input, i) =>
            sessionStorage.setItem(
              location.pathname + i,
              (input as HTMLInputElement).value,
            ),
          );
        open("Demo preferences saved");
        break;
      case "refresh":
        open("Demo evidence refreshed");
        break;
      default:
        if (action?.startsWith("story")) story(Number(action.slice(-1)) - 1);
    }
  }
  return (
    <div
      onClick={(e) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>(
          "[data-action]",
        );
        if (target) activate(target);
      }}
      onKeyDown={(e) => {
        const target = e.target as HTMLElement;
        if (e.key === "Enter" && target.closest('[data-part="Text Area"]')) {
          router.push("/answer");
          return;
        }
        if (target.dataset.action && ["Enter", " "].includes(e.key)) {
          e.preventDefault();
          activate(target);
        }
      }}
      onFocus={(e) => {
        if (
          e.target instanceof HTMLInputElement &&
          location.pathname === "/settings" &&
          !e.target.dataset.loaded
        ) {
          const field = e.target;
          const index = Array.from(
            document.querySelectorAll("main input"),
          ).indexOf(field);
          field.value =
            sessionStorage.getItem(location.pathname + index) ?? field.value;
          field.dataset.loaded = "true";
        }
      }}
    >
      {children}
      <dialog
        ref={dialog}
        className="m-auto w-[420px] max-w-[90vw] rounded-lg p-6 text-sm shadow-xl backdrop:bg-black/50"
        aria-label={panel}
      >
        <div className="mb-4 flex justify-between">
          <strong>{panel}</strong>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>
        {panel === "Search Evyplex" ? (
          <>
            <input
              aria-label="Search"
              placeholder="Find a page or issue"
              className="mb-2 w-full rounded border p-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {Object.entries(destinations)
              .filter(([name]) =>
                name.toLowerCase().includes(query.toLowerCase()),
              )
              .map(([name, path]) => (
                <Link
                  className="block rounded p-2 text-blue-700"
                  key={path}
                  href={path}
                  onClick={() => dialog.current?.close()}
                >
                  {name}
                </Link>
              ))}
          </>
        ) : panel === "Security overview" ? (
          "Evyplex runs on Atlassian Forge, respects user permissions and reads development evidence from linked sources."
        ) : panel === "Snapshot mismatch" ? (
          "Demo preview: the recomputed hash differs from the recorded hash. Review the evidence before sharing this snapshot."
        ) : (
          "This preview uses sample data. No Atlassian records were changed."
        )}
      </dialog>
    </div>
  );
}
