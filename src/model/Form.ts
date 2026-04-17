import Type, { type Static } from "typebox";
import { MAX } from "../shared/constants";

export const Rectangle = Type.Object({
	length: Type.Number({ minimum: 1, maximum: MAX, default: 1 }),
	width: Type.Number({ minimum: 1, maximum: MAX, default: 1 }),
});
export type RectangleType = Static<typeof Rectangle>;

export const Area = Type.Number({ minimum: 1, maximum: MAX });

export type AreaType = Static<typeof Area>;

export const AreaUnion = Type.Union([Area, Rectangle]);
export type AreaUnionType = Static<typeof AreaUnion>;

export const Form = Type.Object({
	peopleInRoom: Type.Number({ minimum: 1, maximum: MAX, default: 1 }),
	electronicDevices: Type.Number({ minimum: 0, maximum: MAX, default: 0 }),
	isRectangular: Type.Boolean({ default: false }),
	areaInSquareMeters: AreaUnion,
	oneSquareMeterWindowCount: Type.Number({ minimum: 0, maximum: MAX }),
	sun: Type.Object({
		morning: Type.Boolean({ default: false }),
		afternoon: Type.Boolean({ default: false }),
	}),
});

export type FormType = Static<typeof Form>;
