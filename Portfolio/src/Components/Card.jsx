import {useRef} from "react";
import styles from "./Card.module.css";
import profileImg from "../assets/IMG/MeBack.png";

export default function Card() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.setProperty("--rotateX", `${-rotateX}deg`);
    card.style.setProperty("--rotateY", `${rotateY}deg`);

    card.style.setProperty("--mouseX", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--mouseY", `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    card.style.setProperty("--rotateX", `0deg`);
    card.style.setProperty("--rotateY", `0deg`);
  };

  return (
    <div className={styles.Card}>
      <div className={styles.cardTitle}>
        <h2>Jorge Alvarado</h2>
      </div>
      <div className={styles.cardContent}>
        <h3>IT Coordinator and Systems Manager</h3>
        <span>Web Developing</span>
      </div>
      <div className={styles.imgContainer}>
        <img src={profileImg} alt="" />
      </div>
      <div className={styles.overlay} 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}></div>
    </div>
  );
}
