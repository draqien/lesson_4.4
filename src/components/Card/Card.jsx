import { useState } from 'react'
import classes from './Card.module.css'

export const Card = ({ card }) => {
    const [imageFailed, setImageFailed] = useState(false)
    const showImage = card.image && !imageFailed

    return (
        <article className={classes.card}>
            <div className={classes.card__cover}>
                {showImage ? (
                    <img
                        className={classes.card__image}
                        src={card.image}
                        alt={card.title}
                        loading='lazy'
                        onError={() => setImageFailed(true)}
                    />
                ) : (
                    <span aria-hidden='true'>{card.icon}</span>
                )}
            </div>
            <div className={classes.card__body}>
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
                <strong>{card.price}</strong>
            </div>
        </article>
    )
}