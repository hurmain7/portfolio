import { SectionHeader } from "@/components/utils/SectionHeader";
import { Project } from "./Project";
import styles from "./projects.module.scss";

export const Projects = () => {
  return (
    <section className="section-wrapper" id="projects">
      <SectionHeader title="Projects" dir="r" />

      <div className={styles.projects}>
        {projects.map((project) => {
          return <Project key={project.title} {...project} />;
        })}
      </div>
    </section>
  );
};

const projects = [
  {
    title: "Barqfleet Admin Web App",
    imgSrc: "/project-imgs/barqadmin.png", // Update with actual path to your app screenshot
    projectLink:
      "https://web.barqfleet.com/",
    tech: [
      "React",
      "AWS",
      "S3",
      "Cloudfront",
      "Terraform (IaC)"
    ],
    description:
      "Barq is the leading company in providing bullet delivery services, setting higher standards for speed, reliability, and customer satisfaction in the logistics industry",
    modalContent: (
      <>
        <p>
          Architectured and Deployed the app on AWS S3 + Cloudfront via Terraform (IaC) with two separate github actions workflows for 
          infrastructure and react app.
        </p>
        {/* <p>
          Developed a component library with RTL and multilingual support using
          styled-components. Integrated Firebase for crash analytics and push
          notifications, and set up Microsoft App Center for CI/CD and crash
          reporting.
        </p>
        <p>
          <br />
          - Custom component library with internationalization (i18n)
          <br />
          - Secure order management with API middleware
          <br />
          - Firebase + Sentry for logging and crash handling
          <br />
          - Automated builds and deployments via App Center
        </p> */}
      </>
    ),
  },
  {
    title: "Naoo Mobile App",
    imgSrc: "/project-imgs/naoo.png", // Update with actual path to your app screenshot
    projectLink: "https://play.google.com/store/apps/details?id=com.naoo.app&hl=en",
    projectLink2: "https://apps.apple.com/us/app/naoo-meet-connect-share/id1444321420",
    isMobileApp:true,
    tech: [
      "React Native",
      "Expo",
      "AWS Cognito",
      "MobX",
      "Firebase",
      "Sendbird Chat",
      "FCM & APNs",
      "Deep Links",
    ],
    description:
      ` Naoo.
          social media as it should be 
          A platform that focuses on community and creativity. Join in and experience what a community can really mean.`,
    modalContent: (
      <>
        <p>
          Built the android/iOS apps from scratch using React Native cross platform mobile application framework. 
          with Ignite boilerplate and MobX, integrating AWS Cognito, Firebase, Sendbird SDK(chat), and Clevertap (analytics). 
        </p>

        <p>
          <br />
          - Implemented users authentication via AWS Amplify as well as Social accounts Facebook, Google and Apple.
          <br />
          - Launched marketing campagins and dynamic deep links via AppsFlyer plugin. 
          <br />
          - Introduced push notifications service FCM in android and APNs in iOS platform.
        </p>
      </>
    ),
  },
];

