import styles from './Carrousel.module.css'
import {useState, useMemo, useEffect} from 'react';

export default function Carrousel(){
    const [projects, setProjects] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)
    useEffect(() => {
        fetch('../src/data/projects.json')
        .then(r => r.json())
        .then(setProjects);
    }, [])

  const images = useMemo(() => import.meta.glob('../assets/**/*', { eager: true, query: '?url', import: 'default' }), []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projects.length -1 : prevIndex -1
    );
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === projects.length -1 ? 0 : prevIndex +1
    );
  }

  const currentProject = projects[currentIndex];  

  const src = images[`../assets/IMG/${currentProject?.image}`] ?? '';

  
  const Dots = ({ total, current, onSelect }) => {
    if (!total || total <= 1) return null;
    return (
      <div className={styles.dots} role="tablist" aria-label="Project indicators">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            className={i === current ? `${styles.dot} ${styles.active}` : styles.dot}
            onClick={() => onSelect(i)}
            aria-label={`Ir al proyecto ${i + 1}`}
            aria-current={i === current}
          />
        ))}
      </div>
    );
  };

  return (
    <div className={styles.carrousel}>
      <button onClick={goToPrevious}><svg width="81px" height="81px" viewBox="-4.5 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fill="#000000" transform="rotate(180)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>arrow_right [#336]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-305.000000, -6679.000000)" fill="#ffffff"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M249.365851,6538.70769 L249.365851,6538.70769 C249.770764,6539.09744 250.426289,6539.09744 250.830166,6538.70769 L259.393407,6530.44413 C260.202198,6529.66364 260.202198,6528.39747 259.393407,6527.61699 L250.768031,6519.29246 C250.367261,6518.90671 249.720021,6518.90172 249.314072,6519.28247 L249.314072,6519.28247 C248.899839,6519.67121 248.894661,6520.31179 249.302681,6520.70653 L257.196934,6528.32352 C257.601847,6528.71426 257.601847,6529.34685 257.196934,6529.73759 L249.365851,6537.29462 C248.960938,6537.68437 248.960938,6538.31795 249.365851,6538.70769" id="arrow_right-[#336]"> </path> </g> </g> </g> </g></svg></button>
      {currentProject &&(
        <div className={styles.carrouselItem}>
          <div className={styles.carrouselItemTitle}>
            <h1>{currentProject.title}</h1>
          </div>
          <div className={styles.carrouselDesc}>
            <h2>{currentProject.description}</h2>
            <div className={styles.carrouselImg}>
              {src && <img src={src} alt={currentProject.title} />}
            </div>
          </div>
          <a href={currentProject.link}>Check it out!</a>
            <Dots total={projects.length} current={currentIndex} onSelect={setCurrentIndex} />
        </div>
      )}
      <button onClick={goToNext}><svg width="81px" height="81px" viewBox="-4.5 0 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fill="#000000" transform="rotate(0)"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>arrow_right [#336]</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"> <g id="Dribbble-Light-Preview" transform="translate(-305.000000, -6679.000000)" fill="#ffffff"> <g id="icons" transform="translate(56.000000, 160.000000)"> <path d="M249.365851,6538.70769 L249.365851,6538.70769 C249.770764,6539.09744 250.426289,6539.09744 250.830166,6538.70769 L259.393407,6530.44413 C260.202198,6529.66364 260.202198,6528.39747 259.393407,6527.61699 L250.768031,6519.29246 C250.367261,6518.90671 249.720021,6518.90172 249.314072,6519.28247 L249.314072,6519.28247 C248.899839,6519.67121 248.894661,6520.31179 249.302681,6520.70653 L257.196934,6528.32352 C257.601847,6528.71426 257.601847,6529.34685 257.196934,6529.73759 L249.365851,6537.29462 C248.960938,6537.68437 248.960938,6538.31795 249.365851,6538.70769" id="arrow_right-[#336]"> </path> </g> </g> </g> </g></svg></button>
    </div>
  );
}