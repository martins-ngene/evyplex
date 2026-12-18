import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Period() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_1038.50px] h-[1038.5px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Period" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[164.063px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[164.063px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Period evidence
                  </p>
                </div>
              </div>
              <div className="flex gap-[7px] items-center relative shrink-0">
                <div
                  className="bg-[white] grid grid-cols-[_31px] grid-rows-[_31px] relative rounded-[7px] shrink-0 size-[31px]"
                  tabIndex={0}
                  role="button"
                  data-action="search"
                  aria-label="Search"
                >
                  <div
                    className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/9d829706c5fce943.svg"
                    />
                  </div>
                </div>
                <Link
                  className="bg-[white] grid grid-cols-[_31px] grid-rows-[_31px] relative rounded-[7px] shrink-0 size-[31px]"
                  href="/#chain"
                  aria-label="Help"
                >
                  <div
                    className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/840b27b2b9629b0e.svg"
                    />
                  </div>
                </Link>
                <div className="flex items-start px-[6px] relative shrink-0">
                  <div className="bg-[#dde3e0] h-[23px] relative shrink-0 w-px" />
                </div>
                <Link
                  className="bg-[#d9e8e2] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[14.5px] shrink-0 size-[29px]"
                  href="/settings"
                >
                  <p className="col-1 font-extrabold justify-self-center leading-[13.5px] relative row-1 self-center shrink-0 text-[#1e4a3d] text-[9px] text-center whitespace-nowrap">
                    GC
                  </p>
                </Link>
              </div>
            </div>
            <div className="bg-[#fafbfa] border-[#dcdfe4] border-b-[1px] border-solid flex h-[57px] items-center justify-between min-h-[57px] px-[32px] py-[9px] relative shrink-0 w-full">
              <div className="flex gap-[8px] items-center relative shrink-0">
                <div className="flex flex-col items-start relative shrink-0">
                  <p className="font-bold leading-[12px] relative shrink-0 text-[#74817c] text-[8px] whitespace-nowrap">
                    Audit period
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d3dcd7] border-[1px] border-solid flex gap-[7px] h-[32px] items-center px-[10px] relative rounded-[6px] shrink-0"
                  data-part="Button"
                >
                  <p className="font-bold leading-[12px] relative shrink-0 text-[#2e443b] text-[8px] text-center whitespace-nowrap">
                    Sep 1, 2026
                  </p>
                  <div className="flex flex-col items-center relative shrink-0">
                    <p className="font-bold leading-[12px] relative shrink-0 text-[#8c9993] text-[8px] text-center whitespace-nowrap">
                      →
                    </p>
                  </div>
                  <p className="font-bold leading-[12px] relative shrink-0 text-[#2e443b] text-[8px] text-center whitespace-nowrap">
                    Dec 31, 2026
                  </p>
                  <div
                    className="relative shrink-0 size-[13px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/3efe4ba4656aebb4.svg"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start relative shrink-0">
                  <p className=" leading-[10.5px] relative shrink-0 text-[#87938e] text-[7px] whitespace-nowrap">
                    122 days · 4 releases
                  </p>
                </div>
              </div>
              <div className="flex gap-[8px] items-center relative shrink-0">
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="refresh"
                >
                  <div
                    className="relative shrink-0 size-[14px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/29530186f5f14b46.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                    Refresh period
                  </p>
                </div>
                <Link
                  className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  href="/export"
                >
                  <div
                    className="relative shrink-0 size-[14px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/1f32d78a3c33fc88.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[white] text-[11px] text-center whitespace-nowrap">
                    Create period pack
                  </p>
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-start max-w-[1400px] pb-[40px] pt-[23px] px-[32px] relative shrink-0 w-full">
              <div className="flex items-center justify-between relative shrink-0 w-full">
                <div className="flex flex-col items-start relative shrink-0 w-[322.047px]">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                      SOC 2 · CC8.1
                    </p>
                  </div>
                  <div
                    className="flex flex-col h-[39px] items-start pt-[4px] relative shrink-0 w-[322.047px]"
                    data-part="Heading 2"
                    role="heading"
                    aria-level={2}
                  >
                    <p className="font-serif leading-[34.5px] relative shrink-0 text-[#101214] text-[23px] whitespace-nowrap">
                      Q4 change evidence
                    </p>
                  </div>
                  <div className="flex flex-col h-[16px] items-start pt-[4px] relative shrink-0 w-[322.047px]">
                    <p className=" leading-[12px] relative shrink-0 text-[#74827c] text-[8px] whitespace-nowrap">
                      A consolidated view of production change evidence across
                      the selected audit period.
                    </p>
                  </div>
                </div>
                <div className="bg-[#e9f2ff] flex gap-[5px] items-center px-[9px] py-[6px] relative rounded-[5px] shrink-0">
                  <div
                    className="relative shrink-0 size-[14px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/6df91b35c544d147.svg"
                    />
                  </div>
                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#1868db] text-[7px] whitespace-nowrap">
                    4 releases have frozen snapshots
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div
                  className="gap-x-[11px] gap-y-[11px] grid grid-cols-[____231.75px_231.75px_231.75px_231.75px] grid-rows-[_110px] relative shrink-0 w-full"
                  data-part="Section"
                >
                  <div
                    className="bg-[white] border-[1px] border-[#dfe5e1] border-solid col-1 gap-x-[10px] gap-y-[10px] grid grid-cols-[__31px_158.75px] grid-rows-[__57.25px_10.75px] justify-self-stretch min-h-[110px] p-[15px] relative rounded-[8px] row-1 self-stretch shrink-0"
                    data-part="Article"
                  >
                    <div className="bg-[#edf1ef] col-1 grid grid-cols-[_31px] grid-rows-[_31px] justify-self-start relative rounded-[6px] row-1 self-start shrink-0 size-[31px]">
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/c162ebbcb1169b61.svg"
                        />
                      </div>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#84908b] text-[5px] tracking-[0.35px] whitespace-nowrap">
                          PRODUCTION CHANGES
                        </p>
                      </div>
                      <div className="flex flex-col h-[39px] items-start pt-[3px] relative shrink-0 w-[158.75px]">
                        <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] whitespace-nowrap">
                          120
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[#7a8882] text-[6px] whitespace-nowrap">
                          Across 4 releases
                        </p>
                      </div>
                    </div>
                    <div className="col-[1/span_2] flex flex-col h-[9px] items-start justify-self-stretch relative row-2 self-end shrink-0">
                      <p className=" leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                        +18% vs prior period
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[white] border-[1px] border-[#dfe5e1] border-solid col-2 gap-x-[10px] gap-y-[10px] grid grid-cols-[__31px_158.75px] grid-rows-[__57.25px_10.75px] justify-self-stretch min-h-[110px] p-[15px] relative rounded-[8px] row-1 self-stretch shrink-0"
                    data-part="Article"
                  >
                    <div className="bg-[#e9f2ff] col-1 grid grid-cols-[_31px] grid-rows-[_31px] justify-self-start relative rounded-[6px] row-1 self-start shrink-0 size-[31px]">
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/bb2dc5e14b557cfd.svg"
                        />
                      </div>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#84908b] text-[5px] tracking-[0.35px] whitespace-nowrap">
                          PERIOD COVERAGE
                        </p>
                      </div>
                      <div className="flex flex-col h-[39px] items-start pt-[3px] relative shrink-0 w-[158.75px]">
                        <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] whitespace-nowrap">
                          95%
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[#7a8882] text-[6px] whitespace-nowrap">
                          114 complete chains
                        </p>
                      </div>
                    </div>
                    <div className="col-[1/span_2] flex flex-col h-[9px] items-start justify-self-stretch relative row-2 self-end shrink-0">
                      <p className=" leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                        +6% since Sep 1
                      </p>
                    </div>
                  </div>
                  <div
                    className="bg-[white] border-[1px] border-[#dfe5e1] border-solid col-3 gap-x-[10px] gap-y-[10px] grid grid-cols-[__31px_158.75px] grid-rows-[__55.75px_12.25px] justify-self-stretch min-h-[110px] p-[15px] relative rounded-[8px] row-1 self-stretch shrink-0"
                    data-part="Article"
                  >
                    <div className="bg-[#ffeceb] col-1 grid grid-cols-[_31px] grid-rows-[_31px] justify-self-start relative rounded-[6px] row-1 self-start shrink-0 size-[31px]">
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/b5a46a49cd6e6f0a.svg"
                        />
                      </div>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#84908b] text-[5px] tracking-[0.35px] whitespace-nowrap">
                          OPEN GAPS
                        </p>
                      </div>
                      <div className="flex flex-col h-[39px] items-start pt-[3px] relative shrink-0 w-[158.75px]">
                        <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] whitespace-nowrap">
                          6
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[#7a8882] text-[6px] whitespace-nowrap">
                          2 Critical · 4 High
                        </p>
                      </div>
                    </div>
                    <Link
                      className="col-[1/span_2] flex gap-[4px] items-center justify-self-stretch relative row-2 self-end shrink-0"
                      href="/issue"
                    >
                      <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                        Review
                      </p>
                      <div
                        className="relative shrink-0 size-[12px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/d1977cb2a20a2d11.svg"
                        />
                      </div>
                    </Link>
                  </div>
                  <div
                    className="bg-[white] border-[1px] border-[#dfe5e1] border-solid col-4 gap-x-[10px] gap-y-[10px] grid grid-cols-[__31px_158.75px] grid-rows-[__55.75px_12.25px] justify-self-stretch min-h-[110px] p-[15px] relative rounded-[8px] row-1 self-stretch shrink-0"
                    data-part="Article"
                  >
                    <div className="bg-[#fff3eb] col-1 grid grid-cols-[_31px] grid-rows-[_31px] justify-self-start relative rounded-[6px] row-1 self-start shrink-0 size-[31px]">
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[18px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/d242e68915c5ad63.svg"
                        />
                      </div>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#84908b] text-[5px] tracking-[0.35px] whitespace-nowrap">
                          ACCEPTED RISKS
                        </p>
                      </div>
                      <div className="flex flex-col h-[39px] items-start pt-[3px] relative shrink-0 w-[158.75px]">
                        <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] whitespace-nowrap">
                          2
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[#7a8882] text-[6px] whitespace-nowrap">
                          Both documented
                        </p>
                      </div>
                    </div>
                    <Link
                      className="col-[1/span_2] flex gap-[4px] items-center justify-self-stretch relative row-2 self-end shrink-0"
                      href="/packs"
                    >
                      <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                        View register
                      </p>
                      <div
                        className="relative shrink-0 size-[12px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/d1977cb2a20a2d11.svg"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="gap-x-[12px] gap-y-[12px] grid grid-cols-[__568.80px_379.20px] grid-rows-[_303px] relative shrink-0 w-full">
                <div className="col-1 flex flex-col items-start justify-self-stretch pt-[14px] relative row-1 self-stretch shrink-0">
                  <div
                    className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col h-[289px] items-start relative rounded-[6px] shrink-0 w-[568.797px]"
                    data-part="Section"
                  >
                    <div className="border-[#e5eae7] border-b-[1px] border-solid flex items-center justify-between min-h-[60px] px-[18px] py-[14px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-[211.109px]">
                        <div
                          className="flex flex-col items-start relative shrink-0 w-full"
                          data-part="Heading 2"
                          role="heading"
                          aria-level={2}
                        >
                          <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                            Coverage over time
                          </p>
                        </div>
                        <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[211.109px]">
                          <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                            Release coverage at the time each snapshot was
                            frozen
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-[5px] items-center relative shrink-0">
                        <div className="bg-[#1868db] relative rounded-[3.5px] shrink-0 size-[7px]" />
                        <p className=" leading-[9px] relative shrink-0 text-[#75837d] text-[6px] whitespace-nowrap">
                          Release coverage
                        </p>
                        <div className="flex items-start pl-[7px] relative shrink-0">
                          <div className="bg-[#9faea7] relative rounded-[3.5px] shrink-0 size-[7px]" />
                        </div>
                        <p className=" leading-[9px] relative shrink-0 text-[#75837d] text-[6px] whitespace-nowrap">
                          Target 100%
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-[__35px_495.80px] grid-rows-[_194px] h-[225px] pb-[13px] pt-[18px] px-[18px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col items-start justify-between justify-self-stretch pb-[18px] relative row-1 self-stretch shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#909c97] text-[5px] whitespace-nowrap">
                            100%
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#909c97] text-[5px] whitespace-nowrap">
                            75%
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#909c97] text-[5px] whitespace-nowrap">
                            50%
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#909c97] text-[5px] whitespace-nowrap">
                            25%
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#909c97] text-[5px] whitespace-nowrap">
                            0%
                          </p>
                        </div>
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <div
                          className="h-[176px] relative shrink-0 w-full"
                          data-part="Icon"
                        >
                          <div className="absolute inset-[13.16%_3.33%_0_3.33%]">
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/7be8bbf6dfabc620.svg"
                            />
                          </div>
                          <div className="absolute inset-[13.16%_3.33%_64.21%_3.33%]">
                            <div className="absolute inset-[-3.27%_0_-3.31%_0]">
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="block max-w-none size-full"
                                src="/design/4ba5c06361bc7dff.svg"
                              />
                            </div>
                          </div>
                          <div className="absolute contents inset-[10.53%_2.5%_61.58%_2.5%]">
                            <div className="absolute inset-[28.95%_95.83%_65.79%_2.5%]">
                              <div className="absolute inset-[-14.17%_-15.88%]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="block max-w-none size-full"
                                  src="/design/eb335baf64725abb.svg"
                                />
                              </div>
                            </div>
                            <div className="absolute inset-[33.16%_65.83%_61.58%_32.5%]">
                              <div className="absolute inset-[-14.17%_-15.88%]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="block max-w-none size-full"
                                  src="/design/eb335baf64725abb.svg"
                                />
                              </div>
                            </div>
                            <div className="absolute inset-[21.05%_34.17%_73.68%_64.17%]">
                              <div className="absolute inset-[-14.17%_-15.88%]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="block max-w-none size-full"
                                  src="/design/eb335baf64725abb.svg"
                                />
                              </div>
                            </div>
                            <div className="absolute inset-[10.53%_2.5%_84.21%_95.83%]">
                              <div className="absolute inset-[-14.17%_-15.88%]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="block max-w-none size-full"
                                  src="/design/eb335baf64725abb.svg"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex h-[13.5px] items-start justify-between pt-[6px] relative shrink-0 w-full">
                          <div className="flex flex-col h-full items-start relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#74827c] text-[5px] whitespace-nowrap">
                              Sep · 2.1
                            </p>
                          </div>
                          <div className="flex flex-col h-full items-start relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#74827c] text-[5px] whitespace-nowrap">
                              Oct · 2.2
                            </p>
                          </div>
                          <div className="flex flex-col h-full items-start relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#74827c] text-[5px] whitespace-nowrap">
                              Nov · 2.3
                            </p>
                          </div>
                          <div className="flex flex-col h-full items-start relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#74827c] text-[5px] whitespace-nowrap">
                              Dec · 2.4
                            </p>
                          </div>
                        </div>
                        <div className="absolute border-[#b1bdb7] border-dashed border-t-[1px] h-px left-0 top-0 w-[495.797px]" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-2 flex flex-col items-start justify-self-stretch pt-[14px] relative row-1 self-stretch shrink-0">
                  <div
                    className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col h-[289px] items-start relative rounded-[6px] shrink-0 w-[379.203px]"
                    data-part="Section"
                  >
                    <div className="border-[#e5eae7] border-b-[1px] border-solid flex items-center justify-between min-h-[60px] px-[18px] py-[14px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-[125.297px]">
                        <div
                          className="flex flex-col items-start relative shrink-0 w-full"
                          data-part="Heading 2"
                          role="heading"
                          aria-level={2}
                        >
                          <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                            Gaps by rule
                          </p>
                        </div>
                        <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[125.297px]">
                          <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                            Open gaps in the selected period
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start px-[16px] py-[8px] relative shrink-0 w-full">
                      <div className="border-[#e9edeb] border-b-[1px] border-solid flex gap-[9px] h-[47px] items-center min-h-[47px] relative shrink-0 w-[345.203px]">
                        <div className="bg-[#ffeceb] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[5px] shrink-0 size-[25px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#c9372c] text-[8px] whitespace-nowrap">
                            2
                          </p>
                        </div>
                        <div className="flex flex-[289.203_0_0] flex-col items-start min-w-px relative">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Independent peer review
                            </p>
                          </div>
                          <div className="flex flex-col h-[11px] items-start pt-[2px] relative shrink-0 w-[289.203px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#81908a] text-[6px] whitespace-nowrap">
                              Critical · 2 affected changes
                            </p>
                          </div>
                        </div>
                        <div
                          className="relative shrink-0 size-[13px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/19273b524df4913d.svg"
                          />
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid flex gap-[9px] h-[47px] items-center min-h-[47px] relative shrink-0 w-[345.203px]">
                        <div className="bg-[#fff3eb] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[5px] shrink-0 size-[25px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#a54800] text-[8px] whitespace-nowrap">
                            2
                          </p>
                        </div>
                        <div className="flex flex-[289.203_0_0] flex-col items-start min-w-px relative">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Approved requirement
                            </p>
                          </div>
                          <div className="flex flex-col h-[11px] items-start pt-[2px] relative shrink-0 w-[289.203px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#81908a] text-[6px] whitespace-nowrap">
                              High · 2 affected changes
                            </p>
                          </div>
                        </div>
                        <div
                          className="relative shrink-0 size-[13px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/19273b524df4913d.svg"
                          />
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid flex gap-[9px] h-[47px] items-center min-h-[47px] relative shrink-0 w-[345.203px]">
                        <div className="bg-[#ffeceb] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[5px] shrink-0 size-[25px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#c9372c] text-[8px] whitespace-nowrap">
                            1
                          </p>
                        </div>
                        <div className="flex flex-[289.203_0_0] flex-col items-start min-w-px relative">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Production approval
                            </p>
                          </div>
                          <div className="flex flex-col h-[11px] items-start pt-[2px] relative shrink-0 w-[289.203px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#81908a] text-[6px] whitespace-nowrap">
                              Critical · 1 affected change
                            </p>
                          </div>
                        </div>
                        <div
                          className="relative shrink-0 size-[13px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/19273b524df4913d.svg"
                          />
                        </div>
                      </div>
                      <div className="flex gap-[9px] h-[47px] items-center min-h-[47px] relative shrink-0 w-[345.203px]">
                        <div className="bg-[#fff3eb] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[5px] shrink-0 size-[25px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#a54800] text-[8px] whitespace-nowrap">
                            1
                          </p>
                        </div>
                        <div className="flex flex-[289.203_0_0] flex-col items-start min-w-px relative">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Successful build
                            </p>
                          </div>
                          <div className="flex flex-col h-[11px] items-start pt-[2px] relative shrink-0 w-[289.203px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#81908a] text-[6px] whitespace-nowrap">
                              High · 1 affected change
                            </p>
                          </div>
                        </div>
                        <div
                          className="relative shrink-0 size-[13px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/19273b524df4913d.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start pt-[14px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start relative rounded-[6px] shrink-0 w-full"
                  data-part="Section"
                >
                  <div className="border-[#e5eae7] border-b-[1px] border-solid flex items-center justify-between min-h-[60px] px-[18px] py-[14px] relative shrink-0 w-full">
                    <div className="flex flex-col items-start relative shrink-0 w-[209.969px]">
                      <div
                        className="flex flex-col items-start relative shrink-0 w-full"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                          Releases in this period
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[209.969px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                          Frozen release evidence included in the Q4 audit scope
                        </p>
                      </div>
                    </div>
                    <Link
                      className="flex gap-[5px] items-center relative shrink-0"
                      href="/preview"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        Preview period report
                      </p>
                      <div
                        className="relative shrink-0 size-[13px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/87723448a0205466.svg"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="flex flex-col h-[219.5px] items-start overflow-clip relative shrink-0 w-full">
                    <div
                      className="grid grid-cols-[________148.88px_121.47px_100.78px_157.89px_109.97px_141.84px_109.97px_67.20px] grid-rows-[_____31px_47px_47px_47px_47px] h-[219.5px] min-w-[690px] relative shrink-0 w-full"
                      data-part="Table"
                    >
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-1 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[148.875px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Release
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-2 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[121.469px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Frozen date
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-3 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[100.781px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Changes
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-4 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[157.891px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Coverage
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-5 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[109.969px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Open gaps
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-6 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[141.844px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Accepted risks
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-7 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[109.969px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Snapshot
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-8 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[67.203px]" />
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[148.875px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[112.875px]">
                          <div className="bg-[#deebff] grid grid-cols-[_22px] grid-rows-[_22px] relative rounded-[4px] shrink-0 size-[22px]">
                            <p className="col-1 font-extrabold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#0747a6] text-[6px] whitespace-nowrap">
                              PAY
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                              Release 2.4
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[121.469px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Dec 12, 2026
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[100.781px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          38
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[157.891px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[121.891px]">
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#66766f] text-[7px] whitespace-nowrap">
                              100%
                            </p>
                          </div>
                          <div className="bg-[#e4e9e6] flex flex-col h-[4px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[55px]">
                            <div className="bg-[#1868db] h-[4px] relative shrink-0 w-full" />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-2 shrink-0 w-[109.969px]">
                        <div className="bg-[#e9f2ff] grid-cols-[_20px] grid-rows-[_20px] h-[20px] inline-grid min-w-[20px] relative rounded-[4px] shrink-0">
                          <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#1868db] text-[7px] whitespace-nowrap">
                            0
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[141.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          1
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-7 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-2 shrink-0 w-[109.969px]">
                        <div className="bg-[#edf1ef] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[4px] shrink-0">
                          <div
                            className="relative shrink-0 size-[10px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/c9eff787a4f8f8aa.svg"
                            />
                          </div>
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#52675e] text-[6px] whitespace-nowrap">
                            Frozen
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-8 flex flex-col h-[47px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-2 shrink-0 w-[67.203px]">
                        <div
                          className="relative shrink-0 size-[14px]"
                          data-part="Button"
                        >
                          <div
                            className="absolute left-0 size-[14px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/f2e0fc99acdf8091.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[148.875px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[112.875px]">
                          <div className="bg-[#deebff] grid grid-cols-[_22px] grid-rows-[_22px] relative rounded-[4px] shrink-0 size-[22px]">
                            <p className="col-1 font-extrabold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#0747a6] text-[6px] whitespace-nowrap">
                              PAY
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                              Release 2.3
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[121.469px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Nov 18, 2026
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[100.781px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          31
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[157.891px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[121.891px]">
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#66766f] text-[7px] whitespace-nowrap">
                              97%
                            </p>
                          </div>
                          <div className="bg-[#e4e9e6] flex flex-col h-[4px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[55px]">
                            <div className="bg-[#1868db] h-[4px] relative shrink-0 w-[53.344px]" />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-3 shrink-0 w-[109.969px]">
                        <div className="bg-[#ffeceb] grid-cols-[_20px] grid-rows-[_20px] h-[20px] inline-grid min-w-[20px] relative rounded-[4px] shrink-0">
                          <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                            1
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[141.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          0
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-7 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-3 shrink-0 w-[109.969px]">
                        <div className="bg-[#edf1ef] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[4px] shrink-0">
                          <div
                            className="relative shrink-0 size-[10px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/c9eff787a4f8f8aa.svg"
                            />
                          </div>
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#52675e] text-[6px] whitespace-nowrap">
                            Frozen
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-8 flex flex-col h-[47px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-3 shrink-0 w-[67.203px]">
                        <div
                          className="relative shrink-0 size-[14px]"
                          data-part="Button"
                        >
                          <div
                            className="absolute left-0 size-[14px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/f2e0fc99acdf8091.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[148.875px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[112.875px]">
                          <div className="bg-[#deebff] grid grid-cols-[_22px] grid-rows-[_22px] relative rounded-[4px] shrink-0 size-[22px]">
                            <p className="col-1 font-extrabold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#0747a6] text-[6px] whitespace-nowrap">
                              PAY
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                              Release 2.2
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[121.469px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Oct 22, 2026
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[100.781px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          27
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[157.891px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[121.891px]">
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#66766f] text-[7px] whitespace-nowrap">
                              89%
                            </p>
                          </div>
                          <div className="bg-[#e4e9e6] flex flex-col h-[4px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[55px]">
                            <div className="bg-[#1868db] h-[4px] relative shrink-0 w-[48.938px]" />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-4 shrink-0 w-[109.969px]">
                        <div className="bg-[#ffeceb] grid-cols-[_20px] grid-rows-[_20px] h-[20px] inline-grid min-w-[20px] relative rounded-[4px] shrink-0">
                          <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                            3
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[141.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          1
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-7 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-4 shrink-0 w-[109.969px]">
                        <div className="bg-[#edf1ef] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[4px] shrink-0">
                          <div
                            className="relative shrink-0 size-[10px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/c9eff787a4f8f8aa.svg"
                            />
                          </div>
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#52675e] text-[6px] whitespace-nowrap">
                            Frozen
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-8 flex flex-col h-[47px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-4 shrink-0 w-[67.203px]">
                        <div
                          className="relative shrink-0 size-[14px]"
                          data-part="Button"
                        >
                          <div
                            className="absolute left-0 size-[14px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/f2e0fc99acdf8091.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[148.875px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[112.875px]">
                          <div className="bg-[#deebff] grid grid-cols-[_22px] grid-rows-[_22px] relative rounded-[4px] shrink-0 size-[22px]">
                            <p className="col-1 font-extrabold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#0747a6] text-[6px] whitespace-nowrap">
                              PAY
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                              Release 2.1
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[121.469px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Sep 14, 2026
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[100.781px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          24
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[157.891px]">
                        <div className="flex gap-[7px] items-center relative shrink-0 w-[121.891px]">
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#66766f] text-[7px] whitespace-nowrap">
                              92%
                            </p>
                          </div>
                          <div className="bg-[#e4e9e6] flex flex-col h-[4px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[55px]">
                            <div className="bg-[#1868db] h-[4px] relative shrink-0 w-[50.594px]" />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-5 shrink-0 w-[109.969px]">
                        <div className="bg-[#ffeceb] grid-cols-[_20px] grid-rows-[_20px] h-[20px] inline-grid min-w-[20px] relative rounded-[4px] shrink-0">
                          <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                            2
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[47px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[141.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          0
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-7 flex flex-col h-[47px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-5 shrink-0 w-[109.969px]">
                        <div className="bg-[#edf1ef] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[4px] shrink-0">
                          <div
                            className="relative shrink-0 size-[10px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/c9eff787a4f8f8aa.svg"
                            />
                          </div>
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#52675e] text-[6px] whitespace-nowrap">
                            Frozen
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-8 flex flex-col h-[47px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-5 shrink-0 w-[67.203px]">
                        <div
                          className="relative shrink-0 size-[14px]"
                          data-part="Button"
                        >
                          <div
                            className="absolute left-0 size-[14px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/f2e0fc99acdf8091.svg"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#e0e5e2] border-solid border-t-[1px] flex h-[47.5px] items-start justify-between px-[32px] py-[18px] relative shrink-0 w-full">
              <div className="flex flex-col h-full items-start relative shrink-0">
                <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                  Evyplex provides evidence-gathering tools, not compliance
                  certification.
                </p>
              </div>
              <div className="flex flex-col h-full items-start relative shrink-0">
                <p className=" leading-[0] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                  <span className=" leading-[10.5px]">{`Data refreshed from Atlassian · `}</span>
                  <span className=" leading-[10.5px] text-[#59736a]">{`Privacy & security`}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
