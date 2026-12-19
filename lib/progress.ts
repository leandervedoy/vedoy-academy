export type CourseProgress={lessons:number[];score:number|null;passed:boolean;completedAt:string|null};
export type Progress=Record<string,CourseProgress>;
export const emptyProgress:CourseProgress={lessons:[],score:null,passed:false,completedAt:null};
