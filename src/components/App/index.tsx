import classNames from "classnames";
import { type HTMLInputTypeAttribute, useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { calculateBTU } from "../../formula";
import type { FormType } from "../../model/Form";
import { Input } from "../FormInput/input";
import styles from "./styles.module.css";

type FormKeys = keyof FormType;

export const App = () => {
	const {
		register,
		watch,
		handleSubmit,
		formState: { errors },
	} = useForm<FormType>();
	const [calculatedBTU, setCalculatedBTU] = useState<number>(0);

	const onSubmit: SubmitHandler<FormType> = (data) => {
		setCalculatedBTU(calculateBTU(data));
	};

	const { t } = useTranslation();

	type LocalInputType = {
		id: FormKeys;
		label: string;
		type: HTMLInputTypeAttribute;
	};
	const LocalInput = (props: LocalInputType) => (
		<Input {...props} register={register} error={errors[props.id]} />
	);

	return (
		<div className="app">
			<form onSubmit={handleSubmit(onSubmit)}>
				<div className={classNames(styles.container)}>
					<LocalInput
						type="number"
						id="peopleInRoom"
						label="amountOfPeopleInRoom"
					/>
					<LocalInput
						type="number"
						id="electronicDevices"
						label="amountOfElectronicDevices"
					/>
					<LocalInput
						type="checkbox"
						id="isRectangular"
						label="isTheRoomRectangular"
					/>
					{watch("isRectangular") ? (
						<>
							<div>
								<label htmlFor="areaInSquareMeters.length">
									{t("lengthInMeters")}:{" "}
								</label>
								<input
									id="areaInSquareMeters.length"
									type="number"
									{...register("areaInSquareMeters.length", {
										required: true,
										min: 1,
									})}
								/>
							</div>

							<div>
								<label htmlFor="areaInSquareMeters.width">
									{t("widthInMeters")}:{" "}
								</label>
								<input
									id="areaInSquareMeters.width"
									type="number"
									{...register("areaInSquareMeters.width", {
										required: true,
										min: 1,
									})}
								/>
							</div>
						</>
					) : (
						<LocalInput
							type="number"
							id="areaInSquareMeters"
							label="areaInSquareMeters"
						/>
					)}
					<LocalInput
						type="number"
						id="oneSquareMeterWindowCount"
						label="amountOfOneSquareMeterWindows"
					/>
					<div>
						<label htmlFor="sun.morning">
							{t("receivesMorningSunlight")}:{" "}
						</label>
						<input
							id="sun.morning"
							type="checkbox"
							{...register("sun.morning")}
						/>
					</div>
					<div>
						<label htmlFor="sun.afternoon">
							{t("receivesAfternoonSunlight")}:{" "}
						</label>
						<input
							id="sun.afternoon"
							type="checkbox"
							{...register("sun.afternoon")}
						/>
					</div>
				</div>
				<button type="submit">{t("calculate")}</button>
			</form>
			<div className="result">
				{calculatedBTU > 0 && <p>{t("response", { btu: calculatedBTU })}</p>}
			</div>
		</div>
	);
};
