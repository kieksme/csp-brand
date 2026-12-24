import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";
import { Tabs } from "./Tabs";
const meta = {
  title: "Molecules/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    label: "Sections",
    value: "chats",
    onValueChange: () => {},
    items: [],
  },
  parameters: {
    docs: {
      description: {
        component:
          "Tabs with a pill that glides to the selected tab. Tabs share the width equally. Arrow keys, Home and End move the selection.",
      },
    },
  },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState("chats");
    return (
      <div style={{ maxWidth: 480 }}>
        <Tabs
          {...args}
          value={value}
          onValueChange={setValue}
          items={[
            { id: "chats", label: "Chats", panel: <p>Open chats</p> },
            { id: "tickets", label: "Tickets", panel: <p>Open tickets</p> },
            { id: "topics", label: "Topics", panel: <p>Trending topics</p> },
          ]}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Tickets" }));
    await expect(canvas.getByRole("tab", { name: "Tickets" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
};
