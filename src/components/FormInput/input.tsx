import classNames from "classnames";
import type { HTMLInputTypeAttribute } from "react";
import type { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { FormType } from "../../model/Form";
import styles from "./styles.module.css";

type FormOutput = ReturnType<typeof useForm<FormType>>;
type RegisterOutput = FormOutput["register"];
type FormKeys = keyof FormType;

type CustomInputProps = {
	id: FormKeys;
	label: string;
	register: RegisterOutput;
	type: HTMLInputTypeAttribute;
	error?: FormOutput["formState"]["errors"][FormKeys];
};

export const Input = ({
	label,
	register,
	error,
	...props
}: CustomInputProps) => {
	const { t } = useTranslation();
	return (
		<div className={classNames(styles.inputContainer)}>
			<label htmlFor={props.id}>{t(label)}: </label>
			<input
				{...props}
				{...register(
					props.id,
					props.type === "number" ? { required: true, min: 0 } : {},
				)}
			/>
			{error && <span>{t(`error.${label}`)}</span>}
		</div>
	);
};
