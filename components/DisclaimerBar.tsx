import { LuInfo } from "react-icons/lu";
import { DISCLAIMER } from "@/lib/content";
import { Container } from "./Shared";

export default function DisclaimerBar() {
  return (
    <aside
      aria-label="Informasi penting"
      className="border-b-[1.5px] border-ink bg-ink text-white"
    >
      <Container className="flex items-center justify-center gap-3 py-2.5">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg border-[1.5px] border-ink bg-periwinkle text-ink">
          <LuInfo size={15} aria-hidden />
        </span>
        <p className="text-xs leading-snug text-white/75 sm:text-[0.8rem]">
          <strong className="text-butter">Informasi penting.</strong>{" "}
          {DISCLAIMER}
        </p>
      </Container>
    </aside>
  );
}
