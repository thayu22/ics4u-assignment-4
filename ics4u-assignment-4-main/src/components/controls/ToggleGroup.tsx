import { SegmentedControl } from "@radix-ui/themes";

type ToggleGroupProps = {
  value: string;
  options: Array<{
    value: string;
    label: string;
  }>;
  onClick: (value: string) => void;
};

export const ToggleGroup = ({ value, options, onClick }: ToggleGroupProps) => {
  return (
    <SegmentedControl.Root onValueChange={onClick} value={value}>
      {options.map((option) => (
        <SegmentedControl.Item key={option.value} value={option.value}>
          {option.label}
        </SegmentedControl.Item>
      ))}
    </SegmentedControl.Root>
  );
};
