import classes from './Footer.module.css'

export const Footer = () => {
    return (
        <footer className={classes.footer} id='contacts'>
            <div className={classes.footer__container}>
                <div className={classes.footer__grid}>
                    <div>
                        <a className={classes.footer__logo} href='#'>Уютный дом</a>
                        <p>Помогаем найти жильё, в которое хочется возвращаться.</p>
                    </div>

                    <nav className={classes.footer__column} aria-label='Меню в подвале'>
                        <h3>Разделы</h3>
                        <a href='#catalog'>Каталог</a>
                        <a href='#services'>Услуги</a>
                        <a href='#about'>О нас</a>
                    </nav>

                    <address className={classes.footer__column}>
                        <h3>Контакты</h3>
                        <a href='tel:+996220686250'>+996 220 686 250</a>
                        <a href='mailto:info@example.com'>info@example.com</a>
                        <span>г. Бишкек, ул. Примерная, 1</span>
                    </address>

                    <div className={classes.footer__column}>
                        <h3>Время работы</h3>
                        <span>Пн–Пт: 9:00–18:00</span>
                        <span>Сб: 10:00–15:00</span>
                        <span>Вс: выходной</span>
                    </div>
                </div>

                <p className={classes.footer__copy}>© 2026 «Уютный дом». Все права защищены.</p>
            </div>
        </footer>
    )
}