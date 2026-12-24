import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { HoldButton } from "./HoldButton";
const meta = {
  title: "Atoms/HoldButton",
  component: HoldButton,
  tags: ["autodocs"],
  args: {
    children: "Close conversation",
    onConfirm: fn(),
    holdMs: 1200,
    hint: "Hold to confirm",
    variant: "danger",
  },
  argTypes: { variant: { control: "select", options: ["danger", "primary"] } },
  parameters: {
    docs: {
      description: {
        component:
          "Confirms a risky action by holding the button (pointer) or Space/Enter (keyboard). Releasing early cancels. With reduced motion an outline replaces the fill.",
      },
    },
  },
} satisfies Meta<typeof HoldButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Danger: Story = {
  play: async ({ canvasElement, args }) => {
    await expect(canvasElement.querySelector("button")).toBeTruthy();
    await expect(args.onConfirm).not.toHaveBeenCalled();
  },
};
export const Primary: Story = { args: { variant: "primary" } };
