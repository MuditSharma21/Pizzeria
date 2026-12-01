import type { AlertProps } from "../types/AlertProps";

function Alert({ message, type }: AlertProps) {
    return (
        <div className={`alert alert-${type} mb-0`} role="alert">
            {message}
        </div>
    )
}

export default Alert