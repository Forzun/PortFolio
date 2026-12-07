import WalkingMummy from "@/components/season/Walkingmummy";
import WalkingVampire from "@/components/characters/Walkingvampire";

export default function WalkingCharacters({
  height = 70,
}: {
  height?: number;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[70px] w-full"
      style={{ height }}
    >
      <div className="absolute inset-0">
        <WalkingMummy height={height} duration={14} />
      </div>
      <div className="absolute inset-0">
        <WalkingVampire height={height} duration={19} />
      </div>
    </div>
  );
}
