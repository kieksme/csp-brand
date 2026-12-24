import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { OdometerNumber } from "./OdometerNumber";
import { Button } from "./Button";
const meta = {
  title: "Atoms/OdometerNumber",
  component: OdometerNumber,
  tags: ["autodocs"],
  args: { value: 1284, locale: "en" },
  parameters: {
    docs: {
      description: {
        component:
          "Number whose digits roll to the new value. Screen readers get the formatted number once.",
      },
    },
  },
} satisfies Meta<typeof OdometerNumber>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <div style={{ fontSize: 48, fontWeight: 650 }}>
        <OdometerNumber {...args} value={value} />
        <div style={{ fontSize: 14, marginTop: 16 }}>
          <Button onClick={() => setValue(value + 137)}>Add 137</Button>
        </div>
      </div>
    );
  },
};
