import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import Link from "next/link";
const installUrl =
  process.env.NEXT_PUBLIC_INSTALL_URL ||
  "https://developer.atlassian.com/console/install/b2f45efb-3e0f-4314-acf8-aa14aa9e3928?signature=AYABeHPAMWMOMkpLEJqKhdbULcwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBgb9Gk5aGrNTNIsLpHU5ixQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDLDJgUBYaugLBUbuAAIBEIA77wi4DJVTGK%2FU2FdShtMR%2Bvqxni4S8OuttHfUfxJ7AdlQotVp56UhqrDZetcyViFYZfqzyJ3KCZa%2BjGQAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE777NFbzbbYYzFlZlF9xDRAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMVgkY1VzL1O1mbhU4AgEQgDs%2BOO7jGURifDkh7NjFG001csh%2BxT05B8gzYAl18jBqJOYor9YfPYTtA2s%2BXG0VyYM5z4UC1hdrikySEQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAd5S6ocdzQ940yw9f0zXxSUAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzEYH82RQKaIW%2BzKXcCARCAO3%2BqQkt639CwGj0b1JoSxyZyLdAVyZmZQeTTcGkSaIRwAg9Xv8sLuGfV%2F3CI3pnp14v2GxejNX70prWeAgAAAAAMAAAQAAAAAAAAAAAAAAAAADcAlHCotI5XlsP8fOnKWZn%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADL4O6xAm9eKWAGnHHfBtz%2FkAAUKD7dyfShS5p2BqQhZPU%2B8sE2qLknFUhZ%2BD%2FPwEZfxMFhwKOPS05ODey5v3i9rF64%3D&product=confluence&product=jira";
export default function Header() {
  return (
    <div className="border-[#00000000] border-b-[1px] border-solid flex items-center justify-between px-[32px] relative size-full">
      <Link className="flex gap-[10px] items-center relative shrink-0" href="/">
        <div className="flex flex-col items-start relative shrink-0 size-[28px]">
          <div className="absolute flex h-[28px] items-center justify-center left-[-1.22px] top-0 w-[30.45px]">
            <div className="-skew-x-5 flex-none">
              <div className="bg-[#1868db] h-[28.107px] overflow-clip relative rounded-[5.01px] w-[28px]">
                <div className="absolute flex h-[8.263px] items-center justify-center left-[6.41px] top-[2.66px] w-[14.059px]">
                  <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                    <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[14.008px]" />
                  </div>
                </div>
                <div className="absolute flex h-[7.087px] items-center justify-center left-[6.41px] top-[8.85px] w-[11.298px]">
                  <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                    <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[11.006px]" />
                  </div>
                </div>
                <div className="absolute flex h-[5.91px] items-center justify-center left-[6.41px] top-[15.05px] w-[8.536px]">
                  <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                    <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[8.005px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start relative shrink-0">
          <p className="font-bold leading-[28.5px] relative shrink-0 landing-ink text-[20px] tracking-[-0.57px] whitespace-nowrap">
            Evyplex
          </p>
        </div>
      </Link>
      <div
        className="flex gap-[32px] items-center pl-[80px] relative shrink-0"
        data-part="Navigation"
      >
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#features"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Product
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#chain"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            How it works
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#security"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Security
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#frameworks"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Frameworks
          </p>
        </Link>
      </div>
      <div className="flex gap-[7px] items-center relative shrink-0">
        <ThemeToggle />
        <Link
          className="flex flex-col h-[36px] items-center justify-center px-[14px] relative rounded-[6px] shrink-0"
          href="/dashboard"
        >
          <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[12px] text-center whitespace-nowrap">
            View demo
          </p>
        </Link>
        <a
          className="bg-[#1868db] flex gap-[7px] h-[36px] items-center px-[14px] relative rounded-[4px] shrink-0"
          href={installUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="font-bold leading-[15px] relative shrink-0 text-[white] text-[12px] text-center whitespace-nowrap">
            Install
          </p>
          <div className="relative shrink-0 size-[14px]" data-part="Icon">
            <Image
              fill
              unoptimized
              loading="eager"
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src="/design/9ea9992bd952424d.svg"
            />
          </div>
        </a>
      </div>
    </div>
  );
}
