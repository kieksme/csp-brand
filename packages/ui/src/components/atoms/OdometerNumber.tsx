import type { HTMLAttributes } from "react";
export interface OdometerNumberProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  value: number;
  /** BCP 47 locale for grouping and decimals. Default: "en". */
  locale?: string;
  options?: Intl.NumberFormatOptions;
}
/**
 * Number whose digits roll to the new value. Each digit is a column of 0 to 9
 * moved with a transform; separators stay static. Assistive technology reads the
 * formatted number once, not the columns.
 */
export function OdometerNumber({
  value,
  locale = "en",
  options,
  className = "",
  ...props
}: OdometerNumberProps) {
  const text = new Intl.NumberFormat(locale, options).format(value);
  return (
    <span
      {...props}
      role="img"
      aria-label={text}
      className={`csp-ui-odometer ${className}`.trim()}
    >
      <span aria-hidden="true" className="csp-ui-odometer-digits">
        {[...text].map((char, index) =>
          /\d/.test(char) ? (
            <span key={index} className="csp-ui-odometer-digit">
              <span
                className="csp-ui-odometer-column"
                style={{ transform: `translateY(${-Number(char)}em)` }}
              >
                {"0123456789".split("").map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={index} className="csp-ui-odometer-separator">
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
