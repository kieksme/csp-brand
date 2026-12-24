import test, { afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { useState } from "react";
const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost",
});
for (const [key, value] of Object.entries({
  window: dom.window,
  document: dom.window.document,
  navigator: dom.window.navigator,
  HTMLElement: dom.window.HTMLElement,
  Node: dom.window.Node,
  IS_REACT_ACT_ENVIRONMENT: true,
}))
  Object.defineProperty(globalThis, key, {
    value,
    configurable: true,
    writable: true,
  });
const { render, screen, cleanup, fireEvent, act } =
  await import("@testing-library/react");
const {
  Toggle,
  HoldButton,
  ProgressButton,
  OdometerNumber,
  Tabs,
  ToastStack,
  useToasts,
  AvatarGroup,
  Loadable,
  Skeleton,
} = await import("@kieksme/csp-ui");
afterEach(() => {
  cleanup();
  mock.timers.reset();
});

test("toggle is a switch that reports the new state and ignores clicks when disabled", () => {
  const seen: boolean[] = [];
  const view = render(
    <Toggle
      label="Alerts"
      checked={false}
      onCheckedChange={(v) => seen.push(v)}
    />,
  );
  const toggle = screen.getByRole("switch", { name: "Alerts" });
  assert.equal(toggle.getAttribute("aria-checked"), "false");
  fireEvent.click(toggle);
  assert.deepEqual(seen, [true]);
  view.rerender(
    <Toggle
      label="Alerts"
      checked
      disabled
      onCheckedChange={(v) => seen.push(v)}
    />,
  );
  fireEvent.click(screen.getByRole("switch"));
  assert.deepEqual(seen, [true]);
});

test("hold to confirm fires once after the hold time and not when released early", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let confirmed = 0;
  render(
    <HoldButton holdMs={1000} onConfirm={() => confirmed++}>
      Close chat
    </HoldButton>,
  );
  const button = screen.getByRole("button", { name: /Close chat/ });
  assert.ok(button.getAttribute("aria-describedby"));
  fireEvent.pointerDown(button);
  act(() => mock.timers.tick(999));
  fireEvent.pointerUp(button);
  act(() => mock.timers.tick(5000));
  assert.equal(confirmed, 0);
  fireEvent.pointerDown(button);
  assert.equal(button.getAttribute("data-holding"), "true");
  act(() => mock.timers.tick(1000));
  assert.equal(confirmed, 1);
  assert.equal(button.getAttribute("data-holding"), null);
});

test("hold to confirm works from the keyboard and a plain click does not confirm", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let confirmed = 0;
  render(<HoldButton onConfirm={() => confirmed++}>Delete</HoldButton>);
  const button = screen.getByRole("button", { name: /Delete/ });
  fireEvent.click(button);
  assert.equal(confirmed, 0);
  fireEvent.keyDown(button, { key: " " });
  fireEvent.keyDown(button, { key: " ", repeat: true });
  act(() => mock.timers.tick(1200));
  fireEvent.keyUp(button, { key: " " });
  assert.equal(confirmed, 1);
});

test("progress button reacts to clicks only when idle and announces its states", () => {
  let clicks = 0;
  const view = render(
    <ProgressButton state="idle" onClick={() => clicks++}>
      Send
    </ProgressButton>,
  );
  fireEvent.click(screen.getByRole("button"));
  assert.equal(clicks, 1);
  view.rerender(
    <ProgressButton state="loading" progress={140} onClick={() => clicks++}>
      Send
    </ProgressButton>,
  );
  const button = screen.getByRole("button");
  assert.equal(button.getAttribute("aria-busy"), "true");
  assert.equal(button.style.getPropertyValue("--csp-ui-progress"), "100%");
  fireEvent.click(button);
  assert.equal(clicks, 1);
  assert.equal(screen.getByRole("status").textContent, "Working");
  view.rerender(
    <ProgressButton state="success" labels={{ success: "Sent" }}>
      Send
    </ProgressButton>,
  );
  assert.ok(view.container.querySelector(".csp-ui-checkmark path"));
  assert.equal(screen.getByRole("status").textContent, "Sent");
  assert.equal(screen.getByRole("button").getAttribute("aria-busy"), null);
});

test("odometer exposes the formatted number once and moves each digit column", () => {
  const view = render(<OdometerNumber value={1234} locale="en" />);
  const odometer = screen.getByRole("img", { name: "1,234" });
  const moves = [
    ...odometer.querySelectorAll<HTMLElement>(".csp-ui-odometer-column"),
  ].map((c) => c.style.transform);
  assert.deepEqual(moves, [
    "translateY(-1em)",
    "translateY(-2em)",
    "translateY(-3em)",
    "translateY(-4em)",
  ]);
  assert.equal(
    odometer.querySelectorAll(".csp-ui-odometer-separator").length,
    1,
  );
  view.rerender(<OdometerNumber value={7} />);
  assert.ok(screen.getByRole("img", { name: "7" }));
});

test("tabs follow the arrow keys, show one panel and place the pill by index", () => {
  function Demo() {
    const [value, setValue] = useState("a");
    return (
      <Tabs
        label="Sections"
        value={value}
        onValueChange={setValue}
        items={[
          { id: "a", label: "Chats", panel: <p>Panel A</p> },
          { id: "b", label: "Tickets", panel: <p>Panel B</p> },
          { id: "c", label: "Topics", panel: <p>Panel C</p> },
        ]}
      />
    );
  }
  render(<Demo />);
  const list = screen.getByRole("tablist", { name: "Sections" });
  assert.equal(list.style.getPropertyValue("--csp-ui-tab-index"), "0");
  assert.ok(screen.getByText("Panel A"));
  fireEvent.keyDown(list, { key: "ArrowRight" });
  assert.equal(list.style.getPropertyValue("--csp-ui-tab-index"), "1");
  assert.equal(
    screen.getByRole("tab", { name: "Tickets" }).getAttribute("aria-selected"),
    "true",
  );
  assert.equal(
    screen.getByRole("tab", { name: "Tickets" }).getAttribute("tabindex"),
    "0",
  );
  assert.equal(screen.queryByText("Panel A"), null);
  fireEvent.keyDown(list, { key: "End" });
  assert.ok(screen.getByText("Panel C"));
  fireEvent.keyDown(list, { key: "ArrowRight" });
  assert.ok(screen.getByText("Panel A"));
});

test("toasts stack newest in front, can be dismissed and expire on their own", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  let push: (toast: { title: string; tone?: "success" }) => string = () => "";
  function Demo() {
    const toasts = useToasts(1000);
    push = toasts.push;
    return <ToastStack toasts={toasts.toasts} onDismiss={toasts.dismiss} />;
  }
  render(<Demo />);
  act(() => {
    push({ title: "First" });
    push({ title: "Second", tone: "success" });
  });
  const items = screen.getAllByRole("status");
  assert.deepEqual(
    items.map((i) => i.textContent?.replace("×", "")),
    ["First", "Second"],
  );
  assert.equal(items[0].style.getPropertyValue("--csp-ui-toast-depth"), "1");
  assert.equal(items[1].style.getPropertyValue("--csp-ui-toast-depth"), "0");
  fireEvent.click(screen.getAllByRole("button", { name: "Dismiss" })[0]);
  assert.equal(screen.getAllByRole("status").length, 1);
  act(() => mock.timers.tick(1000));
  assert.equal(screen.queryAllByRole("status").length, 0);
});

test("avatar group lists every person up to the limit and counts the rest", () => {
  render(
    <AvatarGroup
      max={2}
      people={[
        { name: "Lena Beispiel" },
        { name: "Max Muster" },
        { name: "Ida Test" },
      ]}
    />,
  );
  assert.equal(screen.getAllByRole("listitem").length, 3);
  assert.ok(screen.getByRole("img", { name: "Lena Beispiel" }));
  assert.equal(screen.queryByRole("img", { name: "Ida Test" }), null);
  assert.equal(screen.getByText("+1").textContent, "+1");
});

test("loadable keeps content inert and busy while loading and hands over when ready", () => {
  const view = render(
    <Loadable
      isLoading
      skeleton={<Skeleton width="4rem" />}
      loadingLabel="Loading chats"
    >
      <p>Content</p>
    </Loadable>,
  );
  const root = view.container.firstElementChild as HTMLElement;
  assert.equal(root.getAttribute("aria-busy"), "true");
  assert.equal(root.getAttribute("data-state"), "loading");
  assert.ok(
    root.querySelector(".csp-ui-loadable-content")?.hasAttribute("inert"),
  );
  assert.equal(screen.getByRole("status").textContent, "Loading chats");
  view.rerender(
    <Loadable isLoading={false} skeleton={<Skeleton />}>
      <p>Content</p>
    </Loadable>,
  );
  assert.equal(root.getAttribute("data-state"), "ready");
  assert.ok(
    !root.querySelector(".csp-ui-loadable-content")?.hasAttribute("inert"),
  );
  assert.equal(screen.getByRole("status").textContent, "");
});
