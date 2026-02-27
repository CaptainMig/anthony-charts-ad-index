// app/methodology/page.tsx
import Link from 'next/link'

export default function Methodology() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--ink)' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
        <div className="max-w-3xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/">
            <span className="font-display font-black" style={{ color: 'var(--gold)' }}>ANTHONY CHARTS</span>
          </Link>
          <span className="font-mono text-xs uppercase" style={{ color: 'var(--mist)' }}>
            Methodology v1.0.0
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl font-black mb-4" style={{ color: 'var(--paper)' }}>
          How We Rank Ads
        </h1>
        <p className="font-body text-lg mb-12" style={{ color: 'var(--mist)' }}>
          The Anthony Charts Ad Index is a composite ranking of U.S. advertising across all media channels.
          Every ad receives two scores: a Performance Score and a Goodness Index.
          These scores are independent. An ad can score 95 on performance and 12 on goodness.
          That tension is the point.
        </p>

        <hr className="rule-gold mb-12" />

        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: 'var(--gold)' }}>
            Performance Score
          </h2>
          <p className="font-body mb-6" style={{ color: 'var(--mist)' }}>
            The Performance Score is a weighted composite of four pillars, each scored 0–100 and normalized
            within channel cohorts. Spend is used as a normalizer — not a signal. Big budgets cannot buy a
            high Performance Score.
          </p>

          <div className="space-y-6">
            {[
              {
                weight: '30%',
                label: 'Outcomes',
                desc: 'Attributable conversions, brand lift percentage, search lift, and site traffic deltas. Scored in tiers by data quality: Tier 1 (direct attribution) scores highest, Tier 3 (engagement-only proxies) scores lowest. All outcome scores are log-scaled by spend estimate to produce a "impact per dollar" value.',
              },
              {
                weight: '25%',
                label: 'Creative Quality',
                desc: 'Predictive creative effectiveness scores (normed against category benchmarks), attention metrics, completion rates, and skip rates. Where predictive testing data is unavailable, observed signals carry full weight.',
              },
              {
                weight: '25%',
                label: 'Cultural Energy',
                desc: 'Mention velocity over 6h/24h/72h windows (recency-weighted), earned vs. paid reach ratio (with organic dominance bonus when earned exceeds 2x paid), remix and duet counts on social platforms, news editorial pickup volume, and search volume spikes.',
              },
              {
                weight: '20%',
                label: 'Reception',
                desc: 'Net sentiment score, emotion classification vector (joy and surprise add; anger, disgust, and fear subtract), and brand safety signals. Controversy flags apply a multiplier penalty of 0.5–0.8 depending on severity.',
              },
            ].map(pillar => (
              <div
                key={pillar.label}
                className="rounded-lg px-6 py-5"
                style={{ background: 'var(--surface-2)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="font-mono text-lg font-bold shrink-0"
                    style={{ color: 'var(--gold)', minWidth: 48 }}
                  >
                    {pillar.weight}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--paper)' }}>
                      {pillar.label}
                    </h3>
                    <p className="font-body text-sm" style={{ color: 'var(--mist)', lineHeight: 1.7 }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="rule-gold mb-12" />

        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: '#4ADE80' }}>
            Goodness Index
          </h2>
          <div
            className="rounded-lg px-6 py-5 mb-8"
            style={{ background: 'rgba(74,222,128,0.04)', border: '1px solid rgba(74,222,128,0.12)' }}
          >
            <p className="font-body font-semibold" style={{ color: 'var(--paper)' }}>
              The Goodness Index is editorially maintained. Brands cannot pay to improve their Goodness Score.
              The criteria below are published, versioned, and applied consistently.
            </p>
          </div>

          <p className="font-body mb-6" style={{ color: 'var(--mist)' }}>
            The Goodness Index runs parallel to the Performance Score — never inside it. An ad can be
            #1 on performance and near-zero on goodness. That combination earns the "Effective But…" quadrant
            designation — which we consider one of the most important signals in the index.
          </p>

          <div className="space-y-6">
            {[
              {
                weight: '30%',
                label: 'Truthfulness',
                desc: 'Are the claims in the ad verifiable? Have any claims been flagged by fact-checkers, regulators (FTC, CFPB, FDA), or community review? Ads with active regulatory actions receive significant penalties.',
              },
              {
                weight: '25%',
                label: 'Product Impact',
                desc: 'Is the underlying product or service net-positive for people? We pre-classify products by category using a published rubric. Predatory financial products, ultra-processed food targeting children, and other documented harm categories score lower. This is not a boycott list — it is a documented, consistent scoring rubric.',
              },
              {
                weight: '25%',
                label: 'Emotional Integrity',
                desc: 'Does the ad use emotion to inform and connect — or to manipulate? We look for manufactured urgency, shame tactics, fear exploitation, and dishonest social proof. Ads that create genuine emotional resonance without manufactured pressure score high.',
              },
              {
                weight: '20%',
                label: 'Brand Accountability',
                desc: 'Does the brand behind the ad demonstrate accountability? We look at ESG disclosures, significant labor or environmental litigation, and the gap between stated values and documented actions. We distinguish between verifiable accountability signals and greenwashing.',
              },
            ].map(pillar => (
              <div
                key={pillar.label}
                className="rounded-lg px-6 py-5"
                style={{ background: 'var(--surface-2)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="font-mono text-lg font-bold shrink-0"
                    style={{ color: '#4ADE80', minWidth: 48 }}
                  >
                    {pillar.weight}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--paper)' }}>
                      {pillar.label}
                    </h3>
                    <p className="font-body text-sm" style={{ color: 'var(--mist)', lineHeight: 1.7 }}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="rule-gold mb-12" />

        <section className="mb-16">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: 'var(--paper)' }}>
            The Quadrant System
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { q: 'Gold Standard', color: '#C9A84C', desc: 'High Performance + High Goodness. These ads earn their success.' },
              { q: 'Hidden Gem', color: '#7EC8A4', desc: 'Low Performance + High Goodness. Often under-funded campaigns doing the right thing.' },
              { q: 'Effective But…', color: '#E8A96A', desc: 'High Performance + Low Goodness. These ads work. We question whether they should.' },
              { q: 'The Gutter', color: '#8899AA', desc: 'Low Performance + Low Goodness. Neither effective nor good.' },
            ].map(item => (
              <div
                key={item.q}
                className="rounded-lg px-5 py-5"
                style={{ background: 'var(--surface-2)', border: `1px solid ${item.color}25` }}
              >
                <p className="font-display font-bold mb-2" style={{ color: item.color }}>{item.q}</p>
                <p className="font-body text-sm" style={{ color: 'var(--mist)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="rule-gold mb-12" />

        <section>
          <h2 className="font-display text-2xl font-bold mb-4" style={{ color: 'var(--paper)' }}>
            Data Coverage & Confidence
          </h2>
          <p className="font-body" style={{ color: 'var(--mist)', lineHeight: 1.8 }}>
            Every ranked ad displays a Data Coverage percentage alongside its scores. This is our honesty field.
            A coverage score near 100% means we have direct attribution data, creative testing scores, rich social signals,
            and sentiment data. A low coverage score means the ranking is based primarily on proxies and engagement signals.
            We display this prominently so you always know how much to trust the number.
          </p>
          <p className="font-body mt-4" style={{ color: 'var(--mist)', lineHeight: 1.8 }}>
            Real-time "outcomes" data is a misnomer in the industry. We do not pretend otherwise.
            Most outcome signals are near-real-time at best, and conversion windows mean final attribution
            may take days. Our index is refreshed continuously, and score histories reflect how rankings
            evolve as more data becomes available.
          </p>
        </section>
      </div>
    </div>
  )
}
