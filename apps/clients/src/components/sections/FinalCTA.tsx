import { CallLink } from "@/components/ui/CallLink";

export function FinalCTA({ phone }: { phone?: string }) {
  return (
    <section className="close" aria-labelledby="close-title">
      <div className="wrap">
        <div className="close__panel">
          <h2 id="close-title">Ready to Make Your Move?</h2>
          <div className="close__actions">
            <a className="btn btn--primary" href="#quote">Get a Quote</a>
            <CallLink phone={phone} location="close" className="close__call" />
          </div>
        </div>
      </div>
    </section>
  );
}
