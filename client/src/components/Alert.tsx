import { useEffect, useState } from "react";
import type { AlertProps } from "../types/AlertProps";

function Alert({ message, type, offset = 0 }: AlertProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [message, type]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={`alert alert-${type} position-fixed end-0 m-3 shadow`}
      role="alert"
      style={{ zIndex: 1050, top: `${70 + offset}px` }}
    >
      {message}
    </div>
  );
}

export default Alert;
