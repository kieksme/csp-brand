import type { Meta, StoryObj } from "@storybook/react-vite";
import { ToastStack, useToasts } from "./ToastStack";
import { Button } from "../atoms/Button";
const meta = {
  title: "Molecules/ToastStack",
  component: ToastStack,
  tags: ["autodocs"],
  args: { toasts: [], onDismiss: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          "Stacked notifications, newest in front, in a polite live region. useToasts keeps the list and removes each toast after its duration.",
      },
    },
  },
} satisfies Meta<typeof ToastStack>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => {
    const { toasts, push, dismiss } = useToasts(6000);
    return (
      <>
        <Button
          onClick={() =>
            push({
              title: "Chat taken over",
              text: "You answer from now on.",
              tone: "success",
            })
          }
        >
          Show toast
        </Button>
        <ToastStack toasts={toasts} onDismiss={dismiss} />
      </>
    );
  },
};
