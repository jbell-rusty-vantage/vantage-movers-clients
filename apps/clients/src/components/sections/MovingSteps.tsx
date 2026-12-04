import { CalendarCheck, ClipboardList, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageFill } from "@/components/ui/ImageFill";
import { Phone } from "@/components/ui/Phone";
import { movingSteps } from "@/content/sections";

const stepIcons = { clipboard: ClipboardList, calendar: CalendarCheck, truck: Truck };

export function MovingSteps({ phone }: { phone?: string }) {
  return (
    <section id="moving-steps" className="moving-steps" aria-labelledby="moving-steps-title">
      <ImageFill scene="finalcta" className="banner__bg" showLabel={false} showMotif={false} overlay />
      <div className="wrap">
        <Eyebrow center onDark>{movingSteps.eyebrow}</Eyebrow>
        <h2 id="moving-steps-title">{movingSteps.title}</h2>
        <p className="moving-steps__intro">{movingSteps.intro}</p>
        <ol className="moving-steps__list" role="list">
          {movingSteps.steps.map((step, index) => {
            const StepIcon = stepIcons[step.icon];
            return (
              <li key={step.icon}>
                <span className="moving-steps__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <StepIcon aria-hidden="true" size={32} />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            );
          })}
        </ol>
        <div className="moving-steps__actions">
          <Phone num={phone} sm dark analyticsLocation="moving_steps" />
          <Button variant="gold" href="#quote">{movingSteps.button}</Button>
        </div>
      </div>
    </section>
  );
}
