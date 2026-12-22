import Reveal from "@/components/Reveal";
import type { Profile } from "@/types/profile";
import styles from "./About.module.css";

interface AboutProps { profile: Profile; }

export default function About({ profile }: AboutProps) {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.shell}>
        <Reveal className={styles.layout}>
          <h2>About me</h2>
          <div className={styles.content}>
            <p>{profile.aboutShort}</p>
            <a href="#experience" className={styles.link}>My experience <span aria-hidden="true">↘</span></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
