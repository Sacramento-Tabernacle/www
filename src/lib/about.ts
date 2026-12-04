export type CoreValueItem = {
  label: string;
  description: string;
  scripture: string;
};

export type CoreValue = {
  number: string;
  id: string;
  title: string;
  tagline: string;
  summary: string;
  items: CoreValueItem[];
};

export const coreValues: CoreValue[] = [
  {
    number: "01",
    id: "pursue-god",
    title: "Pursue God",
    tagline: "The hunger that starts the journey.",
    summary:
      "We pursue God by seeking His presence and aligning our lives with His truth.",
    items: [
      {
        label: "Read His Word",
        description: "We grow through disciplined engagement with Scripture.",
        scripture: "2 Timothy 3:16–17",
      },
      {
        label: "Pray Continually",
        description: "We cultivate a life of prayer and communication with God.",
        scripture: "1 Thessalonians 5:17",
      },
      {
        label: "Worship Fully",
        description: "We honor God with wholehearted worship and devotion.",
        scripture: "Psalm 95:6",
      },
    ],
  },
  {
    number: "02",
    id: "love-like-jesus",
    title: "Love Like Jesus",
    tagline: "The posture that shapes the journey.",
    summary:
      "We love others the way Jesus loved — with compassion, empathy, and the good news of the gospel.",
    items: [
      {
        label: "Share the Gospel",
        description: "We love people by pointing them to the hope found in Jesus.",
        scripture: "Matthew 28:19",
      },
      {
        label: "Practice Empathy",
        description:
          "Like Jesus with Mary and Martha, we enter into the pain and struggles of others with compassion.",
        scripture: "John 11:35",
      },
      {
        label: "See People Rightly",
        description:
          "We love the way Jesus loved — seeing people not for who they are but for who they are becoming.",
        scripture: "John 4:1–26",
      },
    ],
  },
  {
    number: "03",
    id: "sacrifice-for-purpose",
    title: "Sacrifice for Purpose",
    tagline: "The cost that completes the journey.",
    summary:
      "God placed specific purpose inside every person — and unlocking it always costs something. We sacrifice comfort, convenience, and self-reliance to step fully into who God created us to become.",
    items: [
      {
        label: "Surrender to Become",
        description:
          "We cannot become who God created us to be while holding onto who we used to be.",
        scripture: "John 12:24–25",
      },
      {
        label: "Use Your Gifts",
        description: "We serve with the abilities God has uniquely placed in us.",
        scripture: "1 Peter 4:10",
      },
      {
        label: "Run Your Race",
        description:
          "We pursue the specific assignment God has written for our lives with endurance and focus.",
        scripture: "Hebrews 12:1",
      },
    ],
  },
];
