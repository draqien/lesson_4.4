import classes from './Typography.module.css'

export const Typography = ({
    children,
    as: Tag = 'div',
    className
}) => {

    return (
        <Tag className={`${className} ${classes[Tag]}`}>{children}</Tag>
    )
}