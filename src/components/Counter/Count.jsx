import classes from './Counter.module.css'

export const Count = ({ count }) => {
    return (
        <div className={classes.value}>
            {count}
        </div>
    )
}