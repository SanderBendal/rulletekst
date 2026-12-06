import styles from './Dice.module.css'

const PIP_POSITIONS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
}

type DiceProps = {
  value: number
}

export default function Dice({ value }: DiceProps) {
  const pips = PIP_POSITIONS[value] ?? []

  return (
    <div className={styles.dice} role="img" aria-label={`Terningkast ${value}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={pips.includes(i) ? styles.pip : undefined} />
      ))}
    </div>
  )
}
