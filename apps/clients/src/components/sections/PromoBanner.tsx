import { promoBanner, URGENCY_TEXT } from "@/content/sections";
import { Banner } from "./Banner";
import { Button } from "@/components/ui/Button";
import type { SceneName } from "@/types";

export function PromoBanner({ scene = promoBanner.scene }: { scene?: SceneName } = {}) {
  return (
    <Banner content={{ ...promoBanner, scene }}>
      <Button variant="gold" size="lg" href="#quote">
        GET QUOTE
      </Button>
      <span className="urgency">
        <span className="urgency__dot" />
        {URGENCY_TEXT}
      </span>
    </Banner>
  );
}
