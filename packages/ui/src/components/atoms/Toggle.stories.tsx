import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";
import { Toggle } from "./Toggle";
const meta = {
  title: "Atoms/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: { label: "Send alerts", checked: false, onCheckedChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Switch with a knob that squashes while pressed. Native button with role switch; Space and Enter toggle. Reduced motion removes the movement.",
      },
    },
  },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onCheckedChange={setChecked} />;
  },
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole("switch");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
  },
};
export const Disabled: Story = { args: { disabled: true, checked: true } };
