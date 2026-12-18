import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Dashboard() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_909.09px] h-[909.094px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Dashboard" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[178.75px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[178.75px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Release evidence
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
            <div className="bg-[#fafbfa] border-[#dcdfe4] border-b-[1px] border-solid flex h-[57px] items-center justify-between px-[32px] relative shrink-0 w-full">
              <div className="flex gap-[9px] items-center relative shrink-0">
                <div className="flex flex-col items-start relative shrink-0">
                  <p className="font-semibold leading-[13.5px] relative shrink-0 text-[#74817c] text-[9px] whitespace-nowrap">
                    Evidence scope
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d4dcd8] border-[1px] border-solid flex gap-[6px] h-[33px] items-center px-[9px] relative rounded-[6px] shrink-0"
                  data-part="Button"
                >
                  <p className=" leading-[13.5px] relative shrink-0 text-[#67766f] text-[9px] text-center whitespace-nowrap">
                    Release
                  </p>
                  <div className="flex flex-col items-center relative shrink-0">
                    <p className="font-bold leading-[15px] relative shrink-0 text-[#263d35] text-[10px] text-center whitespace-nowrap">
                      2.4
                    </p>
                  </div>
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
                      src="/design/a994fa60f2053a4d.svg"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-[7px] items-center relative shrink-0">
                <div className="flex gap-[5px] h-[15px] items-center pr-[7px] relative shrink-0 w-[98px]">
                  <div
                    className="relative shrink-0 size-[15px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/d0de3712f1ffea00.svg"
                    />
                  </div>
                  <p className=" leading-[13.5px] relative shrink-0 text-[#7c8984] text-[9px] whitespace-nowrap">
                    Rebuilt 2 min ago
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="refresh"
                >
                  <div
                    className="relative shrink-0 size-[15px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/a8e2f274ece2ff0b.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                    Rebuild chains
                  </p>
                </div>
                <Link
                  className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  href="/freeze"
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
                      src="/design/33a2678c768bcdf2.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[white] text-[11px] text-center whitespace-nowrap">
                    Freeze snapshot
                  </p>
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-start max-w-[1500px] pb-[40px] pt-[23px] px-[32px] relative shrink-0 w-full">
              <div
                className="gap-x-[12px] gap-y-[12px] grid grid-cols-[____308px_205.33px_205.33px_205.33px] grid-rows-[_167.09px] relative shrink-0 w-full"
                data-part="Section"
              >
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-1 flex items-start justify-self-stretch min-h-[154px] px-[20px] py-[19px] relative rounded-[6px] row-1 self-stretch shrink-0"
                  data-part="Article"
                >
                  <div className="flex flex-col items-start relative shrink-0 w-[166.25px]">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                        Release coverage
                      </p>
                    </div>
                    <div
                      className="flex flex-col h-[60px] items-start pt-[3px] relative shrink-0 w-[166.25px]"
                      data-part="Heading 2"
                      role="heading"
                      aria-level={2}
                    >
                      <p className="font-bold leading-[57px] relative shrink-0 text-[#101214] text-[38px] whitespace-nowrap">
                        89%
                      </p>
                    </div>
                    <div className="flex flex-col items-start max-w-[180px] pt-[3px] relative shrink-0 w-full">
                      <p className=" leading-[13.05px] relative shrink-0 text-[#6c7b75] text-[9px] w-[166.25px]">
                        34 of 38 chains have no open Critical or High gaps.
                      </p>
                    </div>
                    <div className="flex gap-[3px] h-[23px] items-center pt-[10px] relative shrink-0 w-[166.25px]">
                      <div className="flex flex-col items-start relative shrink-0 size-[13px]">
                        <div className="absolute flex items-center justify-center left-[-2.69px] size-[18.385px] top-[-2.69px]">
                          <div className="-rotate-45 flex-none">
                            <div
                              className="relative size-[13px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/103e50d743ddf2a4.svg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                        7% since last rebuild
                      </p>
                    </div>
                  </div>
                  <div className="h-[108px] relative rounded-[51.897px] shrink-0 w-[99.75px]">
                    <div className="absolute bg-[white] left-[8.88px] rounded-[41px] size-[82px] top-[13px]" />
                    <p className="absolute font-serif  leading-[0] left-[30.92px] text-[#101214] text-[0px] top-[35.25px] whitespace-nowrap">
                      <span className="leading-[37.5px] text-[25px]">89</span>
                      <span className=" leading-[13.5px] text-[#718079] text-[9px]">
                        %
                      </span>
                    </p>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch p-[17px] relative rounded-[6px] row-1 self-stretch shrink-0"
                  data-part="Article"
                >
                  <div className="flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="bg-[#ffeceb] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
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
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className="font-semibold leading-[13.5px] relative shrink-0 text-[9px] text-[#6d7d76] whitespace-nowrap">
                        Open gaps
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col h-[53px] items-start pt-[11px] relative shrink-0 w-[169.328px]">
                    <p className="font-serif leading-[42px] relative shrink-0 text-[#101214] text-[28px] whitespace-nowrap">
                      4
                    </p>
                  </div>
                  <div className="flex gap-[8px] h-[15px] items-start pt-[4px] relative shrink-0 w-[169.328px]">
                    <div className="flex gap-[4px] h-full items-center relative shrink-0">
                      <div className="bg-[#bf3838] relative rounded-[2.5px] shrink-0 size-[5px]" />
                      <p className=" leading-[10.5px] relative shrink-0 text-[#6e7d77] text-[7px] whitespace-nowrap">
                        2 Critical
                      </p>
                    </div>
                    <div className="flex gap-[4px] h-full items-center relative shrink-0">
                      <div className="bg-[#d47b29] relative rounded-[2.5px] shrink-0 size-[5px]" />
                      <p className=" leading-[10.5px] relative shrink-0 text-[#6e7d77] text-[7px] whitespace-nowrap">
                        2 High
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full">
                    <Link
                      className="flex gap-[5px] h-[14px] items-center relative shrink-0 w-full"
                      href="/gaps"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        Review gaps
                      </p>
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
                          src="/design/26e1b9e6f278bce5.svg"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-3 flex flex-col items-start justify-self-stretch p-[17px] relative rounded-[6px] row-1 self-stretch shrink-0"
                  data-part="Article"
                >
                  <div className="flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="bg-[#e9f2ff] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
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
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className="font-semibold leading-[13.5px] relative shrink-0 text-[9px] text-[#6d7d76] whitespace-nowrap">
                        Complete chains
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col h-[53px] items-start pt-[11px] relative shrink-0 w-[169.328px]">
                    <p className="font-serif leading-[42px] relative shrink-0 text-[#101214] text-[28px] whitespace-nowrap">
                      34
                    </p>
                  </div>
                  <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[169.328px]">
                    <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                      of 38 changes in this release
                    </p>
                  </div>
                  <div
                    className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full"
                    data-part="Container:align"
                  >
                    <div className="bg-[#e7ece9] flex flex-col h-[4px] items-start overflow-clip relative rounded-[10px] shrink-0 w-full">
                      <div className="bg-[#1868db] h-[4px] relative rounded-[10px] shrink-0 w-[150.688px]" />
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-4 flex flex-col items-start justify-self-stretch p-[17px] relative rounded-[6px] row-1 self-stretch shrink-0"
                  data-part="Article"
                >
                  <div className="flex gap-[8px] items-center relative shrink-0 w-full">
                    <div className="bg-[#edf1ef] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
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
                          src="/design/ded040eb04743817.svg"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className="font-semibold leading-[13.5px] relative shrink-0 text-[9px] text-[#6d7d76] whitespace-nowrap">
                        Accepted risks
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col h-[53px] items-start pt-[11px] relative shrink-0 w-[169.328px]">
                    <p className="font-serif leading-[42px] relative shrink-0 text-[#101214] text-[28px] whitespace-nowrap">
                      1
                    </p>
                  </div>
                  <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[169.328px]">
                    <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                      Justified by Grace Chen
                    </p>
                  </div>
                  <div className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full">
                    <Link
                      className="flex gap-[5px] h-[14px] items-center relative shrink-0 w-full"
                      href="/gaps"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        View record
                      </p>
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
                          src="/design/26e1b9e6f278bce5.svg"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start pt-[14px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start relative rounded-[6px] shrink-0 w-full"
                  data-part="Section"
                >
                  <div className="border-[#e5eae7] border-b-[1px] border-solid flex items-center justify-between min-h-[60px] px-[18px] py-[14px] relative shrink-0 w-full">
                    <div className="flex flex-col items-start relative shrink-0 w-[156.203px]">
                      <div
                        className="flex flex-col items-start relative shrink-0 w-full"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                          Coverage by evidence rule
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[156.203px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                          Pass rate across all 38 trace chains
                        </p>
                      </div>
                    </div>
                    <Link
                      className="flex gap-[5px] items-center relative shrink-0"
                      href="/controls"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        View controls
                      </p>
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
                          src="/design/26e1b9e6f278bce5.svg"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[_____164.80px_164.80px_164.80px_164.80px_164.81px] grid-rows-[_24px] pb-[19px] pt-[17px] px-[19px] relative shrink-0 w-full">
                    <div className="col-1 gap-x-[7px] gap-y-[7px] grid grid-cols-[__130.69px_27.11px] grid-rows-[__12px_5px] justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          Approved requirement
                        </p>
                      </div>
                      <div className="bg-[#e8ecea] col-1 flex flex-col h-[5px] items-start justify-self-stretch overflow-clip relative rounded-[10px] row-2 self-start shrink-0">
                        <div className="bg-[#d17b35] h-[5px] relative rounded-[10px] shrink-0 w-[126.766px]" />
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          37 / 38
                        </p>
                      </div>
                    </div>
                    <div className="col-2 gap-x-[7px] gap-y-[7px] grid grid-cols-[__130.14px_27.66px] grid-rows-[__12px_5px] justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          Linked pull request
                        </p>
                      </div>
                      <div className="bg-[#e8ecea] col-1 flex flex-col h-[5px] items-start justify-self-stretch overflow-clip relative rounded-[10px] row-2 self-start shrink-0">
                        <div className="bg-[#1868db] h-[5px] relative rounded-[10px] shrink-0 w-full" />
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          38 / 38
                        </p>
                      </div>
                    </div>
                    <div className="col-3 gap-x-[7px] gap-y-[7px] grid grid-cols-[__130.16px_27.64px] grid-rows-[__12px_5px] justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          Independent peer review
                        </p>
                      </div>
                      <div className="bg-[#e8ecea] col-1 flex flex-col h-[5px] items-start justify-self-stretch overflow-clip relative rounded-[10px] row-2 self-start shrink-0">
                        <div className="bg-[#d17b35] h-[5px] relative rounded-[10px] shrink-0 w-[123.641px]" />
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          36 / 38
                        </p>
                      </div>
                    </div>
                    <div className="col-4 gap-x-[7px] gap-y-[7px] grid grid-cols-[__130.14px_27.66px] grid-rows-[__12px_5px] justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          Successful build
                        </p>
                      </div>
                      <div className="bg-[#e8ecea] col-1 flex flex-col h-[5px] items-start justify-self-stretch overflow-clip relative rounded-[10px] row-2 self-start shrink-0">
                        <div className="bg-[#1868db] h-[5px] relative rounded-[10px] shrink-0 w-full" />
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          38 / 38
                        </p>
                      </div>
                    </div>
                    <div className="col-5 gap-x-[7px] gap-y-[7px] grid grid-cols-[__130.70px_27.11px] grid-rows-[__12px_5px] justify-self-stretch relative row-1 self-stretch shrink-0">
                      <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          Production approval
                        </p>
                      </div>
                      <div className="bg-[#e8ecea] col-1 flex flex-col h-[5px] items-start justify-self-stretch overflow-clip relative rounded-[10px] row-2 self-start shrink-0">
                        <div className="bg-[#d17b35] h-[5px] relative rounded-[10px] shrink-0 w-[126.781px]" />
                      </div>
                      <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                          37 / 38
                        </p>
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
                    <div className="flex flex-col items-start relative shrink-0 w-[148.813px]">
                      <div
                        className="flex flex-col items-start relative shrink-0 w-full"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                          Trace chains
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[148.813px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                          Every work item included in release 2.4
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-[6px] items-start relative shrink-0">
                      <div
                        className="bg-[white] border-[#d8dfdc] border-[1px] border-solid flex gap-[5px] h-[29px] items-center px-[8px] relative rounded-[5px] shrink-0"
                        tabIndex={0}
                        role="button"
                        data-action="search"
                      >
                        <div
                          className="relative shrink-0 size-[16px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/5a7eec94570b3e3f.svg"
                          />
                        </div>
                        <p className=" leading-[12px] relative shrink-0 text-[#64736d] text-[8px] text-center whitespace-nowrap">
                          Search
                        </p>
                      </div>
                      <div
                        className="bg-[white] border-[#d8dfdc] border-[1px] border-solid flex gap-[5px] h-[29px] items-center px-[8px] relative rounded-[5px] shrink-0"
                        tabIndex={0}
                        role="button"
                        data-action="filter"
                      >
                        <p className=" leading-[12px] relative shrink-0 text-[#64736d] text-[8px] text-center whitespace-nowrap">
                          All statuses
                        </p>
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
                            src="/design/4010c4fcb2b0aec7.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col h-[245.5px] items-start overflow-clip relative shrink-0 w-full">
                    <div
                      className="grid grid-cols-[_____411.92px_191.06px_129.56px_138.34px_87.11px] grid-rows-[_____31px_53.50px_53.50px_53.50px_53.50px] h-[245.5px] min-w-[690px] relative shrink-0 w-full"
                      data-part="Table"
                    >
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-1 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[411.922px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Work item
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-2 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[191.063px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Chain status
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-3 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[129.563px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Evidence
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-4 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[138.344px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Last built
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-5 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[87.109px]" />
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[411.922px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[375.922px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-142
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Add merchant payout scheduling
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[53.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-2 shrink-0 w-[191.063px]">
                        <div className="bg-[#e9f2ff] flex gap-[4px] items-center px-[7px] py-[4px] relative rounded-[20px] shrink-0">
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
                              src="/design/77d6469426839065.svg"
                            />
                          </div>
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#1868db] text-[7px] whitespace-nowrap">
                            Complete
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[129.563px]">
                        <p className="font-bold leading-[0] relative shrink-0 text-[#66766f] text-[0px] whitespace-nowrap">
                          <span className="font-bold leading-[12px] text-[8px]">
                            7 / 7
                          </span>
                          <span className=" leading-[12px] text-[8px]">{` links`}</span>
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[138.344px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          2 min ago
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[53.5px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-2 shrink-0 w-[87.109px]">
                        <Link
                          className="relative shrink-0 size-[16px]"
                          href="/issue"
                          aria-label="View issue"
                        >
                          <div
                            className="absolute left-0 size-[16px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/41cb8019fd1a7639.svg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[411.922px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[375.922px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-138
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Update transaction risk threshold
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[53.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-3 shrink-0 w-[191.063px]">
                        <div className="bg-[#ffeceb] flex gap-[4px] items-center px-[7px] py-[4px] relative rounded-[20px] shrink-0">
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
                              src="/design/5bc74ef364f72473.svg"
                            />
                          </div>
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                            1 gap
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[129.563px]">
                        <p className="font-bold leading-[0] relative shrink-0 text-[#66766f] text-[0px] whitespace-nowrap">
                          <span className="font-bold leading-[12px] text-[8px]">
                            6 / 7
                          </span>
                          <span className=" leading-[12px] text-[8px]">{` links`}</span>
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[138.344px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          8 min ago
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[53.5px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-3 shrink-0 w-[87.109px]">
                        <Link
                          className="relative shrink-0 size-[16px]"
                          href="/issue"
                          aria-label="View issue"
                        >
                          <div
                            className="absolute left-0 size-[16px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/41cb8019fd1a7639.svg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[411.922px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[375.922px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-135
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Enforce MFA for finance admins
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[53.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-4 shrink-0 w-[191.063px]">
                        <div className="bg-[#ffeceb] flex gap-[4px] items-center px-[7px] py-[4px] relative rounded-[20px] shrink-0">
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
                              src="/design/5bc74ef364f72473.svg"
                            />
                          </div>
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                            1 gap
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[129.563px]">
                        <p className="font-bold leading-[0] relative shrink-0 text-[#66766f] text-[0px] whitespace-nowrap">
                          <span className="font-bold leading-[12px] text-[8px]">
                            6 / 7
                          </span>
                          <span className=" leading-[12px] text-[8px]">{` links`}</span>
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[138.344px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          11 min ago
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[53.5px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-4 shrink-0 w-[87.109px]">
                        <Link
                          className="relative shrink-0 size-[16px]"
                          href="/issue"
                          aria-label="View issue"
                        >
                          <div
                            className="absolute left-0 size-[16px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/41cb8019fd1a7639.svg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[411.922px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[375.922px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-129
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Emergency webhook retry hotfix
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[53.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-5 shrink-0 w-[191.063px]">
                        <div className="bg-[#f5eedb] flex gap-[4px] items-center px-[7px] py-[4px] relative rounded-[20px] shrink-0">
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
                              src="/design/e2c55e5daf178ea6.svg"
                            />
                          </div>
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#7b6127] text-[7px] whitespace-nowrap">
                            Risk accepted
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[129.563px]">
                        <p className="font-bold leading-[0] relative shrink-0 text-[#66766f] text-[0px] whitespace-nowrap">
                          <span className="font-bold leading-[12px] text-[8px]">
                            6 / 7
                          </span>
                          <span className=" leading-[12px] text-[8px]">{` links`}</span>
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[53.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[138.344px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          18 min ago
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[53.5px] items-start justify-center pb-[14px] pt-[12px] px-[18px] relative row-5 shrink-0 w-[87.109px]">
                        <Link
                          className="relative shrink-0 size-[16px]"
                          href="/issue"
                          aria-label="View issue"
                        >
                          <div
                            className="absolute left-0 size-[16px] top-0"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/41cb8019fd1a7639.svg"
                            />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <Link
                    className="bg-[white] flex gap-[5px] h-[40px] items-center justify-center relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full"
                    href="/report"
                  >
                    <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                      View all 38 trace chains
                    </p>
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
                        src="/design/26e1b9e6f278bce5.svg"
                      />
                    </div>
                  </Link>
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
