import styles from './ActionButton.module.scss'
import buttonStyles from '../Button/Button.module.scss'
import headerStyles from '@/layouts/Header/Header.module.scss'
import clsx from "clsx";
import Icon from "@/components/Icon/Icon.tsx";
import { useState } from "react";

type Props = {
  className?: string
  onClick?: () => void
  isReset?: boolean
}

export default ({ className, onClick, isReset = false }: Props) => {
  const [rotation, setRotation] = useState<number>(0)

  const handleClick = () => {
    setRotation((prevState) => (
      isReset ? 0 : (prevState + 90) % 360
    ))

    onClick?.()
  }

  return (
    <button
      className={clsx(className, {
        [buttonStyles.button]: true,
        [styles.actionButton]: true,
        // [styles.isActive]: isActive,
      })}
      onClick={handleClick}
    >
      <Icon
        className={clsx(headerStyles.icon, styles.icon)}
        style={{ rotate: `${rotation}deg` }}
        name='action-arrow'
      />
    </button>
  )
}