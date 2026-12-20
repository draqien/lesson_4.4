import classes from './Header.module.css'
import { Button, Modal } from '../index.js'
import { useState } from 'react'

export const Header = () => {
    const [open, setOpen] = useState(false)

    const openModal = () => {
        setOpen(true)
    }

    const closeModal = () => {
        setOpen(false)
    }

    const links = [
        {
            text: 'Каталог',
            href: '#catalog'
        },
        {
            text: 'Услуги',
            href: '#services'
        },
        {
            text: 'О нас',
            href: '#about'
        },
        {
            text: 'Контакты',
            href: '#contacts'
        }
    ]

    return (
        <header className={classes.header}>
            <div className={classes.header__container}>
                <a className={classes.header__logo} href='#'>
                    <svg viewBox='0 0 32 32' width='32' height='32' aria-hidden='true'>
                        <rect width='32' height='32' rx='9' fill='#2f6f5e' />
                        <path d='M7 16 L16 8 L25 16 V24 H19 V18 H13 V24 H7 Z' fill='#fffaf2' />
                    </svg>
                    <span>Уютный дом</span>
                </a>

                <nav className={classes.header__nav} aria-label='Основное меню'>
                    {
                        links.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                            >
                                {link.text}
                            </a>
                        ))
                    }
                </nav>

                <Button text='Оставить заявку' onClick={openModal} />
            </div>

            <Modal isOpen={open} title='Оставьте заявку' onClose={closeModal}>
                <form className={classes.form} onSubmit={(e) => e.preventDefault()}>
                    <p className={classes.form__lead}>
                        Расскажите, какое жильё вы ищете, и мы свяжемся с вами в течение рабочего дня.
                    </p>

                    <div className={classes.form__row}>
                        <label className={classes.form__field}>
                            <span>Имя</span>
                            <input type='text' name='name' placeholder='Как к вам обращаться' autoComplete='name' />
                        </label>

                        <label className={classes.form__field}>
                            <span>Телефон</span>
                            <input type='tel' name='phone' placeholder='+996 000 000 000' autoComplete='tel' />
                        </label>
                    </div>

                    <label className={classes.form__field}>
                        <span>Что ищете</span>
                        <select name='type' defaultValue='flat'>
                            <option value='flat'>Квартиру</option>
                            <option value='house'>Дом</option>
                            <option value='apartment'>Апартаменты</option>
                        </select>
                    </label>

                    <label className={classes.form__field}>
                        <span>Комментарий</span>
                        <textarea name='comment' rows='3' placeholder='Бюджет, район, пожелания' />
                    </label>

                    <button type='submit' className={classes.form__submit}>Отправить заявку</button>

                    <small className={classes.form__note}>
                        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
                    </small>
                </form>
            </Modal>
        </header>
    )
}