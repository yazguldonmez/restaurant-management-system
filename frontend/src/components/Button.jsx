import classNames from "classnames";

export default function Button({type, className, children, ...props }) {
    const classes = classNames("btn", {
        [className]: true
    })

    return (
        <button
            type={type}
            className={classes}
            {...props} >
            {children}
        </button>
    )
}

Button.defaultProps = {
    type: 'button',
}