"use client";

import style from "./styles.module.scss";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Input from "../input";
import UserIcon from "../../../public/images/form/user.png";
import MailIcon from "../../../public/images/form/email.png";
import PasswordIcon from "../../../public/images/form/padlock.png";
import axiosClient from "@/lib/axios";
import type { ISignUpProps } from "./type";

const SIGNIN_TITLE = "Sign In";
const SIGNUP_TITLE = "Sign Up";

const SignUp = () => {
  const [formData, setFormData] = useState<ISignUpProps>({
    firstName: "",
    familyName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<ISignUpProps>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateRules: Record<
    keyof ISignUpProps,
    ((value: string) => string | null)[]
  > = {
    firstName: [(val) => (!val ? "first name is required" : null)],
    familyName: [(val) => (!val ? "family name is required" : null)],
    email: [
      (val) => (!val ? "email is required" : null),
      (val) => (!val.includes("@") ? "email is Invalid" : null),
    ],
    password: [
      (val) => (!val ? "password is required" : null),
      (val) =>
        val.length < 8 ? "password must be at least 8 characters" : null,
      (val) =>
        !/\d/.test(val) ? "password must have at least 1 number" : null,
    ],
  };

  const handleValidate = () => {
    const newErrors: Partial<ISignUpProps> = {};

    (Object.keys(validateRules) as (keyof ISignUpProps)[]).forEach((field) => {
      for (const rule of validateRules[field]) {
        const error = rule(formData[field]);
        if (error) {
          newErrors[field] = error;
          break;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = handleValidate();
    if (!isValid) return;

    try {
      const existUser = await axiosClient.get(`/users?email=${formData.email}`);
      if (existUser.data.length > 0) {
        alert("This account already exists");
        return;
      }

      const response = await axiosClient.post("/users", formData);
      if (response.status === 201) {
        setFormData({
          firstName: "",
          familyName: "",
          email: "",
          password: "",
        });
        alert("Successful Signup");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("There is a problem in sign up");
    }
  };

  const inputs: {
    name: keyof ISignUpProps;
    label: string;
    placeholder: string;
    type?: string;
    autocomplete: string;
    icon: React.ReactNode;
  }[] = [
    {
      name: "firstName",
      label: "First name : ",
      placeholder: "Enter your First name",
      type: "text",
      autocomplete: "firstName",
      icon: (
        <Image src={UserIcon} alt="User Icon" className={style.image}></Image>
      ),
    },
    {
      name: "familyName",
      label: "Family name : ",
      placeholder: "Enter your Family name",
      type: "text",
      autocomplete: "familyName",
      icon: (
        <Image src={UserIcon} alt="User Icon" className={style.image}></Image>
      ),
    },
    {
      name: "email",
      label: "email : ",
      placeholder: "Enter your email",
      type: "text",
      autocomplete: "email",
      icon: (
        <Image src={MailIcon} alt="Mail Icon" className={style.image}></Image>
      ),
    },
    {
      name: "password",
      label: "password : ",
      placeholder: "Enter your password",
      type: "password",
      autocomplete: "password",
      icon: (
        <Image
          src={PasswordIcon}
          alt="Password Icon"
          className={style.image}
        ></Image>
      ),
    },
  ];

  return (
    <div className={style.mainWrapper}>
      <div className={style.linkGroup}>
        <div className={style.linkTitle}>{SIGNIN_TITLE}</div>
        <div className={style.linkText}>Do you already have an account</div>
        <div className={style.linkButton}>
          <button>
            <Link href={"/login"}>{SIGNIN_TITLE}</Link>
          </button>
        </div>
      </div>
      <div className={style.divider}></div>
      <div className={style.form}>
        <div className={style.formTexts}>
          <div className={style.formTitle}>{SIGNUP_TITLE}</div>
          <div className={style.formText}>Register new account</div>
        </div>
        <form onSubmit={handleSubmit}>
          {inputs.map((input) => (
            <div key={input.name} className={style.formGroup}>
              <div className={style.formInputs}>
                <Input
                  name={input.name}
                  label={input.label}
                  placeholder={input.placeholder}
                  autoComplete={input.autocomplete}
                  icon={input.icon}
                  value={formData[input.name]}
                  type={input.type}
                  onChange={handleChange}
                  error={errors[input.name]}
                />
              </div>
            </div>
          ))}
          <div className={style.signUpBtn}>
            <button type="submit">{SIGNUP_TITLE}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
