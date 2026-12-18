import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Gaps() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_903px] h-[903px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Gaps" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[149.531px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[149.531px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Evidence gaps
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
              <div className="flex items-end justify-between relative shrink-0 w-full">
                <div className="flex flex-col items-start relative shrink-0 w-[403.641px]">
                  <div
                    className="flex flex-col items-start relative shrink-0 w-full"
                    data-part="Heading 2"
                    role="heading"
                    aria-level={2}
                  >
                    <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                      Find the gaps before your auditor does
                    </p>
                  </div>
                  <div className="flex flex-col h-[19px] items-start pt-[5px] relative shrink-0 w-[403.641px]">
                    <p className=" leading-[13.5px] relative shrink-0 text-[#75837e] text-[9px] whitespace-nowrap">
                      Assign evidence gaps, resolve them at the source, or
                      document an accepted risk.
                    </p>
                  </div>
                </div>
                <div className="bg-[#e9eeeb] flex gap-[3px] items-start p-[3px] relative rounded-[6px] shrink-0">
                  <div
                    className="bg-[white] drop-shadow-[0px_1px_1.5px_#1a30271a] h-[24px] relative rounded-[4px] shrink-0 w-[48.828px]"
                    data-part="Button"
                  >
                    <p className="-translate-x-1/2 absolute  leading-[12px] left-[20px] text-[#273c35] text-[8px] text-center top-[5px] whitespace-nowrap">{`Open `}</p>
                    <div className="absolute h-[10px] left-[34.66px] opacity-70 top-[7px] w-[5.172px]">
                      <p className="-translate-x-1/2 absolute  leading-[12px] left-[3.5px] text-[#273c35] text-[8px] text-center top-[-2px] whitespace-nowrap">
                        4
                      </p>
                    </div>
                  </div>
                  <div
                    className="h-[24px] relative rounded-[4px] shrink-0 w-[82.953px]"
                    data-part="Button"
                  >
                    <p className="-translate-x-1/2 absolute  leading-[12px] left-[38.5px] text-[#6f7e78] text-[8px] text-center top-[5px] whitespace-nowrap">{`Accepted risks `}</p>
                    <div className="absolute h-[10px] left-[70.69px] opacity-70 top-[7px] w-[3.266px]">
                      <p className="-translate-x-1/2 absolute  leading-[12px] left-[2.5px] text-[#6f7e78] text-[8px] text-center top-[-2px] whitespace-nowrap">
                        1
                      </p>
                    </div>
                  </div>
                  <div
                    className="h-[24px] relative rounded-[4px] shrink-0 w-[65.984px]"
                    data-part="Button"
                  >
                    <p className="-translate-x-1/2 absolute  leading-[12px] left-[27px] text-[#6f7e78] text-[8px] text-center top-[5px] whitespace-nowrap">{`Resolved `}</p>
                    <div className="absolute h-[10px] left-[48.84px] opacity-70 top-[7px] w-[8.141px]">
                      <p className="-translate-x-1/2 absolute  leading-[12px] left-[4.5px] text-[#6f7e78] text-[8px] text-center top-[-2px] whitespace-nowrap">
                        12
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center pt-[18px] relative shrink-0 w-full">
                <div className="bg-[white] border-[1px] border-[#dfe5e1] border-solid flex gap-[33px] items-center px-[18px] py-[14px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex gap-[9px] items-center relative shrink-0">
                    <div className="bg-[#ffeceb] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
                      <p className="col-1 font-extrabold justify-self-center leading-[13.5px] relative row-1 self-center shrink-0 text-[#c9372c] text-[9px] whitespace-nowrap">
                        C
                      </p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                          2 Critical
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] whitespace-nowrap">
                          Action required before freeze
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-[9px] items-center relative shrink-0">
                    <div className="bg-[#fff3eb] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
                      <p className="col-1 font-extrabold justify-self-center leading-[13.5px] relative row-1 self-center shrink-0 text-[#a54800] text-[9px] whitespace-nowrap">
                        H
                      </p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                          2 High
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] whitespace-nowrap">
                          Evidence chain incomplete
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-[1_0_0] items-start justify-end min-w-px relative">
                    <div className="flex gap-[5px] items-center relative shrink-0">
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
                          src="/design/eb4190343fc9b24a.svg"
                        />
                      </div>
                      <p className=" leading-[12px] relative shrink-0 text-[#788680] text-[8px] whitespace-nowrap">
                        Oldest open gap: 2 days
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start relative rounded-[6px] shrink-0 w-full"
                  data-part="Section"
                >
                  <div className="flex flex-col h-[269.5px] items-start overflow-clip relative shrink-0 w-full">
                    <div
                      className="grid grid-cols-[______260.52px_296.70px_92.38px_97.84px_91.38px_119.19px] grid-rows-[_____31px_59.50px_59.50px_59.50px_59.50px] h-[269.5px] min-w-[690px] relative shrink-0 w-full"
                      data-part="Table"
                    >
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-1 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[260.516px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Gap
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-2 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[296.703px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Work item
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-3 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[92.375px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Severity
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-4 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[97.844px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Owner
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-5 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[91.375px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#83908b] text-[7px] tracking-[0.56px] uppercase whitespace-nowrap">
                          Open for
                        </p>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e4e9e6] border-b-[1px] border-solid col-6 flex flex-col h-[31px] items-start justify-center px-[18px] py-[10px] relative row-1 shrink-0 w-[119.188px]" />
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[260.516px]">
                        <div className="flex gap-[9px] items-center min-w-[180px] relative shrink-0 w-[224.516px]">
                          <div className="bg-[#ffeceb] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[5px] shrink-0 size-[27px]">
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
                                src="/design/30369c08d3f01f49.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#2b4038] text-[8px] whitespace-nowrap">
                                Independent peer review missing
                              </p>
                            </div>
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                                R-REVIEW
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[296.703px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[260.703px]">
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
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13.5px] px-[18px] relative row-2 shrink-0 w-[92.375px]">
                        <div className="bg-[#ffeceb] h-[17px] relative rounded-[4px] shrink-0 w-[38.578px]">
                          <p className="absolute font-bold leading-[10.5px] left-[7px] text-[#c9372c] text-[7px] top-[2px] whitespace-nowrap">
                            Critical
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[97.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Marcus Lee
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-2 shrink-0 w-[91.375px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          2 days
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-2 shrink-0 w-[119.188px]">
                        <Link
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex h-[34.5px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                          href="/issue"
                        >
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Review
                          </p>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[260.516px]">
                        <div className="flex gap-[9px] items-center min-w-[180px] relative shrink-0 w-[224.516px]">
                          <div className="bg-[#ffeceb] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[5px] shrink-0 size-[27px]">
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
                                src="/design/30369c08d3f01f49.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#2b4038] text-[8px] whitespace-nowrap">
                                Independent peer review missing
                              </p>
                            </div>
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                                R-REVIEW
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[296.703px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[260.703px]">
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
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13.5px] px-[18px] relative row-3 shrink-0 w-[92.375px]">
                        <div className="bg-[#ffeceb] h-[17px] relative rounded-[4px] shrink-0 w-[38.578px]">
                          <p className="absolute font-bold leading-[10.5px] left-[7px] text-[#c9372c] text-[7px] top-[2px] whitespace-nowrap">
                            Critical
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[97.844px]">
                        <p className="italic leading-[12px] relative shrink-0 text-[#9baaa4] text-[8px] whitespace-nowrap">
                          Unassigned
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-3 shrink-0 w-[91.375px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          1 day
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-3 shrink-0 w-[119.188px]">
                        <Link
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex h-[34.5px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                          href="/issue"
                        >
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Review
                          </p>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[260.516px]">
                        <div className="flex gap-[9px] items-center min-w-[180px] relative shrink-0 w-[224.516px]">
                          <div className="bg-[#ffeceb] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[5px] shrink-0 size-[27px]">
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
                                src="/design/30369c08d3f01f49.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#2b4038] text-[8px] whitespace-nowrap">
                                Approved requirement missing
                              </p>
                            </div>
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                                R-REQ
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[296.703px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[260.703px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-122
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Add ACH return reason mapping
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13.5px] px-[18px] relative row-4 shrink-0 w-[92.375px]">
                        <div className="bg-[#fff3eb] h-[17px] relative rounded-[4px] shrink-0 w-[29.922px]">
                          <p className="absolute font-bold leading-[10.5px] left-[7px] text-[#a54800] text-[7px] top-[2px] whitespace-nowrap">
                            High
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[97.844px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          Nina Shah
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-4 shrink-0 w-[91.375px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          3 days
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-4 shrink-0 w-[119.188px]">
                        <Link
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex h-[34.5px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                          href="/issue"
                        >
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Review
                          </p>
                        </Link>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-1 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[260.516px]">
                        <div className="flex gap-[9px] items-center min-w-[180px] relative shrink-0 w-[224.516px]">
                          <div className="bg-[#ffeceb] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[5px] shrink-0 size-[27px]">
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
                                src="/design/30369c08d3f01f49.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#2b4038] text-[8px] whitespace-nowrap">
                                Production approval missing
                              </p>
                            </div>
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                                R-APPROVAL
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-2 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[296.703px]">
                        <div className="flex flex-col gap-[3px] items-start min-w-[210px] relative shrink-0 w-[260.703px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
                              PAY-119
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[13.5px] relative shrink-0 text-[#253a33] text-[9px] whitespace-nowrap">
                              Rotate webhook signing key
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-3 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13.5px] px-[18px] relative row-5 shrink-0 w-[92.375px]">
                        <div className="bg-[#fff3eb] h-[17px] relative rounded-[4px] shrink-0 w-[29.922px]">
                          <p className="absolute font-bold leading-[10.5px] left-[7px] text-[#a54800] text-[7px] top-[2px] whitespace-nowrap">
                            High
                          </p>
                        </div>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-4 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[97.844px]">
                        <p className="italic leading-[12px] relative shrink-0 text-[#9baaa4] text-[8px] whitespace-nowrap">
                          Unassigned
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-5 flex flex-col h-[59.5px] items-start justify-center px-[18px] py-[12px] relative row-5 shrink-0 w-[91.375px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#66766f] text-[8px] whitespace-nowrap">
                          4 hours
                        </p>
                      </div>
                      <div className="border-[#edf0ee] border-b-[1px] border-solid col-6 flex flex-col h-[59.5px] items-start justify-center pb-[12px] pt-[13px] px-[18px] relative row-5 shrink-0 w-[119.188px]">
                        <Link
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex h-[34.5px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                          href="/issue"
                        >
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Review
                          </p>
                        </Link>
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
