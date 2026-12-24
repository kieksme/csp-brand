import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";
const meta = {
  title: "Atoms/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Shimmering placeholder block, hidden from assistive technology. Combine several in a Loadable.",
      },
    },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Line: Story = { args: { width: "12rem" } };
export const Circle: Story = {
  args: { width: 44, height: 44, isCircle: true },
};
