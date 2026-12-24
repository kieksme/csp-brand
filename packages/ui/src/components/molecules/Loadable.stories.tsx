import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Loadable } from "./Loadable";
import { Skeleton } from "../atoms/Skeleton";
import { Button } from "../atoms/Button";
const meta = {
  title: "Molecules/Loadable",
  component: Loadable,
  tags: ["autodocs"],
  args: {
    isLoading: true,
    skeleton: null,
    children: null,
    loadingLabel: "Loading chats",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Hands a skeleton over to the real content in the same grid cell, so the layout does not jump. Content is inert and the region busy while loading.",
      },
    },
  },
} satisfies Meta<typeof Loadable>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => {
    const [isLoading, setLoading] = useState(true);
    return (
      <div style={{ maxWidth: 360 }}>
        <Loadable
          {...args}
          isLoading={isLoading}
          skeleton={
            <div style={{ display: "grid", gap: 8 }}>
              <Skeleton width="60%" height={20} />
              <Skeleton height={14} />
              <Skeleton width="80%" height={14} />
            </div>
          }
        >
          <h3 style={{ margin: 0 }}>Open chats</h3>
          <p>Three conversations wait for a person.</p>
          <p>Oldest since 09:14.</p>
        </Loadable>
        <Button variant="secondary" onClick={() => setLoading(!isLoading)}>
          Toggle loading
        </Button>
      </div>
    );
  },
};
