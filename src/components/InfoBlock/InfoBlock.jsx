import classes from './InfoBlock.module.css'
import { EmptyState, Card } from '../index.js'

export const InfoBlock = () => {

    const cardsInfo = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1766321258844-6541b34b2940?auto=format&fit=crop&q=70&w=800&h=500',
            title: 'Квартира в центре',
            subtitle: '2 комнаты · 64 м² · 7 этаж',
            price: '$ 92 000'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?auto=format&fit=crop&q=70&w=800&h=500',
            title: 'Дом с садом',
            subtitle: '4 комнаты · 160 м² · гараж',
            price: '$ 185 000'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1727816394573-4760aebb0ee9?auto=format&fit=crop&q=70&w=800&h=500',
            title: 'Апартаменты с видом',
            subtitle: '1 комната · 48 м² · терраса',
            price: '$ 74 000'
        }
    ]

    return (
        <div className={classes.info_block}>
            <section className={classes.info_block__section} id='catalog'>
                <span className={classes.info_block__label}>Каталог</span>
                <h2 className={classes.info_block__title}>Популярные предложения</h2>

                {cardsInfo.length > 0 ? 
                    <div className={classes.info_block__grid}>
                        {cardsInfo.map((card) => (
                            <Card card={card} key={card.id} />
                        ))}
                    </div>
                 : <EmptyState
                        icon='🔍'
                        title='Объекты не найдены'
                        text='Сейчас в каталоге нет предложений. Оставьте заявку, и мы подберём жильё под ваш запрос.'
                    />
                }
            </section>

            <section className={classes.info_block__section} id='services'>
                <span className={classes.info_block__label}>Услуги</span>
                <h2 className={classes.info_block__title}>Берём заботы на себя</h2>

                <ol className={`${classes.info_block__grid} ${classes.info_block__services}`}>
                    <li>
                        <h3>Подбор жилья</h3>
                        <p>Находим варианты под ваш бюджет, район и образ жизни.</p>
                    </li>
                    <li>
                        <h3>Проверка документов</h3>
                        <p>Изучаем историю объекта и права собственника до сделки.</p>
                    </li>
                    <li>
                        <h3>Сопровождение сделки</h3>
                        <p>Помогаем с договором, расчётами и передачей ключей.</p>
                    </li>
                </ol>
            </section>

            <section className={classes.info_block__section} id='about'>
                <div className={classes.info_block__about}>
                    <div>
                        <h2 className={classes.info_block__title}>О нас</h2>
                        <p>
                            «Уютный дом» помогает покупать и продавать жильё спокойно:
                            честно рассказываем о плюсах и минусах каждого объекта
                            и остаёмся на связи после сделки.
                        </p>
                    </div>
                    <a className={classes.info_block__button} href='#contacts'>Получить консультацию</a>
                </div>
            </section>
        </div>
    )
}