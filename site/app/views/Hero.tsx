import HeroMotion from "./HeroMotion";
import Image from "next/image";
import Link from "next/link";
const installUrl =
  process.env.NEXT_PUBLIC_INSTALL_URL ||
  "https://developer.atlassian.com/console/install/b2f45efb-3e0f-4314-acf8-aa14aa9e3928?signature=AYABeHPAMWMOMkpLEJqKhdbULcwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBgb9Gk5aGrNTNIsLpHU5ixQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDLDJgUBYaugLBUbuAAIBEIA77wi4DJVTGK%2FU2FdShtMR%2Bvqxni4S8OuttHfUfxJ7AdlQotVp56UhqrDZetcyViFYZfqzyJ3KCZa%2BjGQAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgE777NFbzbbYYzFlZlF9xDRAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMVgkY1VzL1O1mbhU4AgEQgDs%2BOO7jGURifDkh7NjFG001csh%2BxT05B8gzYAl18jBqJOYor9YfPYTtA2s%2BXG0VyYM5z4UC1hdrikySEQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAd5S6ocdzQ940yw9f0zXxSUAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzEYH82RQKaIW%2BzKXcCARCAO3%2BqQkt639CwGj0b1JoSxyZyLdAVyZmZQeTTcGkSaIRwAg9Xv8sLuGfV%2F3CI3pnp14v2GxejNX70prWeAgAAAAAMAAAQAAAAAAAAAAAAAAAAADcAlHCotI5XlsP8fOnKWZn%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADL4O6xAm9eKWAGnHHfBtz%2FkAAUKD7dyfShS5p2BqQhZPU%2B8sE2qLknFUhZ%2BD%2FPwEZfxMFhwKOPS05ODey5v3i9rF64%3D&product=confluence&product=jira";
export default function Hero() {
  return (
    <div className="hero-sky relative size-full" data-part="Section">
      <HeroMotion />
      <div
        id="hero-copy"
        className="absolute flex flex-col items-start left-[214px] top-[78px] w-[820px]"
      >
        <div className="h-[35px] relative shrink-0 w-full">
          <div className="absolute backdrop-blur-[8px] landing-tint border-[#b3d4ff] border-[1px] border-solid flex gap-[7px] items-center left-[327.2px] pl-[6px] pr-[10px] py-[5px] rounded-[30px] top-0">
            <div className="landing-card grid grid-cols-[_23px] grid-rows-[_23px] relative rounded-[11.5px] shrink-0 size-[23px]">
              <div
                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                data-part="Icon"
              >
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/d236a05b6bb5c011.svg"
                />
              </div>
            </div>
            <p className="font-extrabold leading-[10.5px] relative shrink-0 landing-blue text-[7px] text-center tracking-[0.63px] uppercase whitespace-nowrap">
              Built on Atlassian Forge
            </p>
          </div>
        </div>
        <div
          className="flex flex-col h-[200px] items-center pt-[28px] relative shrink-0 w-[820px]"
          data-part="Heading 1"
          role="heading"
          aria-level={1}
        >
          <div className="font-bold font-[700] leading-[0] relative shrink-0 landing-ink text-[87.36px] text-center tracking-[-4.8048px] whitespace-nowrap">
            <p className="font-bold leading-[85.613px] mb-0">Every change.</p>
            <p className="font-bold leading-[85.613px] landing-purple">
              Every piece of proof.
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center pt-[24px] relative shrink-0 w-full">
          <p className=" leading-[26.35px] relative shrink-0 landing-muted text-[18px] text-center w-[540px]">
            Evyplex turns the trail from requirement to production into
            audit-ready evidence—automatically, continuously, and entirely
            inside Atlassian.
          </p>
        </div>
        <div className="flex gap-[9px] h-[76px] items-start justify-center pt-[28px] relative shrink-0 w-[820px]">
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
            className="backdrop-blur-[8px] landing-card landing-border border-[1px] border-solid flex gap-[9px] h-full items-center justify-center min-h-[48px] px-[22px] relative rounded-[4px] shrink-0"
            href="/dashboard"
          >
            <div className="bg-[#f1f2f4] grid grid-cols-[_23px] grid-rows-[_23px] relative rounded-[11.5px] shrink-0 size-[23px]">
              <div
                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                data-part="Icon"
              >
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/6b48c2ba9da1d754.svg"
                />
              </div>
            </div>
            <p className="font-bold leading-[19.5px] relative shrink-0 landing-ink text-[14px] text-center whitespace-nowrap">
              View demo
            </p>
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[32px] relative shrink-0 w-full">
          <div
            className="landing-border border-solid border-t-[1px] flex items-start justify-center relative shrink-0 w-[500px]"
            data-part="Product story"
          >
            <div
              className="flex-[160.656_0_0] gap-x-[7px] gap-y-[4px] grid grid-cols-[__7.22px_146.44px] grid-rows-[_12px] min-w-px pt-[13px] px-[3px] relative"
              tabIndex={0}
              role="button"
              data-action="story1"
            >
              <div className="col-1 flex flex-col items-center justify-self-stretch pt-[2px] relative row-1 self-stretch shrink-0">
                <p className="font-mono leading-[normal] relative shrink-0 landing-blue text-[6px] text-center whitespace-nowrap">
                  01
                </p>
              </div>
              <div className="col-2 flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0">
                <p className="font-bold leading-[12px] relative shrink-0 landing-blue text-[9px] text-center whitespace-nowrap">
                  Trace
                </p>
              </div>
            </div>
            <div
              className="flex-[160.672_0_0] gap-x-[7px] gap-y-[4px] grid grid-cols-[__7.22px_146.45px] grid-rows-[_12px] min-w-px pt-[13px] px-[3px] relative"
              tabIndex={0}
              role="button"
              data-action="story2"
            >
              <div className="col-1 flex flex-col items-center justify-self-stretch pt-[2px] relative row-1 self-stretch shrink-0">
                <p className="font-mono leading-[normal] relative shrink-0 landing-muted text-[6px] text-center whitespace-nowrap">
                  02
                </p>
              </div>
              <div className="col-2 flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0">
                <p className="font-bold leading-[12px] relative shrink-0 landing-muted text-[9px] text-center whitespace-nowrap">
                  Detect
                </p>
              </div>
            </div>
            <div
              className="flex-[160.672_0_0] gap-x-[7px] gap-y-[4px] grid grid-cols-[__7.22px_146.45px] grid-rows-[_12px] min-w-px pt-[13px] px-[3px] relative"
              tabIndex={0}
              role="button"
              data-action="story3"
            >
              <div className="col-1 flex flex-col items-center justify-self-stretch pt-[2px] relative row-1 self-stretch shrink-0">
                <p className="font-mono leading-[normal] relative shrink-0 landing-muted text-[6px] text-center whitespace-nowrap">
                  03
                </p>
              </div>
              <div className="col-2 flex flex-col items-center justify-self-stretch relative row-1 self-stretch shrink-0">
                <p className="font-bold leading-[12px] relative shrink-0 landing-muted text-[9px] text-center whitespace-nowrap">
                  Prove
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="hero-preview"
        className="absolute flex flex-col items-start left-[174px] top-[540px] w-[900px]"
      >
        <div className="flex flex-col items-end pr-[18px] relative shrink-0 w-full">
          <div
            id="story-card"
            className="backdrop-blur-[10px] landing-card landing-border border-[1px] border-solid flex gap-[10px] h-[81px] items-center min-h-[81px] px-[11px] py-[10px] relative rounded-[6px] shadow-[0px_12px_30px_0px_#091e422e] shrink-0 w-[305px]"
          >
            <div className="landing-tint grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[13.5px] shrink-0 size-[27px]">
              <p className="col-1 font-mono justify-self-center leading-[normal] relative row-1 self-center shrink-0 landing-blue text-[7px] whitespace-nowrap">
                01
              </p>
            </div>
            <div className="flex flex-[207_0_0] flex-col items-start min-w-px relative">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-extrabold leading-[7.5px] relative shrink-0 landing-blue text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                  38 changes discovered
                </p>
              </div>
              <div className="flex flex-col h-[20px] items-start pt-[2px] relative shrink-0 w-[207px]">
                <p className="font-serif leading-[18px] relative shrink-0 landing-ink text-[12px] whitespace-nowrap">
                  Map the full release
                </p>
              </div>
              <div className="flex flex-col h-[9px] items-start pt-[2px] relative shrink-0 w-[207px]">
                <p className=" leading-[7.25px] relative shrink-0 landing-muted text-[5px] whitespace-nowrap">
                  Evyplex follows each change from its approved requirement
                  through production.
                </p>
              </div>
            </div>
            <div
              className="landing-card border-[1px] landing-border border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]"
              tabIndex={0}
              role="button"
              data-action="next"
              aria-label="Next story step"
            >
              <div
                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                data-part="Icon"
              >
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/92beb736116afe62.svg"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start pt-[12px] relative shrink-0 w-full">
          <div className="landing-card landing-border border-[1px] border-solid flex flex-col h-[490px] items-start overflow-clip relative rounded-[8px] shadow-[0px_30px_65px_0px_#091e4233] shrink-0 w-full">
            <div className="landing-border border-b-[1px] border-solid flex h-[50px] items-center justify-between px-[15px] relative shrink-0 w-full">
              <Link
                className="flex gap-[10px] items-center relative shrink-0"
                href="/"
              >
                <div className="flex flex-col items-start relative shrink-0 size-[20px]">
                  <div className="absolute flex h-[20px] items-center justify-center left-[-0.87px] top-0 w-[21.75px]">
                    <div className="-skew-x-5 flex-none">
                      <div className="bg-[#1868db] h-[20.076px] overflow-clip relative rounded-[5.01px] w-[20px]">
                        <div className="absolute flex h-[5.77px] items-center justify-center left-[4.61px] top-[2.18px] w-[9.987px]">
                          <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                            <div className="bg-[white] h-[2.006px] relative rounded-[4.008px] w-[10.006px]" />
                          </div>
                        </div>
                        <div className="absolute flex h-[4.986px] items-center justify-center left-[4.61px] top-[6.98px] w-[8.146px]">
                          <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                            <div className="bg-[white] h-[2.006px] relative rounded-[4.008px] w-[8.005px]" />
                          </div>
                        </div>
                        <div className="absolute flex h-[4.201px] items-center justify-center left-[4.61px] top-[11.78px] w-[6.304px]">
                          <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                            <div className="bg-[white] h-[2.006px] relative rounded-[4.008px] w-[6.004px]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start relative shrink-0">
                  <p className="font-bold leading-[18px] relative shrink-0 landing-ink text-[12px] tracking-[-0.36px] whitespace-nowrap">
                    Evyplex
                  </p>
                </div>
              </Link>
              <div className="flex gap-[10px] items-center relative shrink-0">
                <div className="bg-[#dfe6e2] relative rounded-[6.5px] shrink-0 size-[13px]" />
                <div className="bg-[#dfe6e2] relative rounded-[6.5px] shrink-0 size-[13px]" />
                <div className="bg-[#dceae4] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[12.5px] shrink-0 size-[25px]">
                  <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[7px] text-[#215443] whitespace-nowrap">
                    GC
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[__87px_811px] grid-rows-[_438px] min-h-[438px] relative shrink-0 w-full">
              <div className="bg-[#101214] col-1 flex flex-col gap-[14px] items-start justify-self-stretch px-[13px] py-[25px] relative row-1 self-stretch shrink-0">
                <div className="bg-[#87a99d] h-[6px] relative rounded-[5px] shrink-0 w-[51px]" />
                <div className="bg-[#335046] h-[6px] relative rounded-[5px] shrink-0 w-[51px]" />
                <div className="bg-[#335046] h-[6px] relative rounded-[5px] shrink-0 w-[51px]" />
                <div className="flex flex-col items-start py-[6px] relative shrink-0 w-full">
                  <div className="bg-[#365148] h-px relative shrink-0 w-full" />
                </div>
                <div className="bg-[#335046] h-[6px] relative rounded-[5px] shrink-0 w-[51px]" />
                <div className="bg-[#335046] h-[6px] relative rounded-[5px] shrink-0 w-[51px]" />
              </div>
              <div className="landing-recess col-2 flex flex-col items-start justify-self-stretch px-[22px] py-[24px] relative row-1 self-stretch shrink-0">
                <div className="flex items-center justify-between relative shrink-0 w-full">
                  <div className="flex flex-col gap-[4px] items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] tracking-[0.4px] whitespace-nowrap">
                        RELEASE EVIDENCE
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-serif leading-[21px] relative shrink-0 landing-ink text-[14px] whitespace-nowrap">
                        Lumen Pay · Release 2.4
                      </p>
                    </div>
                  </div>
                  <Link
                    className="bg-[#1868db] flex items-center px-[9px] py-[7px] relative rounded-[4px] shrink-0"
                    href="/freeze"
                  >
                    <p className=" leading-[9px] relative shrink-0 text-[6px] text-[white] text-center whitespace-nowrap">
                      Freeze snapshot
                    </p>
                  </Link>
                </div>
                <div className="flex flex-col items-start pt-[17px] relative shrink-0 w-full">
                  <div className="gap-x-[8px] gap-y-[8px] grid grid-cols-[___315.62px_217.69px_217.69px] grid-rows-[_79px] relative shrink-0 w-full">
                    <div className="landing-card border-[1px] landing-border border-solid col-1 flex gap-[11px] items-center justify-self-stretch min-h-[77px] p-[12px] relative rounded-[5px] row-1 self-stretch shrink-0">
                      <div className="coverage-score flex items-center justify-center relative rounded-[26.5px] shrink-0 size-[53px]">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-serif font-bold leading-[21px] relative shrink-0 landing-ink text-[14px] whitespace-nowrap">
                            89
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] tracking-[0.4px] whitespace-nowrap">
                            %
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col h-[40px] items-start relative shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] tracking-[0.4px] whitespace-nowrap">
                            RELEASE COVERAGE
                          </p>
                        </div>
                        <div className="flex flex-col items-start pt-[7px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[11px] items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[10.5px] relative shrink-0 landing-ink text-[7px] whitespace-nowrap">
                              34 of 38 chains complete
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[7px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start relative shrink-0 w-full">
                            <p className=" leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                              7% since last rebuild
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="landing-card border-[1px] landing-border border-solid col-2 flex flex-col items-start justify-self-stretch min-h-[77px] p-[12px] relative rounded-[5px] row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] tracking-[0.4px] whitespace-nowrap">
                          OPEN GAPS
                        </p>
                      </div>
                      <div className="flex flex-col h-[35px] items-start pt-[5px] relative shrink-0 w-[191.688px]">
                        <p className="font-serif leading-[30px] relative shrink-0 landing-ink text-[20px] whitespace-nowrap">
                          4
                        </p>
                      </div>
                      <div className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 landing-red text-[5px] whitespace-nowrap">
                            2 Critical · 2 High
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="landing-card border-[1px] landing-border border-solid col-3 flex flex-col items-start justify-self-stretch min-h-[77px] p-[12px] relative rounded-[5px] row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] tracking-[0.4px] whitespace-nowrap">
                          COMPLETE CHAINS
                        </p>
                      </div>
                      <div className="flex flex-col h-[35px] items-start pt-[5px] relative shrink-0 w-[191.688px]">
                        <p className="font-serif leading-[30px] relative shrink-0 landing-ink text-[20px] whitespace-nowrap">
                          34
                        </p>
                      </div>
                      <div className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] whitespace-nowrap">
                            of 38 changes
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                  <div className="landing-card border-[1px] landing-border border-solid flex flex-col items-start p-[12px] relative rounded-[5px] shrink-0 w-full">
                    <div className="flex items-center justify-between relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className="font-bold leading-[10.5px] relative shrink-0 landing-ink text-[7px] whitespace-nowrap">
                          Evidence chain
                        </p>
                      </div>
                      <div className="landing-tint flex flex-col items-start px-[5px] py-[3px] relative rounded-[5px] shrink-0">
                        <p className="font-bold leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                          6 of 7 links verified
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-[7px] h-[71px] items-start pt-[11px] relative shrink-0 w-[741px]">
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/686223c45bf4b578.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Requirement
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              PAYREQ-31
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.92px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/686223c45bf4b578.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Work item
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              PAY-138
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.93px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/686223c45bf4b578.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Pull request
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              #281
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.93px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-error border-[#e5b9b5] border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="bg-[#ffeceb] grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/82cd9f3a1b87ec41.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Peer review
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-red text-[5px] whitespace-nowrap">
                              Missing
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.93px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/686223c45bf4b578.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Build
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              #991
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.93px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-start min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="flex flex-col items-end overflow-clip relative shrink-0 w-full">
                          <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/686223c45bf4b578.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Deployment
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              prod-482
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#9aaba4] border-solid border-t-[1px] h-px left-[98.93px] top-[29px] w-[7px]" />
                      </div>
                      <div className="landing-border border-b-[1px] border-l-[1px] border-r-[1px] border-solid border-t-2 flex flex-[86_0_0] flex-col h-[60px] items-end min-w-[100px] p-[6px] relative rounded-[4px]">
                        <div className="landing-tint grid grid-cols-[_11px] grid-rows-[_11px] relative rounded-[5.5px] shrink-0 size-[11px]">
                          <div
                            className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[9px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/686223c45bf4b578.svg"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[6px] items-start relative shrink-0 w-full">
                            <p className=" leading-[6px] relative shrink-0 text-[4px] landing-muted whitespace-nowrap">
                              Approval
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                          <div className="flex flex-col h-[8px] items-start overflow-clip relative shrink-0 w-full">
                            <p className="font-bold leading-[7.5px] relative shrink-0 landing-ink text-[5px] whitespace-nowrap">
                              CAB-118
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                  <div className="landing-card border-[1px] landing-border border-solid flex flex-col h-[93px] items-start overflow-clip relative rounded-[5px] shrink-0 w-full">
                    <div className="landing-border border-b-[1px] border-solid grid grid-cols-[___52px_658.27px_32.73px] grid-rows-[_13.50px] h-[31px] px-[11px] py-[8px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-bold leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                          PAY-142
                        </p>
                      </div>
                      <div className="col-2 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] whitespace-nowrap">
                          Add merchant payout scheduling
                        </p>
                      </div>
                      <div className="landing-tint col-3 flex flex-col h-[14px] items-start justify-self-stretch px-[5px] py-[3px] relative rounded-[7px] row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                          Complete
                        </p>
                      </div>
                    </div>
                    <div className="landing-border border-b-[1px] border-solid grid grid-cols-[___52px_668.61px_22.39px] grid-rows-[_13.50px] h-[31px] px-[11px] py-[8px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-bold leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                          PAY-138
                        </p>
                      </div>
                      <div className="col-2 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] whitespace-nowrap">
                          Update transaction risk threshold
                        </p>
                      </div>
                      <div className="bg-[#ffeceb] col-3 flex flex-col h-[14px] items-start justify-self-stretch px-[5px] py-[3px] relative rounded-[7px] row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-red text-[5px] whitespace-nowrap">
                          1 gap
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-[___52px_668.61px_22.39px] grid-rows-[_13.50px] h-[30px] px-[11px] py-[8px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-bold leading-[7.5px] relative shrink-0 landing-blue text-[5px] whitespace-nowrap">
                          PAY-135
                        </p>
                      </div>
                      <div className="col-2 flex flex-col h-[8px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-muted text-[5px] whitespace-nowrap">
                          Enforce MFA for finance admins
                        </p>
                      </div>
                      <div className="bg-[#ffeceb] col-3 flex flex-col h-[14px] items-start justify-self-stretch px-[5px] py-[3px] relative rounded-[7px] row-1 self-center shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 landing-red text-[5px] whitespace-nowrap">
                          1 gap
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
