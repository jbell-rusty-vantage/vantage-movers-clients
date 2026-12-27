import { CallLink } from "@/components/ui/CallLink";
import { Button } from "@/components/ui/Button";

export function FinalCTA({ phone }: { phone?: string }) {
  return (
    <section className="close" aria-labelledby="close-title">
      <div className="wrap">
        <div className="close__panel">
          <h2 id="close-title">Ready to Make Your Move?</h2>
          <div className="close__actions">
            <Button className="btn--primary" href="#quote">Get a Quote</Button>
            <CallLink phone={phone} location="close" className="close__call" />
          </div>
        </div>
      </div>
    </section>
  );
}
