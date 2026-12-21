import Image from "next/image";
import Link from "next/link";
const installUrl =
  process.env.NEXT_PUBLIC_INSTALL_URL ||
  "https://developer.atlassian.com/console/install/b2f45efb-3e0f-4314-acf8-aa14aa9e3928?signature=AYABeHPAMWMOMkpLEJqKhdbULcwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBgb9Gk5aGrNTNIsLpHU5ixQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDLDJgUBYaugLBUbuAAIBEIA77wi4DJVTGK%2FU2FdShtMR%2Bvqxni4S8OuttHfUfxJ7AdlQotVp56UhqrDZetcyViFYZfqzyJ3KCZa%2BjGQAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE777NFbzbbYYzFlZlF9xDRAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMVgkY1VzL1O1mbhU4AgEQgDs%2BOO7jGURifDkh7NjFG001csh%2BxT05B8gzYAl18jBqJOYor9YfPYTtA2s%2BXG0VyYM5z4UC1hdrikySEQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAd5S6ocdzQ940yw9f0zXxSUAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzEYH82RQKaIW%2BzKXcCARCAO3%2BqQkt639CwGj0b1JoSxyZyLdAVyZmZQeTTcGkSaIRwAg9Xv8sLuGfV%2F3CI3pnp14v2GxejNX70prWeAgAAAAAMAAAQAAAAAAAAAAAAAAAAADcAlHCotI5XlsP8fOnKWZn%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADL4O6xAm9eKWAGnHHfBtz%2FkAAUKD7dyfShS5p2BqQhZPU%2B8sE2qLknFUhZ%2BD%2FPwEZfxMFhwKOPS05ODey5v3i9rF64%3D&product=confluence&product=jira";
export default function CallToAction() {
  return (
    <div className="landing-end relative size-full" data-part="Section">
      <div className="orbit absolute bg-[#ffffff00] border-[#dfc0ee] border-[1px] border-solid left-[324px] rounded-[300px] shadow-[0px_0px_0px_65px_#f1dff7,0px_0px_0px_66px_#dfc0ee,0px_0px_0px_130px_#f6eafa,0px_0px_0px_131px_#dfc0ee] size-[600px] top-[-335px]" />
      <div className="absolute bg-[#af59e0] grid grid-cols-[_38px] grid-rows-[_38px] left-[605px] rounded-[19px] size-[38px] top-[85px]">
        <div
          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[22px]"
          data-part="Icon"
        >
          <Image
            fill
            unoptimized
            loading="eager"
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src="/design/e51536c44433cd63.svg"
          />
        </div>
      </div>
      <div
        role="heading"
        aria-level={2}
        className="-translate-x-1/2 absolute font-bold font-[700] leading-[0] left-[630.86px] landing-ink text-[56.16px] text-center top-[141px] tracking-[-2px] whitespace-nowrap"
      >
        <p className="font-bold leading-[57.283px] mb-0 tracking-[-2px]">
          Make every release
        </p>
        <p className="font-bold leading-[57.283px] landing-purple tracking-[-2px]">
          ready to prove.
        </p>
      </div>
      <p className="-translate-x-1/2 absolute  leading-[15px] left-[618px] landing-muted text-[12px] text-center top-[268.53px] whitespace-nowrap">
        Build your first evidence chain in minutes.
      </p>
      <div className="absolute flex gap-[9px] h-[48px] items-start left-[437.3px] top-[308.53px]">
        <a
          className="bg-[#1868db] flex gap-[9px] h-full items-center justify-center min-h-[48px] px-[22px] relative rounded-[4px] shrink-0"
          href={installUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="font-bold leading-[19.5px] relative shrink-0 text-[14px] text-[white] text-center whitespace-nowrap">
            Install Evyplex
          </p>
          <div className="relative shrink-0 size-[16px]" data-part="Icon">
            <Image
              fill
              unoptimized
              loading="eager"
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src="/design/dd8db15832495af7.svg"
            />
          </div>
        </a>
        <Link
          className="border-[1px] landing-border border-solid flex gap-[9px] h-full items-center justify-center min-h-[48px] px-[22px] relative rounded-[4px] shrink-0"
          href="/dashboard"
        >
          <p className="font-bold leading-[19.5px] relative shrink-0 landing-ink text-[14px] text-center whitespace-nowrap">
            View demo
          </p>
        </Link>
      </div>
    </div>
  );
}
