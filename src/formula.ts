import type {
	AreaType,
	AreaUnionType,
	FormType,
	RectangleType,
} from "./model/Form";
import { VALUES } from "./shared/constants";

const getArea = (area: AreaUnionType, isRectangular: boolean): number => {
	if (isRectangular) {
		const a = area as RectangleType;
		return a.length * a.width;
	}
	return area as AreaType;
};

export const calculateBTU = (form: FormType): number => {
	const personBTU = (form.peopleInRoom - 1) * VALUES.person;
	const deviceBTU = form.electronicDevices * VALUES.device;
	const areaBTU =
		getArea(form.areaInSquareMeters, form.isRectangular) * VALUES.squareMeter;
	const windowBTU = form.oneSquareMeterWindowCount * VALUES.window;
	const morningSunBTU = form.sun.morning ? VALUES.morningSun : 0;
	const afternoonSunBTU = form.sun.afternoon ? VALUES.afternoonSun : 0;
	const sunBTU = morningSunBTU + afternoonSunBTU;
	const extraSunBTU = sunBTU > 0 ? VALUES.receivesSunlight : 0;

	return personBTU + deviceBTU + areaBTU + windowBTU + sunBTU + extraSunBTU;
};
