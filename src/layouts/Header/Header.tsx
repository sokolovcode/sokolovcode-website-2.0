import styles from "./Header.module.scss"
import Icon from "@/components/Icon/Icon.tsx";
import ActionButton from "@/components/ActionButton/ActionButton.tsx";
import clsx from "clsx";
import { useState } from "react";

type MenuState = 'horizontal' | 'collapsed' | 'vertical'

export default () => {
  const [menuState, setMenuState] = useState<MenuState>('horizontal')

  const menuItems = [
    {
      label: 'Главная',
      href: '#hero',
      iconName: 'home',
    },
    {
      label: 'Стек',
      href: '#stack',
      iconName: 'stack',
    },
    {
      label: 'Обо мне',
      href: '#about',
      iconName: 'about',
    },
    {
      label: 'Работы',
      href: '#portfolio',
      iconName: 'portfolio',
    },
    {
      label: 'Опыт работы',
      href: '#experience',
      iconName: 'experience',
    },
    {
      label: 'Контакты',
      href: '#footer',
      iconName: 'footer',
    },
  ]

  const onMenuToggle = () => {
    setMenuState((prevState) => {
      if (prevState === 'horizontal') return 'collapsed'
      if (prevState === 'collapsed') return 'vertical'
      return 'horizontal'
    })
  }

  return (
    <header
      className={clsx(styles.header, {
        [styles.isExpanded]: menuState === 'horizontal',
        [styles.isCollapsed]: menuState === 'collapsed',
        [styles.isVertical]: menuState === 'vertical',
      })}
    >
      <ActionButton
        onClick={onMenuToggle}
        isReset={menuState === 'vertical'}
      />
      <nav className={styles.menu}>
        <ul className={styles.list}>
          {menuItems.map(({ label, href, iconName }) => (
            <li key={iconName}>
              <a href={href} className={styles.link}>
                <span className={styles.label}>{label}</span>
                <Icon
                  className={styles.icon}
                  name={iconName}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}