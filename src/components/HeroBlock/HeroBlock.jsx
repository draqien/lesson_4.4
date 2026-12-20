import classes from './HeroBlock.module.css'
import { Button } from '../index.js'

export const HeroBlock = () => {
    return (
        <section className={classes.hero_block}>
            <div className={classes.hero_block__container}>
                <div className={classes.hero_block__content}>
                    <span className={classes.hero_block__badge}>Агентство недвижимости</span>

                    <h1 className={classes.hero_block__title}>
                        Найдите дом, в который <span>хочется возвращаться</span>
                    </h1>

                    <p className={classes.hero_block__text}>
                        Квартиры, дома и апартаменты с проверенными документами.
                        Подберём варианты под ваш бюджет и ритм жизни.
                    </p>

                    <form className={classes.hero_block__search}>
                        <label className={classes.hero_block__field}>
                            <span>Тип жилья</span>
                            <select defaultValue='flat'>
                                <option value='flat'>Квартира</option>
                                <option value='house'>Дом</option>
                                <option value='apartment'>Апартаменты</option>
                            </select>
                        </label>

                        <label className={classes.hero_block__field}>
                            <span>Район</span>
                            <input type='text' placeholder='Например, Центр' />
                        </label>

                        <label className={classes.hero_block__field}>
                            <span>Бюджет до</span>
                            <input type='text' inputMode='numeric' placeholder='$ 150 000' />
                        </label>

                        <Button text='Найти'/>
                    </form>

                    <ul className={classes.hero_block__stats}>
                        <li><strong>1 200+</strong><span>объектов в базе</span></li>
                        <li><strong>850</strong><span>счастливых семей</span></li>
                        <li><strong>10 лет</strong><span>на рынке</span></li>
                    </ul>
                </div>

                <div className={classes.hero_block__visual}>
                    <svg className={classes.hero_block__house} viewBox='0 0 400 320' aria-hidden='true'>
                        <circle cx='320' cy='70' r='34' fill='#ffd58a' />
                        <rect x='40' y='150' width='110' height='130' rx='6' fill='#2f6f5e' />
                        <rect x='60' y='170' width='28' height='28' rx='3' fill='#cfe8df' />
                        <rect x='102' y='170' width='28' height='28' rx='3' fill='#cfe8df' />
                        <rect x='60' y='216' width='28' height='28' rx='3' fill='#cfe8df' />
                        <rect x='102' y='216' width='28' height='28' rx='3' fill='#ffd58a' />
                        <rect x='160' y='140' width='190' height='140' rx='6' fill='#fffaf2' />
                        <path d='M145 150 L255 65 L365 150 Z' fill='#e2704a' />
                        <rect x='232' y='205' width='46' height='75' rx='4' fill='#17352d' />
                        <circle cx='268' cy='244' r='3' fill='#ffd58a' />
                        <rect x='180' y='175' width='36' height='36' rx='4' fill='#ffd58a' />
                        <rect x='294' y='175' width='36' height='36' rx='4' fill='#ffd58a' />
                        <circle cx='368' cy='238' r='24' fill='#4f9a7f' />
                        <rect x='365' y='250' width='6' height='30' fill='#17352d' />
                        <rect x='20' y='278' width='370' height='8' rx='4' fill='#17352d' />
                    </svg>

                    <article className={classes.hero_block__card}>
                        <span className={classes.hero_block__tag}>Новинка</span>
                        <h3>Дом с садом</h3>
                        <p>4 комнаты · 160 м² · гараж</p>
                        <strong>$ 185 000</strong>
                    </article>
                </div>
            </div>
        </section>
    )
}