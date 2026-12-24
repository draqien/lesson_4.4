import { useState } from 'react'
import classes from './ModalForm.module.css'

const MESSAGE_MAX = 500

const initialValues = { name: '', email: '', type: 'flat', message: '' }

const validators = {
    name: (value) => {
        const v = value.trim()
        if (!v) return 'Укажите имя'
        if (v.length < 2) return 'Имя должно содержать минимум 2 символа'
        if (v.length > 50) return 'Имя не должно быть длиннее 50 символов'
        if (!/^[\p{L}][\p{L}\s'’-]*$/u.test(v)) return 'Имя может содержать только буквы, пробел и дефис'
        return ''
    },
    email: (value) => {
        const v = value.trim()
        if (!v) return 'Укажите почту'
        if (v.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
            return 'Введите корректную почту, например example@gmail.com'
        }
        return ''
    },
    message: (value) => {
        if (value.length > MESSAGE_MAX) return `Не более ${MESSAGE_MAX} символов`
        return ''
    }
}

const validateField = (field, value) => (validators[field] ? validators[field](value) : '')

export const ModalForm = () => {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})
    const [sent, setSent] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
        setSent(false)

        // после первого ухода с поля показываем ошибки сразу, пока человек печатает
        if (touched[name]) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
        }
    }

    const handleBlur = (event) => {
        const { name, value } = event.target
        setTouched((prev) => ({ ...prev, [name]: true }))
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const nextErrors = {
            name: validateField('name', values.name),
            email: validateField('email', values.email),
            message: validateField('message', values.message)
        }
        setErrors(nextErrors)
        setTouched({ name: true, email: true, message: true })

        const firstInvalid = Object.keys(nextErrors).find((field) => nextErrors[field])
        if (firstInvalid) {
            event.currentTarget.elements[firstInvalid].focus()
            return
        }

        const user = {
            name: values.name.trim(),
            email: values.email.trim().toLowerCase(),
            type: values.type,
            message: values.message.trim()
        }
        console.log(user)

        setValues(initialValues)
        setErrors({})
        setTouched({})
        setSent(true)
    }

    const fieldProps = (field) => ({
        name: field,
        value: values[field],
        onChange: handleChange,
        onBlur: handleBlur,
        'aria-invalid': Boolean(errors[field]),
        'aria-describedby': errors[field] ? `${field}-error` : undefined
    })

    const renderError = (field) =>
        errors[field] ? (
            <span className={classes.error} id={`${field}-error`} role='alert'>
                {errors[field]}
            </span>
        ) : null

    return (
        <form className={classes.form} onSubmit={handleSubmit} noValidate>
            <p className={classes.form__lead}>
                Расскажите, какое жильё вы ищете, и мы свяжемся с вами в течение рабочего дня.
            </p>

            <div className={classes.form__row}>
                <label className={classes.form__field}>
                    <span>Имя*</span>
                    <input
                        {...fieldProps('name')}
                        type='text'
                        placeholder='Как к вам обращаться'
                        autoComplete='name'
                        maxLength={50}
                    />
                    {renderError('name')}
                </label>

                <label className={classes.form__field}>
                    <span>Почта*</span>
                    <input
                        {...fieldProps('email')}
                        type='email'
                        placeholder='example@gmail.com'
                        autoComplete='email'
                        maxLength={254}
                    />
                    {renderError('email')}
                </label>
            </div>

            <label className={classes.form__field}>
                <span>Что ищете</span>
                <select name='type' value={values.type} onChange={handleChange}>
                    <option value='flat'>Квартиру</option>
                    <option value='house'>Дом</option>
                    <option value='apartment'>Апартаменты</option>
                </select>
            </label>

            <label className={classes.form__field}>
                <span>Комментарий</span>
                <textarea
                    {...fieldProps('message')}
                    rows='3'
                    placeholder='Бюджет, район, пожелания'
                />
                <span className={classes.counter}>
                    {values.message.length} / {MESSAGE_MAX}
                </span>
                {renderError('message')}
            </label>

            {sent && (
                <p className={classes.success} role='status'>
                    Спасибо! Заявка отправлена, мы скоро свяжемся с вами.
                </p>
            )}

            <button type='submit' className={classes.form__submit}>Отправить заявку</button>

            <small className={classes.form__note}>
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </small>
        </form>
    )
}