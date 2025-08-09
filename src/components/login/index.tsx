"use client";

import { useState } from "react";
import style from "./styles.module.scss";
import mailPhoto from "../../../public/images/form/email.png";
import lockPhoto from "../../../public/images/form/padlock.png";
import Image from "next/image";
import Input from "../input";
import Link from "next/link";
import axiosClient from "@/lib/axios";
import type { ILoginProps } from "./type";

const SIGNIN_TITLE = "Sign In";
const SIGNUP_TITLE = "Sign Up";
const FORGET_PASSWORD = "? Forget Password";

const Login = () => {
  const [formData, setFormData] = useState<ILoginProps>({
    email: "",
    password: "",
  });

  const [errors, setErorrs] = useState<Partial<ILoginProps>>({});

  const [loginError, setLoginError] = useState<string | null>(null);

  const validateRules: Record<
    keyof ILoginProps,
    ((value: string) => string | null)[]
  > = {
    email: [
      (val) => (!val ? "email is required" : null),
      (val) => (!val.includes("@") ? "email in incorrect" : null),
    ],
    password: [(val) => (!val ? "password is required" : null)],
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleValidate = () => {
    const newErrors: Partial<ILoginProps> = {};

    (Object.keys(validateRules) as (keyof ILoginProps)[]).forEach((field) => {
      for (const rule of validateRules[field]) {
        const error = rule(formData[field]);
        if (error) {
          newErrors[field] = error;
          break;
        }
      }
    });

    setErorrs(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = handleValidate();
    if (!isValid) return;

    try {
      const response = await axiosClient.get(`/users?email=${formData.email}`);
      const user = response.data[0];

      if (!user || user.password !== formData.password) {
        setLoginError("Email or Password is INCORRECT");
        return;
      }
      setFormData({
        email: "",
        password: "",
      });

      alert("login successful");
    } catch (error) {
      console.error("Login Error:", error);
      alert("There is a problem in login");
    }
  };

  const inputs: {
    name: keyof ILoginProps;
    label: string;
    placeholder: string;
    type?: string;
    autocomplete: string;
    icon: React.ReactNode;
  }[] = [
    {
      name: "email",
      label: "Email Address :",
      placeholder: "Enter your Email",
      type: "email",
      autocomplete: "email",
      icon: <Image src={mailPhoto} alt="mailPhoto" className={style.image} />,
    },
    {
      name: "password",
      label: "password :",
      placeholder: "Enter your password",
      type: "password",
      autocomplete: "password",
      icon: <Image src={lockPhoto} alt="lockPhoto" className={style.image} />,
    },
  ];
  return (
    <div className={style.mainWrapper}>
      <div className={style.form}>
        <div className={style.formTexts}>
          <div className={style.formTitle}>{SIGNIN_TITLE}</div>
          <div className={style.formText}>Sign in to your account</div>
        </div>
        <form onSubmit={handleSubmit}>
          {inputs.map((input) => (
            <div key={input.name} className={style.formGroup}>
              <label>{input.label}</label>
              <div className={style.formInput}>
                <Input
                  name={input.name}
                  type={input.type}
                  placeholder={input.placeholder}
                  autoComplete={input.autocomplete}
                  icon={input.icon}
                  onChange={handleChange}
                  value={formData[input.name]}
                  error={
                    input.name === "password"
                      ? errors[input.name] || loginError
                      : errors[input.name]
                  }
                />
              </div>
            </div>
          ))}
          <div className={style.forgetPassword}>
            <Link href={"/forgetpassword"}>{FORGET_PASSWORD}</Link>
          </div>
          <div className={style.loginBtn}>
            <button type="submit">{SIGNIN_TITLE}</button>
          </div>
        </form>
      </div>
      <div className={style.divider}></div>
      <div className={style.linkGroup}>
        <div className={style.linkTitle}>{SIGNUP_TITLE}</div>
        <div className={style.linkText}>Do Not have an account?</div>
        <div className={style.linkButton}>
          <button>
            <Link href={"/signup"}>{SIGNUP_TITLE}</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
