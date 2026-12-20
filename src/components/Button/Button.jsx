import classes from './Button.module.css'

export const Button = ({ text, ...props }) => {
    return (
        <button {...props} className={classes.button}>
            {text}
        </button>
    )
}