import { useState } from "react";
import { mount, Chain, Resource, Brand } from "../../dashboard-ui/live/shared";
import { call } from "../../dashboard-ui/live/api";
function Panel({ issue }: { issue: string }) {
  const [revision, set] = useState(0);
  return (
    <section>
      <header>
        <Brand />
        <button onClick={() => set(revision + 1)}>Refresh</button>
      </header>
      <Resource
        key={revision}
        load={() =>
          call("getWorkItemChain", {
            workItemKey: issue,
            refresh: revision > 0,
          })
        }
      >
        {({ chain }) => <Chain chain={chain} />}
      </Resource>
    </section>
  );
}
mount(({ issueKey }) =>
  issueKey ? (
    <Panel issue={issueKey} />
  ) : (
    <p role="alert">Open this panel on a Jira issue.</p>
  ),
);
