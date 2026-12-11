import { Callout, Text } from "@radix-ui/themes";

type DetailItemProps = {
  label: string;
  value: string | number;
};

export const DetailItem = ({ label, value }: DetailItemProps) => {
  return (
    <Callout.Root size="1">
      <Callout.Text>
        <Text color="gray" size="1" style={{ display: "block" }} weight="medium">
          {label}
        </Text>
        <Text size="2" weight="bold">
          {value}
        </Text>
      </Callout.Text>
    </Callout.Root>
  );
};
