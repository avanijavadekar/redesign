import { motion } from 'motion/react'
import styles from './Button.module.css'

export default function Button({ children, variant = 'solid', ...props }) {
  return (
    <motion.button
      type="button"
      className={`${styles.button} ${styles[variant]}`}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
