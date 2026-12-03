// free signals: https://194-242-56-10.sslip.io/m/gh
import type { TDate, TCalendarType, TCalendarValue } from './type';
export default class TCalendar {
    firstDayOfWeek: number;
    value: TCalendarValue | TCalendarValue[];
    type: TCalendarType;
    minDate: Date;
    maxDate: Date;
    allowSameDay: Boolean;
    format: (day: TDate) => TDate;
    constructor(options?: {});
    getTrimValue(): Date | Date[];
    getDays(weekdays: string[]): any[];
    getMonths(): any[];
    select({ cellType, year, month, date }: {
        cellType: any;
        year: any;
        month: any;
        date: any;
    }): Date | TCalendarValue[];
}
