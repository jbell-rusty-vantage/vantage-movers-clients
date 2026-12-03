import { movingFaq } from "@/content/moving-faq";

export function MovingFaq() {
  return (
    <section id="moving-faq" className="moving-faq" aria-labelledby="moving-faq-title">
      <div className="wrap">
        <header>
          <h2 id="moving-faq-title">{movingFaq.title}</h2>
          <p>{movingFaq.intro}</p>
        </header>
        {movingFaq.items.map(({ question, answer }) => (
          <details key={question} open>
            <summary>
              {question}
              <span className="moving-faq__indicator" aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
