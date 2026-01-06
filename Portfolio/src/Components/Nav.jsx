import styles from  './Nav.module.css'

export default function Nav(){
    return(
        <div className={styles.Nav}>
            <div className={styles.title}>
                <h1>Jorge Alvarado</h1>
            </div>
            <div className={styles.infoLink}>
                <a href='https://jorgealvaradosite.netlify.app'>Get to know me!</a>
            </div>
        </div>
    )
}