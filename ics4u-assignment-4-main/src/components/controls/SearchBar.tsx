import { ICON_SIZE } from "@ics4u-assignment-04/constants";
import { TextField } from "@radix-ui/themes";
import { LuSearch } from "react-icons/lu";

type SearchBarProps = {
  value: string;
  onChange: (query: string) => void;
};

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <TextField.Root onChange={(event) => onChange(event.target.value)} placeholder="Search..." radius="full" value={value}>
      <TextField.Slot>
        <LuSearch size={ICON_SIZE} />
      </TextField.Slot>
    </TextField.Root>
  );
};
