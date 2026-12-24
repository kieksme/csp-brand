import type { Meta, StoryObj } from "@storybook/react-vite";
import { AvatarGroup } from "./AvatarGroup";
const meta = {
  title: "Molecules/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: {
    max: 4,
    size: 44,
    people: [
      { name: "Lena Beispiel" },
      { name: "Max Muster" },
      { name: "Ida Test" },
      { name: "Noah Probe" },
      { name: "Mia Demo" },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          "Overlapping avatars that fan out on hover or focus, with a +N counter. Every person stays in the list with the name.",
      },
    },
  },
} satisfies Meta<typeof AvatarGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const OnDuty: Story = {};
