import { CalendarDays, HeartHandshake, Medal } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { movingSavings } from "@/content/sections";

const offerIcons = { medal: Medal, heart: HeartHandshake, calendar: CalendarDays };

export function MovingSavings() {
  return (
    <section id="moving-savings" className="moving-savings" aria-labelledby="moving-savings-title">
      <div className="wrap">
        <Eyebrow center>{movingSavings.eyebrow}</Eyebrow>
        <h2 id="moving-savings-title">{movingSavings.title}</h2>
        <ul className="moving-savings__offers" role="list">
          {movingSavings.offers.map(({ icon, title, body }) => {
            const OfferIcon = offerIcons[icon];
            return (
              <li key={title}>
                <OfferIcon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            );
          })}
        </ul>
        <Button variant="gold" href="#quote" aria-describedby="moving-savings-note">
          {movingSavings.button}
        </Button>
        <p id="moving-savings-note" className="moving-savings__note">{movingSavings.note}</p>
      </div>
    </section>
  );
}
