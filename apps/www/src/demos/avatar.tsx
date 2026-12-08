import { Avatar } from "@/components/ui/avatar";

export const Demo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <Avatar name="Ada Lovelace" size="xl" />
    <Avatar name="Grace Hopper" size="lg" />
    <Avatar name="Alan Turing" />
    <Avatar name="Katherine Johnson" size="sm" />
    <div className="flex -space-x-3">
      <Avatar name="Mae Jemison" />
      <Avatar name="Carl Sagan" />
      <Avatar name="Vera Rubin" />
    </div>
  </div>
);
