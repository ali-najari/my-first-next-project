"use client";

import { useState } from "react";
import style from "./styles.module.scss";
import Image from "next/image";
import eyeBtn from "../../../public/images/form/eye.png";
import hiddenBtn from "../../../public/images/form/hidden.png";
import type { IInputProps } from "./type";

const Input = ({
  icon,
  label,
  error,
  type,
  className,
  ...rest
}: IInputProps) => {
  const [secure, setSecure] = useState<boolean>(type === "password");

  const handleEyeBtn = () => {
    setSecure(!secure);
    
  };
  return (
    <div className={style.mainWrapper}>
      {label && <span className={style.label}>{label}</span>}
      <div className={style.input}>
        {icon && icon}
        <input
          {...rest}
          className={className}
          type={type === "password" && secure ? "password" : "text"}
        />
        {type === "password" && (
          <button tabIndex={-1} type="button" className={style.eyeBtn} onClick={handleEyeBtn}>
            {secure ? (
              <Image 
                alt={"eyeBtn"} 
                src={eyeBtn} 
                className={style.image} />
            ) : (
              <Image
                alt={"hiddenBtn"}
                src={hiddenBtn}
                className={style.image}
              />
            )}
          </button>
        )}
      </div>
      {error && <span className={style.error}>{error}</span>}
    </div>
  );
};

export default Input;
