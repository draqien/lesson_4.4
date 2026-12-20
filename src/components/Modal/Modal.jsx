import classes from './Modal.module.css'
import { createPortal } from 'react-dom'

export const Modal = ({ title, children, isOpen, onClose }) => {

    if (!isOpen) return null
    return createPortal(
        <div className={classes.overlay} onClick={onClose}>
            <div
                className={classes.modal}
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
            >
                <button className={classes.close} aria-label="Закрыть" onClick={onClose}>
                    ✕
                </button>
                {title && <h2 className={classes.title}>{title}</h2>}
                {children}
            </div>
        </div>,
        document.body
    )
}