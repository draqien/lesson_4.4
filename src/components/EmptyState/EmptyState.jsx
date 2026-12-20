import classes from './EmptyState.module.css'

export const EmptyState = ({
    title = 'Пока ничего нет',
    text = 'Загляните позже: новые объекты появляются каждую неделю.'
}) => {
    return (
        <div className={classes.empty_state}>
            <h3 className={classes.empty_state__title}>{title}</h3>
            <p className={classes.empty_state__text}>{text}</p>
        </div>
    )
}