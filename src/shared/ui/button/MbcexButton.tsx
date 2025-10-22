import React from 'react'
import s from './MbcexButton.module.css'

type MbcexButtonProps = {
    children?: React.ReactNode
    onClick?: () => void
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    variant?: 'gold' | 'outline' | 'dark' | 'red'
}

export const MbcexButton: React.FC<MbcexButtonProps> = ({ children = 'Trade on MBCEX', onClick, type = 'button', disabled, variant = 'gold' }) => {
    return (
        <button className={`${s.button} ${s[variant]}`} onClick={onClick} type={type} disabled={disabled}>
            <span className={s.iconWrap} aria-hidden="true">
                {/* decorative placeholder for a bull/coin icon if needed */}
                <span className={s.bull} />
            </span>
            <span className={s.label}>{children}</span>
        </button>
    )
}

export default MbcexButton

