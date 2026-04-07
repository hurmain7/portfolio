import { SectionHeader } from "@/components/utils/SectionHeader";
import { ExperienceItem } from "./ExperienceItem";

export const Experience = () => {
  return (
    <section className="section-wrapper" id="experience">
      <SectionHeader title="Experience" dir="l" />
      {experience.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  );
};

const experience = [
  {
    title: "Barqfleet Admin Web App",
    position: "Dev Ops Engineer",
    time: "March 2026 - Present",
    location: "Remote",
    description:
      "Deployed scalable, high-performance application using AWS S3 + Cloudfront via Terraform (IaC). Created separated github actions workflows for Infrastructure and web app",
    tech: [
      "React.js",
      "S3",
      "Cloudfront",
    ],
  },
  {
    title: "Naoo Mobile App",
    position: "Lead React Native Mobile Engineer",
    time: "May 2022 - Jan 2026",
    location: "Lahore, Pakistan",
    description:
      "Built the app using Ignite boilerplate and MobX, integrating AWS Cognito, Firebase, Sendbird SDK(chat), and Clevertap (analytics). Implemented users authentication via AWS Amplify as well as Social accounts Facebook, Google and Apple. Introduced push notifications service FCM in android and APNs in iOS platform. Launched marketing campagins and dynamic deep links via AppsFlyer plugin. ",
    tech: [
      "React Native",
      "Expo",
      "AWS Cognito",
      "AWS Amplify",
      "FCM & APNs",
      "Firebase",
      "DeepLinks",
      "Appsflyer",
      "Social Authentications ( Apple & Google )",
      "Google & Apple Custom Maps",
      "Sendbird Chat SDK"
    ],
  },
  {
    title: "ParknSleep Mobile App",
    position: "Lead React Native Mobile Engineer",
    time: "Oct 2023 - Aug 2025",
    location: "Lahore, Pakistan",
    description:
      "Tourist Parking Platform developed with React Native framework and architected with Redux, Stripe, Apple/Google Payments, and Google Maps.",
    tech: [
     "React Native",
      "Firebase",
      "Universal DeepLinks",
      "Social Authentications ( Facebook & Apple & Google )",
      "Google Map",
    ],
  },
  {
    title: "Translator Web App ( Prototype )",
    position: "Software Engineer",
    time: "Aug 2024 - Feb 2025",
    location: "Lahore, Pakistan",
    description:
      "Developed Node JS app to translate real time audio into multiple other languages via LLMs.",
    tech: [
"Node.JS",
"Open AI",
"Deepgram",
"DeepL",
"Elevenlabs"
    ],
  },
];

