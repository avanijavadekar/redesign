import Art from '../components/Art.jsx'
import styles from './Placeholder.module.css'

export default function Placeholder({ feature }) {
  return (
    <div className={styles.wrap}>
      <Art scene="orbit" className={styles.art} />
      <p className={styles.num}>Feature {feature.num}</p>
      <h3 className={styles.name}>{feature.name}</h3>
      <p className={styles.text}>This screen is built in the next batch.</p>
    </div>
  )
}