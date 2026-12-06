"use client";

import { business } from "@/data/contact";
import { useTodayName } from "@/lib/today";

/** Weekly hours, exactly as supplied, with today (Trinidad time) highlighted. */
export function OpeningHours() {
  const today = useTodayName();

  return (
    <table className="w-full max-w-sm text-[15px]">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {business.hours.map((row) => {
          const isToday = row.day === today;
          return (
            <tr
              key={row.day}
              aria-current={isToday ? "date" : undefined}
              className={`border-b border-edge last:border-0 ${isToday ? "text-bone" : "text-dust"}`}
            >
              <th scope="row" className="py-2 pr-4 text-left font-medium">
                <span className="inline-flex items-center gap-2">
                  {row.day}
                  {isToday ? (
                    <span className="rounded-full bg-gold px-2 py-px text-[11px] font-bold uppercase tracking-wider text-ink">
                      Today
                    </span>
                  ) : null}
                </span>
              </th>
              <td className={`py-2 text-right tabular-nums ${isToday ? "font-bold" : ""}`}>{row.hours}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
