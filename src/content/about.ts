import type { Seo } from "@/content/types";

export const aboutPage: {
  seo: Seo;
  hero: { title: string; description: string; images?: string[] };
  founder: { name: string; role: string; bio: string[]; bioHtml?: string; image?: string };
  team: {
    title: string;
    description?: string;
    foundersSectionTitle?: string;
    membersSectionTitle?: string;
    members: {
      name: string;
      role: string;
      description?: string[];
      image?: string;
      bioHtml?: string;
    }[];
  };
  faq: { title: string; items: { question: string; answer: string }[] };
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | About Us - Empower, Innovate, Excel",
    description:
      "At Scholarly Impact Consulting Co., we empower organizations to innovate and excel. As a trusted partner, we deliver data-driven solutions and expert guidance to drive organizational growth.",
  },
  hero: {
    title: "We build. We lead. We deliver.",
    description:
      "Our mission is to be a trusted partner, delivering data-driven and innovative solutions and providing strategic, expert guidance that drives organisational growth.",
    images: ["/images/about/hero-1.webp", "/images/about/hero-2.webp"],
  },
  founder: {
    name: "Dr. Blenn B. Nimer",
    role: "Founder & Managing Partner",
    bio: [
      "Dr. Nimer holds a PhD in Organisational Studies and a PhD in Development Research & Administration, both with Academic Excellence Awards; a Doctor of Business Management (Cum Laude); a Master of Business Administration; and a Bachelor of Arts in Political Science (Magna Cum Laude).",
      "His experience includes roles as Director for Research, Planning, Innovation, and Development and Editor-in-Chief. His expertise spans organisational development, research methodologies, and strategic planning, including consultancy work with national government agencies, local governments, and private companies.",
      "An internationally recognised scholar and review-committee member, Dr. Nimer has presented research at international conferences and authored copyrighted works and books. He leads Scholarly with a commitment to excellence, innovation, and transformative consulting that helps clients achieve their highest potential.",
    ],
    bioHtml:
      "<p>Dr. Nimer is an internationally recognised scholar, experienced consultant, and author.</p><p>He leads Scholarly with a commitment to excellence, innovation, and transformative consulting.</p>",
    image: "/images/team/nimer.webp",
  },
  team: {
    title: "Our Team",
    description:
      "Scholarly is led by experienced professionals with expertise across operations, finance, human resources, and technology.",
    members: [
      {
        name: "Lovely Joy E. Agudera, CPA, MBA",
        role: "Partner & Head of Operations",
        description: [
          "Lovely Joy E. Agudera, CPA, MBA, is a results-oriented finance professional committed to excellence. Her career foundation includes rigorous auditing at an accounting firm, where she mastered financial reporting and risk assessment. Her outstanding performance as an Administrative Officer II at the Department of Education showcased her ability to effectively manage complex financial and administrative tasks.",
          "As a Partner and the Head of Operations, she now leads strategic initiatives, driving growth and efficiency. She further extends her expertise as a Senior Financial and Accounting Consultant, providing expert advice on policy development and financial planning. Her dedication to financial transparency and best practices, coupled with her MBA credentials, positions her as a trusted leader in the industry.",
        ],
        image: "/images/team/agudera.webp",
      },
      {
        name: "Daryn Mark D. Bonggo, MBA",
        role: "Partner & Head of Finance",
        description: [
          "Daryn Mark D. Bonggo, MBA, is a results-driven finance professional passionate about optimizing financial performance and mitigating risk. Since 2018, he has been instrumental in enhancing banking operations and financial management, leading Current Account portfolios to achieve exceptional compliance and performance.",
          "Beyond his banking role, as a Partner and the Head of Finance, he provides strategic financial consulting, empowering businesses to improve cash flow, ensure regulatory compliance, and achieve sustainable growth.",
        ],
        image: "/images/team/bonggo.webp",
      },
      {
        name: "Nikki L. Nullada, MBA, CHRA",
        role: "Senior HR Consultant",
        description: [
          "Nikki L. Nullada, MBA, CHRA, is a results-driven professional specializing in corporate compliance and human resources. Her comprehensive experience gained over five years in an accounting firm spans regulatory compliance, HR management, and operational efficiency.",
          "As a Senior HR Consultant, she leverages this expertise to provide strategic guidance on people management, organizational policy, and tax compliance, directly impacting clients' success. Her commitment to continuous improvement and passion for empowering businesses through sustainable strategies ensures long-term operational excellence and compliance.",
        ],
        image: "/images/team/nullada.webp",
      },
      {
        name: "Charles Andrew P. Barsubia",
        role: "Full-Stack Developer",
        description: [
          "Charles Andrew P. Barsubia is a full-stack innovator bridging the gap between cutting-edge technology and user-centric design. With a Computer Science degree and hands-on industry experience, Charles now spearheads software development, driving projects forward by integrating AI for intelligent solutions.",
          "His passion for crafting seamless, intuitive experiences fuels his commitment to continuous learning and pushing the boundaries of what's possible.",
        ],
        image: "/images/team/barsubia.webp",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What kinds of organizations do you work with?",
        answer:
          "We work with businesses across technology, finance, healthcare, retail, and more. Our adaptable, data-driven approach is tailored to each sector's unique needs.",
      },
      {
        question: "How does your consulting process work?",
        answer:
          "We begin with a comprehensive analysis of your business challenges and goals, then develop tailored strategies, implement data-driven solutions, and provide ongoing support for measurable success.",
      },
      {
        question: "Can small businesses benefit from your services?",
        answer:
          "Absolutely. We offer customised solutions for businesses of all sizes, helping startups and small enterprises optimise operations, improve decision-making, and scale effectively.",
      },
      {
        question: "What services do you offer?",
        answer:
          "Our services cover business and management consulting, research administration, professional development, accounting and auditing, and IT solutions.",
      },
    ],
  },
};
