export interface FaqItem {
  question: string;
  answer: string;
}

/** Common Bitcoin questions and criticisms, shown on /research and published in llms-full.txt. */
export const faqData: FaqItem[] = [
  {
    question: 'Is Bitcoin a Ponzi?',
    answer:
      "A Ponzi scheme is an investment fraud where returns to earlier participants come from funds contributed by newer investors, not from legitimate profits. Such schemes promise high, consistent returns and collapse when recruitment slows. Bitcoin doesn't fit this model: it has no central operator and no one promising guaranteed payouts. The network is decentralised and transparent, operating regardless of who joins or leaves. All transactions are visible on a public ledger and there's no hidden flow of funds or reliance on constant recruitment. Even when the price crashes or large holders sell, the system continues functioning—unlike a Ponzi, which fails when new money dries up.",
  },
  {
    question: 'What Is Bitcoin Backed By?',
    answer:
      'In traditional finance, a currency is "backed" when it can be redeemed for something else (such as gold or a government promise). Bitcoin offers no such IOU: it\'s not redeemable for a fixed commodity or guaranteed by a central authority. Instead, its value arises from its core design: Scarcity and supply cap (only 21 million bitcoins will ever exist; this algorithmic scarcity is auditable and cannot be inflated); Cryptography and proof-of-work (strong cryptography and an energy-based consensus mechanism secure the network; manipulating transactions would cost more than any potential reward); Decentralised consensus (tens of thousands of independent nodes enforce the same rulebook, preventing any single actor from changing the protocol); Global network effects (the more people who use and accept Bitcoin, the more useful and thus valuable it becomes); Trust and utility (people attribute value to Bitcoin because it enables censorship-resistant, cross-border transfers and acts as a digital store of value). Because of these factors, Bitcoin\'s purchasing power comes from its technological properties, scarcity and broad acceptance rather than from any physical backing.',
  },
  {
    question: 'What does "hard money" mean?',
    answer:
      '"Hard" doesn\'t describe something physical; it refers to how hard it is to create more. Gold is "hard" because it\'s difficult to mine, whereas most government currencies are "soft" because they can be printed easily. Bitcoin is considered hard because its supply is fixed by code.',
  },
  {
    question:
      "If Bitcoin became widely used, wouldn't deflation cause problems? Don't economies need inflation?",
    answer:
      'Many fear a non-inflating currency would stop growth, but history shows that falling prices don\'t automatically halt economic expansion—U.S. prices fell for decades after the Civil War while growth continued. Under a sound-money system like gold (or Bitcoin), prices are free to fluctuate and send accurate signals about resource allocation, whereas artificially targeting inflation can distort those signals and inflate bubbles. Persistent currency expansion also helps prop up unproductive "zombie" firms.',
  },
  {
    question:
      'Bitcoin has no "intrinsic value" — how can it be worth anything?',
    answer:
      "Fiat money has no intrinsic value either; its worth comes from trust and acceptance. Bitcoin derives value from scarcity and network adoption, similar to gold. Traditional cash-flow models don't apply to Bitcoin, because it isn't a business generating income—it's valued for its monetary properties (scarcity, portability, divisibility) rather than for dividends.",
  },
  {
    question: 'How is Bitcoin treated under Australian regulation?',
    answer:
      'In Australia, Bitcoin is treated more like a capital asset (akin to property) rather than a traditional financial product. Other digital tokens may be handled differently. Financial products tied to Bitcoin (like ETFs) exist, each with trade-offs around custody, convenience and fees.',
  },
  {
    question: "Doesn't Bitcoin's energy use harm the environment?",
    answer:
      'Bitcoin mining consumes energy, but an increasing share comes from renewable sources. Mining can capture wasted methane and provide flexible demand that helps stabilise grids. Its energy footprint makes more sense viewed in context alongside the energy use of banking, gold mining, and other systems it might replace.',
  },
  {
    question: "Isn't Bitcoin mainly used for crime?",
    answer:
      "Illicit activity accounts for a small fraction of Bitcoin transactions, far below the rates seen in traditional finance. Bitcoin's public ledger makes it less attractive for criminals than physical cash, since every transaction leaves a trace.",
  },
  {
    question: 'What about transaction speed and scalability?',
    answer:
      "Bitcoin's base layer prioritises security and decentralisation over instant payments, with final settlement in about ten minutes. Higher layers (already in use) allow near-instant, low-cost transactions. For its main role as a store of value, base-layer speed is adequate; layered protocols handle day-to-day payments.",
  },
  {
    question: 'Can governments simply ban Bitcoin?',
    answer:
      'Blanket bans are rare and tend to push use underground without disabling the network. Bitcoin is a decentralised protocol operating globally; even if one jurisdiction restricts on-ramps, the network persists worldwide.',
  },
  {
    question: 'Could quantum computers break Bitcoin?',
    answer:
      'Quantum computing poses a future risk to current cryptography, but large-scale quantum attacks are still years away. Some addresses and keys would be more exposed than others, but the community has stronger cryptographic tools ready to adopt. Coordination, not the technology itself, is the main challenge when migrating to quantum-resistant signatures.',
  },
  {
    question: 'Can Bitcoin be hacked or "broken"?',
    answer:
      "Bitcoin's design emphasises decentralisation and cryptographic security. Most successful attacks exploit users (phishing, poor key management, scams) or third-party custodians—not the protocol itself. Secure key practices and using reputable services mitigate most real-world risks.",
  },
];
