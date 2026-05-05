import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

afterEach(() => cleanup());

test("shows 'Creating Button.tsx' for create command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/components/Button.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("shows 'Editing Card.tsx' for str_replace command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "str_replace", path: "/components/Card.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Editing Card.tsx")).toBeDefined();
});

test("shows 'Updating Header.tsx' for insert command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "insert", path: "/src/Header.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Updating Header.tsx")).toBeDefined();
});

test("shows 'Viewing App.tsx' for view command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "view", path: "/App.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Viewing App.tsx")).toBeDefined();
});

test("shows 'Undoing changes to Form.tsx' for undo_edit command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "undo_edit", path: "/components/Form.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Undoing changes to Form.tsx")).toBeDefined();
});

test("shows 'Deleting Unused.tsx' for file_manager delete command", () => {
  render(
    <ToolInvocationBadge
      toolName="file_manager"
      args={{ command: "delete", path: "/components/Unused.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Deleting Unused.tsx")).toBeDefined();
});

test("shows 'Renaming OldName.tsx to NewName.tsx' for rename command", () => {
  render(
    <ToolInvocationBadge
      toolName="file_manager"
      args={{
        command: "rename",
        path: "/components/OldName.tsx",
        new_path: "/components/NewName.tsx",
      }}
      state="result"
    />
  );

  expect(screen.getByText("Renaming OldName.tsx to NewName.tsx")).toBeDefined();
});

test("extracts filename correctly from path with multiple segments", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{
        command: "create",
        path: "/src/components/ui/Button.tsx",
      }}
      state="result"
    />
  );

  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("handles path without leading slash", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "components/Button.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("falls back to tool name for unknown command", () => {
  render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "unknown_command", path: "/Button.tsx" }}
      state="result"
    />
  );

  expect(screen.getByText("str_replace_editor")).toBeDefined();
});

test("shows loading spinner when state is partial-call", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/Button.tsx" }}
      state="partial-call"
    />
  );

  const spinner = container.querySelector(".animate-spin");
  expect(spinner).toBeDefined();
});

test("shows loading spinner when state is call", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/Button.tsx" }}
      state="call"
    />
  );

  const spinner = container.querySelector(".animate-spin");
  expect(spinner).toBeDefined();
});

test("shows success indicator when state is result", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/Button.tsx" }}
      state="result"
    />
  );

  const successDot = container.querySelector(".bg-emerald-500");
  expect(successDot).toBeDefined();
});

test("does not show spinner when state is result", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/Button.tsx" }}
      state="result"
    />
  );

  const spinner = container.querySelector(".animate-spin");
  expect(spinner).toBeNull();
});

test("applies correct CSS classes for badge container", () => {
  const { container } = render(
    <ToolInvocationBadge
      toolName="str_replace_editor"
      args={{ command: "create", path: "/Button.tsx" }}
      state="result"
    />
  );

  const badge = container.firstChild as HTMLElement;
  expect(badge.className).toContain("inline-flex");
  expect(badge.className).toContain("items-center");
  expect(badge.className).toContain("gap-2");
  expect(badge.className).toContain("rounded-lg");
  expect(badge.className).toContain("bg-neutral-50");
  expect(badge.className).toContain("border-neutral-200");
});
