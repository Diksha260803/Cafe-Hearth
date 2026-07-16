import { cafeInfo } from "../../../data/cafeInfo"
import styles from "./OpeningHours.module.css"

function OpeningHours() {
  return (
    <div className={styles.hours}>
      {cafeInfo.openingHours.map((item) => (
        <div className={styles.row} key={item.day}>
          <span>{item.day}</span>
          <strong>{item.hours}</strong>
        </div>
      ))}
    </div>
  )
}

export default OpeningHours
