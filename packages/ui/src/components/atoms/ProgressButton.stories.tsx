import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressButton } from "./ProgressButton";
const meta = {
  title: "Atoms/ProgressButton",
  component: ProgressButton,
  tags: ["autodocs"],
  args: { state: "idle", children: "Send request" },
  argTypes: {
    state: {
      control: "select",
      options: ["idle", "loading", "success", "error"],
    },
    progress: { control: { type: "range", min: 0, max: 100 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Button that becomes a progress bar while it works and ends with a drawn checkmark. The caller controls the state; clicks count only when idle. State changes are announced.",
      },
    },
  },
} satisfies Meta<typeof ProgressButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Idle: Story = {};
export const Loading: Story = { args: { state: "loading", progress: 60 } };
export const Indeterminate: Story = { args: { state: "loading" } };
export const Success: Story = { args: { state: "success" } };
export const Error: Story = { args: { state: "error" } };
