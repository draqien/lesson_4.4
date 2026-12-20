import classes from './Counter.module.css'
import { useState } from 'react'
import { Count } from './Count.jsx'
import { Typography } from '../index.js'

export const Counter = () => {
    const [count, setCount] = useState(1);

    const countPlus = () => {
        if (count >= 8) {
            alert('Максимум комнат!')
        } else {
            setCount(prev => prev + 1)
        }
    }

    const countMinus = () => {
        if (count <= 1) {
            alert('Минимум комнат!')
        } else {
            setCount(prev => prev - 1)
        }
    }

    return (
        <section className={classes.counter}>
            <div className={classes.container}>
                <div className={classes.card}>
                    <div className={classes.info}>
                        <Typography
                            as='span'
                            className={classes.label}
                        >
                            Комнаты
                        </Typography>
                        <Typography
                            as='span' 
                            className={classes.hint}
                            >
                        Количество комнат в квартире
                        </Typography>
                    </div>
                    
                    <div className={classes.controls}>
                        <button 
                        type='button' 
                        className={classes.button} 
                        aria-label='Уменьшить'
                        onClick={countMinus}
                        >-</button>
                        <Count count={count} />
                        <button 
                        type='button' 
                        className={classes.button} 
                        aria-label='Увеличить'
                        onClick={countPlus}
                        >+</button>
                    </div>
                </div>
            </div>
        </section>
    )
}