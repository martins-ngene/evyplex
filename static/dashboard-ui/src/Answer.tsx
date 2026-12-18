import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Answer() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_1118.92px] h-[1118.922px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Assistant" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[153.609px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[153.609px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Audit assistant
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
            <div className="bg-[#f5f7f5] flex flex-col items-start min-h-[830px] relative shrink-0 w-full">
              <div className="bg-[#fbfcfb] border-[#dcdfe4] border-b-[1px] border-solid flex h-[58px] items-center justify-between min-h-[58px] px-[28px] py-[9px] relative shrink-0 w-full">
                <div className="flex gap-[8px] items-center relative shrink-0">
                  <div className="bg-[#e9f2ff] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[6px] shrink-0 size-[29px]">
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[16px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/62fc71e22054e7cd.svg"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                        Ask your evidence
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[9px] relative shrink-0 text-[#84908b] text-[6px] whitespace-nowrap">
                        Answers use evidence visible to your Atlassian account
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[8px] items-center relative shrink-0">
                  <div className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[5px] items-center min-h-[27px] px-[8px] relative rounded-[5px] shrink-0">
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
                        src="/design/e9122ea8dbcec7ba.svg"
                      />
                    </div>
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#52665d] text-[7px] whitespace-nowrap">
                      PAY
                    </p>
                  </div>
                  <div className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[5px] items-center min-h-[27px] px-[8px] relative rounded-[5px] shrink-0">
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
                        src="/design/bf9ce247e949f75e.svg"
                      />
                    </div>
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#52665d] text-[7px] whitespace-nowrap">
                      Release 2.4
                    </p>
                  </div>
                  <div className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center min-h-[27px] px-[8px] relative rounded-[5px] shrink-0">
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#52665d] text-[7px] whitespace-nowrap">
                      SOC 2 · CC8.1
                    </p>
                  </div>
                  <Link
                    className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                    href="/scope"
                  >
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
                        src="/design/07b99deab65e7da4.svg"
                      />
                    </div>
                    <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                      Change scope
                    </p>
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-[__764px_260px] grid-rows-[_940.42px] max-w-[1280px] min-h-[772px] relative shrink-0 w-full">
                <div
                  className="border-[#e0e5e2] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch pb-[115px] pt-[37px] px-[42px] relative row-1 self-stretch shrink-0"
                  data-part="Main Content"
                >
                  <div className="flex flex-col items-center relative shrink-0 w-full">
                    <div className="flex flex-col items-start max-w-[650px] relative shrink-0 w-[650px]">
                      <div className="flex flex-col items-center relative shrink-0 w-full">
                        <div className="bg-[#e9f2ff] drop-shadow-[0px_5px_7.5px_#19433317] grid grid-cols-[_42px] grid-rows-[_42px] relative rounded-[12px] shrink-0 size-[42px]">
                          <div
                            className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[21px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/1e668765a6c7f91e.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div
                        className="flex flex-col h-[49px] items-center pt-[13px] relative shrink-0 w-[650px]"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] text-center whitespace-nowrap">
                          What would you like to know?
                        </p>
                      </div>
                      <div className="flex flex-col items-center pt-[7px] relative shrink-0 w-full">
                        <div className="flex flex-col items-center max-w-[480px] relative shrink-0 w-[480px]">
                          <p className=" leading-[13.95px] relative shrink-0 text-[#708079] text-[9px] text-center whitespace-nowrap">
                            I can explain coverage, find evidence gaps,
                            summarize chains, and cite the records behind every
                            answer.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start pt-[19px] relative shrink-0 w-full">
                        <div className="gap-x-[7px] gap-y-[7px] grid grid-cols-[__321.50px_321.50px] grid-rows-[__38px_38px] relative shrink-0 w-full">
                          <Link
                            className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-1 flex items-center justify-between justify-self-stretch min-h-[38px] px-[10px] py-[8px] relative rounded-[6px] row-1 self-stretch shrink-0"
                            href="/answer"
                          >
                            <div className="flex flex-col items-center relative shrink-0">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#40574e] text-[7px] text-center whitespace-nowrap">
                                Which changes had no peer review?
                              </p>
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
                                src="/design/5c7a7ec66262da32.svg"
                              />
                            </div>
                          </Link>
                          <Link
                            className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-2 flex items-center justify-between justify-self-stretch min-h-[38px] px-[10px] py-[8px] relative rounded-[6px] row-1 self-stretch shrink-0"
                            href="/dashboard"
                          >
                            <div className="flex flex-col items-center relative shrink-0">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#40574e] text-[7px] text-center whitespace-nowrap">
                                Why is coverage below 100%?
                              </p>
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
                                src="/design/5c7a7ec66262da32.svg"
                              />
                            </div>
                          </Link>
                          <Link
                            className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-1 flex items-center justify-between justify-self-stretch min-h-[38px] px-[10px] py-[8px] relative rounded-[6px] row-2 self-stretch shrink-0"
                            href="/gaps"
                          >
                            <div className="flex flex-col items-center relative shrink-0">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#40574e] text-[7px] text-center whitespace-nowrap">
                                Show accepted risks for this release
                              </p>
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
                                src="/design/5c7a7ec66262da32.svg"
                              />
                            </div>
                          </Link>
                          <Link
                            className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-2 flex items-center justify-between justify-self-stretch min-h-[38px] px-[10px] py-[8px] relative rounded-[6px] row-2 self-stretch shrink-0"
                            href="/report"
                          >
                            <div className="flex flex-col items-center relative shrink-0">
                              <p className=" leading-[10.5px] relative shrink-0 text-[#40574e] text-[7px] text-center whitespace-nowrap">
                                Summarize release 2.4 for an auditor
                              </p>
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
                                src="/design/5c7a7ec66262da32.svg"
                              />
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start max-w-[760px] pt-[34px] relative shrink-0 w-[679px]">
                    <div className="flex gap-[8px] items-start justify-end relative shrink-0 w-full">
                      <div className="bg-[#e6ece9] flex flex-col items-start px-[12px] py-[10px] relative rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[2px] shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#2c4038] text-[8px] whitespace-nowrap">
                          Which production changes in release 2.4 had no
                          independent peer review?
                        </p>
                      </div>
                      <div className="bg-[#dceae4] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[12.5px] shrink-0 size-[25px]">
                        <p className="col-1 font-extrabold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#194d3c] text-[6px] whitespace-nowrap">
                          GC
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-[9px] items-start pt-[22px] relative shrink-0 w-full">
                      <div className="bg-[#af59e0] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[6px] shrink-0 size-[27px]">
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[16px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/cef116dcadcda84c.svg"
                          />
                        </div>
                      </div>
                      <div className="bg-[white] border-[1px] border-[#dce4e0] border-solid drop-shadow-[0px_5px_9px_#162e250f] flex flex-[605_0_0] flex-col items-start min-w-px p-[18px] relative rounded-bl-[9px] rounded-br-[9px] rounded-tl-[2px] rounded-tr-[9px]">
                        <div className="border-[#e8ecea] border-b-[1px] border-solid flex items-center justify-between pb-[11px] relative shrink-0 w-full">
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className="font-extrabold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] tracking-[0.6px] uppercase whitespace-nowrap">
                              Answer
                            </p>
                          </div>
                          <div className="flex gap-[3px] items-start relative shrink-0">
                            <div
                              className="flex h-[24px] items-center relative shrink-0"
                              data-part="Button"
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
                                  src="/design/99026756fab2f722.svg"
                                />
                              </div>
                            </div>
                            <div
                              className="flex gap-[4px] h-[24px] items-center relative shrink-0"
                              data-part="Button"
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
                                  src="/design/262c4103a5ba4a68.svg"
                                />
                              </div>
                              <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#7b8983] text-center whitespace-nowrap">
                                Was this useful?
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[13px] relative shrink-0 w-full">
                          <p className=" leading-[0] relative shrink-0 text-[#4d6058] text-[0px] w-[605px]">
                            <span className=" leading-[14.85px] text-[9px]">{`I found `}</span>
                            <span className="font-bold leading-[14.85px] text-[#21382f] text-[9px]">
                              2 production changes
                            </span>
                            <span className=" leading-[14.85px] text-[9px]">{` in release 2.4 without a valid independent peer review. In both cases, the only recorded approver was also the pull request author.`}</span>
                          </p>
                        </div>
                        <div className="flex flex-col items-start pt-[14px] relative shrink-0 w-full">
                          <div className="border-[#e1e7e4] border-[1px] border-solid grid grid-cols-[___201px_201px_201px] grid-rows-[_62.50px] h-[64.5px] overflow-clip relative rounded-[6px] shrink-0 w-full">
                            <div className="border-[#e1e7e4] border-r-[1px] border-solid col-1 flex gap-[8px] items-center justify-self-stretch min-h-[62px] p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="bg-[#ffeceb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[5px] shrink-0 size-[28px]">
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
                                <div className="flex flex-col items-start relative shrink-0 w-full">
                                  <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] tracking-[0.3px] whitespace-nowrap">
                                    AFFECTED CHANGES
                                  </p>
                                </div>
                                <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                                  <div className="flex flex-col h-[22.5px] items-start relative shrink-0 w-full">
                                    <p className="font-serif leading-[22.5px] relative shrink-0 text-[#101214] text-[15px] whitespace-nowrap">
                                      2 of 38
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="border-[#e1e7e4] border-r-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch min-h-[62px] p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] tracking-[0.3px] whitespace-nowrap">
                                  RULE
                                </p>
                              </div>
                              <div className="flex flex-col h-[26px] items-start pt-[3px] relative shrink-0 w-[180px]">
                                <p className="font-serif leading-[22.5px] relative shrink-0 text-[#101214] text-[15px] whitespace-nowrap">
                                  R-REVIEW
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[180px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#77857f] text-[5px] whitespace-nowrap">
                                  Independent peer review
                                </p>
                              </div>
                            </div>
                            <div className="col-3 flex flex-col items-start justify-self-stretch min-h-[62px] p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] tracking-[0.3px] whitespace-nowrap">
                                  SEVERITY
                                </p>
                              </div>
                              <div className="flex flex-col h-[26px] items-start pt-[3px] relative shrink-0 w-[181px]">
                                <p className="font-serif leading-[22.5px] relative shrink-0 text-[#c9372c] text-[15px] whitespace-nowrap">
                                  Critical
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[181px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#77857f] text-[5px] whitespace-nowrap">
                                  Reduces coverage
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                          <div className="border-[#e1e7e4] border-[1px] border-solid flex flex-col h-[115px] items-start overflow-clip relative rounded-[6px] shrink-0 w-full">
                            <div className="bg-[#fafbfa] border-[#e8ecea] border-b-[1px] border-solid gap-x-[8px] gap-y-[8px] grid grid-cols-[_____190.34px_106.61px_152.28px_83.77px_18px] grid-rows-[_12px] min-h-[27px] px-[10px] py-[7px] relative shrink-0 w-full">
                              <div className="col-1 flex flex-col gap-[2px] h-[7.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] tracking-[0.35px] uppercase whitespace-nowrap">
                                  Work item
                                </p>
                              </div>
                              <div className="col-2 flex flex-col gap-[2px] h-[7.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] tracking-[0.35px] uppercase whitespace-nowrap">
                                  Pull request
                                </p>
                              </div>
                              <div className="col-3 flex flex-col gap-[2px] h-[7.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] tracking-[0.35px] uppercase whitespace-nowrap">
                                  Recorded review
                                </p>
                              </div>
                              <div className="col-4 flex flex-col gap-[2px] h-[7.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] tracking-[0.35px] uppercase whitespace-nowrap">
                                  Status
                                </p>
                              </div>
                              <div className="col-5 h-0 justify-self-stretch relative row-1 self-center shrink-0" />
                            </div>
                            <div className="border-[#e8ecea] border-b-[1px] border-solid gap-x-[8px] gap-y-[8px] grid grid-cols-[_____190.34px_106.61px_152.28px_83.77px_18px] grid-rows-[_28px] min-h-[43px] px-[10px] py-[7px] relative shrink-0 w-full">
                              <div className="col-1 flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <div className="flex flex-col items-start relative shrink-0 w-full">
                                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                    PAY-138
                                  </p>
                                </div>
                                <div className="flex flex-col h-[7.5px] items-start overflow-clip relative shrink-0 w-full">
                                  <p className=" leading-[7.5px] relative shrink-0 text-[#7c8984] text-[5px] whitespace-nowrap">
                                    Update transaction risk threshold
                                  </p>
                                </div>
                              </div>
                              <Link
                                className="col-2 flex gap-[3px] items-center justify-self-stretch relative row-1 self-center shrink-0"
                                href="/issue"
                              >
                                <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                                  PR #281
                                </p>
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
                                    src="/design/93e41b8733adbaec.svg"
                                  />
                                </div>
                              </Link>
                              <div className="col-3 flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <div className="flex flex-col items-start relative shrink-0 w-full">
                                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                    Marcus Lee
                                  </p>
                                </div>
                                <div className="flex flex-col h-[7.5px] items-start overflow-clip relative shrink-0 w-full">
                                  <p className=" leading-[7.5px] relative shrink-0 text-[#7c8984] text-[5px] whitespace-nowrap">
                                    Author and approver
                                  </p>
                                </div>
                              </div>
                              <div className="bg-[#ffeceb] col-4 flex flex-col h-[13.5px] items-start justify-self-start px-[5px] py-[3px] relative rounded-[8px] row-1 self-center shrink-0 w-[33.5px]">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#c9372c] text-[5px] whitespace-nowrap">
                                  Open gap
                                </p>
                              </div>
                              <div
                                className="col-5 flex flex-col h-[14px] items-start justify-center justify-self-stretch relative row-1 self-center shrink-0"
                                data-part="Button"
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
                                    src="/design/d1ffb957c9a527c7.svg"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="gap-x-[8px] gap-y-[8px] grid grid-cols-[_____190.34px_106.61px_152.28px_83.77px_18px] grid-rows-[_29px] min-h-[43px] px-[10px] py-[7px] relative shrink-0 w-full">
                              <div className="col-1 flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <div className="flex flex-col items-start relative shrink-0 w-full">
                                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                    PAY-135
                                  </p>
                                </div>
                                <div className="flex flex-col h-[7.5px] items-start overflow-clip relative shrink-0 w-full">
                                  <p className=" leading-[7.5px] relative shrink-0 text-[#7c8984] text-[5px] whitespace-nowrap">
                                    Enforce MFA for finance admins
                                  </p>
                                </div>
                              </div>
                              <Link
                                className="col-2 flex gap-[3px] items-center justify-self-stretch relative row-1 self-center shrink-0"
                                href="/issue"
                              >
                                <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                                  PR #276
                                </p>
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
                                    src="/design/93e41b8733adbaec.svg"
                                  />
                                </div>
                              </Link>
                              <div className="col-3 flex flex-col gap-[2px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                                <div className="flex flex-col items-start relative shrink-0 w-full">
                                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                    Aisha Cole
                                  </p>
                                </div>
                                <div className="flex flex-col h-[7.5px] items-start overflow-clip relative shrink-0 w-full">
                                  <p className=" leading-[7.5px] relative shrink-0 text-[#7c8984] text-[5px] whitespace-nowrap">
                                    Author and approver
                                  </p>
                                </div>
                              </div>
                              <div className="bg-[#ffeceb] col-4 flex flex-col h-[13.5px] items-start justify-self-start px-[5px] py-[3px] relative rounded-[8px] row-1 self-center shrink-0 w-[33.5px]">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#c9372c] text-[5px] whitespace-nowrap">
                                  Open gap
                                </p>
                              </div>
                              <div
                                className="col-5 flex flex-col h-[14px] items-start justify-center justify-self-stretch relative row-1 self-center shrink-0"
                                data-part="Button"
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
                                    src="/design/d1ffb957c9a527c7.svg"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                          <div className="bg-[#f1f6f3] border-[#1868db] border-l-2 border-solid flex gap-[8px] items-center p-[10px] relative shrink-0 w-[605px]">
                            <div className="flex flex-row items-center self-stretch">
                              <div className="flex h-full items-start overflow-clip relative shrink-0">
                                <div className="flex flex-col items-start relative shrink-0 size-[15px]">
                                  <div className="absolute flex items-center justify-center left-[-2.95px] size-[20.891px] top-[-2.95px]">
                                    <div className="-rotate-35 flex-none">
                                      <div
                                        className="relative size-[15px]"
                                        data-part="Icon"
                                      >
                                        <Image
                                          fill
                                          unoptimized
                                          loading="eager"
                                          alt=""
                                          className="absolute block inset-0 max-w-none size-full"
                                          src="/design/80a068c69ee8d00e.svg"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-[499_0_0] flex-col items-start min-w-px relative">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                Recommended next step
                              </p>
                              <div className="flex flex-col h-[13px] items-start pt-[3px] relative shrink-0 w-[499px]">
                                <p className=" leading-[9.3px] relative shrink-0 text-[#65766f] text-[6px] whitespace-nowrap">
                                  Ask a different reviewer to approve each pull
                                  request, then rebuild the affected chains.
                                  Otherwise, document an accepted risk with a
                                  justification.
                                </p>
                              </div>
                            </div>
                            <Link
                              className="bg-[white] border-[#c9d8d2] border-[1px] border-solid flex flex-col items-center justify-center px-[7px] py-[5px] relative rounded-[4px] shrink-0"
                              href="/gaps"
                            >
                              <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                                Review gaps
                              </p>
                            </Link>
                          </div>
                        </div>
                        <div className="flex flex-col items-center pt-[12px] relative shrink-0 w-full">
                          <div className="border-[#e8ecea] border-solid border-t-[1px] flex gap-[5px] items-center pt-[11px] relative shrink-0 w-full">
                            <div
                              className="flex flex-[1_0_0] items-start min-w-px relative"
                              data-part="Container:align"
                            >
                              <div className="flex gap-[6px] items-center relative shrink-0">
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
                                    src="/design/f38de107d60a0470.svg"
                                  />
                                </div>
                                <div className="flex flex-col items-start relative shrink-0">
                                  <div className="flex flex-col items-start relative shrink-0 w-full">
                                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#60736b] text-[7px] whitespace-nowrap">
                                      Sources
                                    </p>
                                  </div>
                                  <div className="flex flex-col items-start relative shrink-0 w-full">
                                    <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                                      4 records cited from your evidence index
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Link
                              className="bg-[white] border-[#dce3df] border-[1px] border-solid flex flex-col items-center justify-center px-[5px] py-[4px] relative rounded-[4px] shrink-0"
                              href="/dashboard"
                            >
                              <p className=" leading-[7.5px] relative shrink-0 text-[#60736b] text-[5px] text-center whitespace-nowrap">
                                2 trace chains
                              </p>
                            </Link>
                            <div
                              className="bg-[white] border-[#dce3df] border-[1px] border-solid flex flex-col items-center justify-center px-[5px] py-[4px] relative rounded-[4px] shrink-0"
                              data-part="Button"
                            >
                              <p className=" leading-[7.5px] relative shrink-0 text-[#60736b] text-[5px] text-center whitespace-nowrap">
                                2 pull requests
                              </p>
                            </div>
                            <Link
                              className="bg-[white] border-[#dce3df] border-[1px] border-solid flex flex-col items-center justify-center px-[5px] py-[4px] relative rounded-[4px] shrink-0"
                              href="/controls"
                            >
                              <p className=" leading-[7.5px] relative shrink-0 text-[#60736b] text-[5px] text-center whitespace-nowrap">
                                Rule R-REVIEW
                              </p>
                            </Link>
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
                                src="/design/a78b3ee3a3cb7216.svg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-[5px] h-[25px] items-center pt-[12px] relative shrink-0 w-[605px]">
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
                              src="/design/95af0f3b1a756f5d.svg"
                            />
                          </div>
                          <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                            This answer summarizes available evidence. It does
                            not determine or certify compliance.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col h-[33px] items-start relative shrink-0 w-full">
                    <div className="absolute bg-gradient-to-b flex flex-col from-[#f5f7f500] items-start left-0 max-w-[760px] pb-[15px] pt-[12px] to-1/4 to-[#f5f7f5] top-[35px] w-[679px]">
                      <div className="bg-[white] border-[#b3d4ff] border-[1px] border-solid drop-shadow-[0px_7px_12px_#163b2d14] flex gap-[8px] items-center min-h-[50px] pl-[12px] pr-[8px] py-[7px] relative rounded-[9px] shrink-0 w-full">
                        <div
                          className="h-[16px] relative shrink-0 w-[14.547px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/a85eaa19833d3175.svg"
                          />
                        </div>
                        <div
                          className="flex flex-col h-[33px] items-start min-h-[33px] overflow-clip py-[8px] relative rounded-[7px] shrink-0 w-[597.359px]"
                          data-part="Text Area"
                        >
                          <input
                            aria-label="Ask about gaps, coverage, chains, or snapshots..."
                            className=" leading-[12px] relative shrink-0 text-[#31483f80] text-[8px] w-full"
                            placeholder="Ask about gaps, coverage, chains, or snapshots..."
                          />
                        </div>
                        <Link
                          className="bg-[#bdc9c4] grid grid-cols-[_29.09px] grid-rows-[_32px] h-[32px] relative rounded-[4px] shrink-0 w-[29.094px]"
                          href="/answer"
                          aria-label="Send question"
                        >
                          <div
                            className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[16px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/2a9dc1a7038d5b29.svg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="flex h-[16px] items-start justify-between pt-[5px] px-[3px] relative shrink-0 w-full">
                        <div className="flex flex-col h-full items-start relative shrink-0">
                          <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                            Press Enter to send · Shift + Enter for a new line
                          </p>
                        </div>
                        <div className="flex gap-[3px] h-full items-center relative shrink-0">
                          <div
                            className="relative shrink-0 size-[11px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/8a1e1dba58a8f5e1.svg"
                            />
                          </div>
                          <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                            Scoped to your access
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[#fafbfa] col-2 flex flex-col items-start justify-self-stretch p-[16px] relative row-1 self-stretch shrink-0"
                  data-part="Sidebar"
                >
                  <div
                    className="bg-[white] border-[1px] border-[#dfe5e1] border-solid flex flex-col items-start relative rounded-[7px] shrink-0 w-full"
                    data-part="Section"
                  >
                    <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[37px] items-center justify-between min-h-[37px] px-[12px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className="font-extrabold leading-[9px] relative shrink-0 text-[#65776f] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                          Current scope
                        </p>
                      </div>
                      <div
                        className="flex items-center relative shrink-0"
                        data-part="Button"
                      >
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
                            src="/design/fe281400ab5e1dbd.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start px-[12px] py-[8px] relative shrink-0 w-full">
                      <div className="flex h-[28px] items-center justify-between min-h-[28px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                            Project
                          </p>
                        </div>
                        <div className="flex gap-[5px] items-center relative shrink-0">
                          <div className="bg-[#deebff] grid grid-cols-[_18px] grid-rows-[_18px] relative rounded-[3px] shrink-0 size-[18px]">
                            <p className="col-1 font-bold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[#0747a6] text-[6px] whitespace-nowrap">
                              L
                            </p>
                          </div>
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#31483f] text-[7px] whitespace-nowrap">
                            Lumen Pay · PAY
                          </p>
                        </div>
                      </div>
                      <div className="flex h-[28px] items-center justify-between min-h-[28px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                            Release
                          </p>
                        </div>
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#31483f] text-[7px] whitespace-nowrap">
                          2.4
                        </p>
                      </div>
                      <div className="flex h-[28px] items-center justify-between min-h-[28px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                            Framework
                          </p>
                        </div>
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#31483f] text-[7px] whitespace-nowrap">
                          SOC 2
                        </p>
                      </div>
                      <div className="flex h-[28px] items-center justify-between min-h-[28px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                            Control
                          </p>
                        </div>
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#31483f] text-[7px] whitespace-nowrap">
                          CC8.1
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e8ecea] border-solid border-t-[1px] flex gap-[5px] h-[34px] items-center min-h-[34px] px-[12px] relative shrink-0 w-full">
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
                          src="/design/8034b345ab98f0f8.svg"
                        />
                      </div>
                      <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#82908a] whitespace-nowrap">
                        Evidence rebuilt 8 minutes ago
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                    <div
                      className="bg-[white] border-[1px] border-[#dfe5e1] border-solid flex flex-col items-start relative rounded-[7px] shrink-0 w-full"
                      data-part="Section"
                    >
                      <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[37px] items-center justify-between min-h-[37px] px-[12px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-extrabold leading-[9px] relative shrink-0 text-[#65776f] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Release at a glance
                          </p>
                        </div>
                        <Link
                          className="flex gap-[3px] items-center relative shrink-0"
                          href="/dashboard"
                        >
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                            Open
                          </p>
                          <div
                            className="relative shrink-0 size-[11px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/91c6d1abfe6a4d56.svg"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="flex gap-[10px] items-center p-[12px] relative shrink-0 w-full">
                        <div
                          className="relative rounded-[25px] shrink-0 size-[50px] whitespace-nowrap"
                          style={{
                            backgroundImage:
                              "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -3.5355 -3.5355 0 25 25)'><stop stop-color='rgba(255,255,255,1)' offset='0.57'/><stop stop-color='rgba(255,255,255,0)' offset='0.59'/></radialGradient></defs></svg>\")",
                          }}
                        >
                          <p className="absolute font-serif leading-[24px] left-[15.7px] text-[#101214] text-[16px] top-[5.5px]">
                            89
                          </p>
                          <p className="absolute  font-[400] leading-[normal] left-[32.14px] text-[#82908a] text-[5px] top-[29px]">
                            %
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Release coverage
                            </p>
                          </div>
                          <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                            <div className="flex flex-col h-[9px] items-start relative shrink-0 w-full">
                              <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#82908a] whitespace-nowrap">
                                34 of 38 complete
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e8ecea] border-solid border-t-[1px] grid grid-cols-[___75.33px_75.33px_75.34px] grid-rows-[_48px] relative shrink-0 w-full">
                        <div className="border-[#e8ecea] border-r-[1px] border-solid col-1 flex flex-col items-center justify-center justify-self-stretch min-h-[48px] relative row-1 self-stretch shrink-0">
                          <p className="font-serif leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] whitespace-nowrap">
                            4
                          </p>
                          <div className="flex flex-col items-start pt-[2px] relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] whitespace-nowrap">
                              Open gaps
                            </p>
                          </div>
                        </div>
                        <div className="border-[#e8ecea] border-r-[1px] border-solid col-2 flex flex-col items-center justify-center justify-self-stretch min-h-[48px] relative row-1 self-stretch shrink-0">
                          <p className="font-serif leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] whitespace-nowrap">
                            1
                          </p>
                          <div className="flex flex-col items-start pt-[2px] relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] whitespace-nowrap">
                              Accepted risk
                            </p>
                          </div>
                        </div>
                        <div className="col-3 flex flex-col items-center justify-center justify-self-stretch min-h-[48px] relative row-1 self-stretch shrink-0">
                          <p className="font-serif leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] whitespace-nowrap">
                            38
                          </p>
                          <div className="flex flex-col items-start pt-[2px] relative shrink-0">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] whitespace-nowrap">
                              Chains
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                    <div
                      className="bg-[white] border-[1px] border-[#dfe5e1] border-solid flex flex-col items-start relative rounded-[7px] shrink-0 w-full"
                      data-part="Section"
                    >
                      <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[37px] items-center justify-between min-h-[37px] px-[12px] relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-extrabold leading-[9px] relative shrink-0 text-[#65776f] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Recent questions
                          </p>
                        </div>
                      </div>
                      <Link
                        className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[7px] h-[42px] items-start min-h-[42px] px-[12px] py-[9px] relative shrink-0 w-full"
                        href="/issue"
                      >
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
                            src="/design/ba3c96f2d59caaf3.svg"
                          />
                        </div>
                        <div className="flex flex-[183_0_0] flex-col h-[21px] items-start min-w-px relative">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#344b42] text-[7px] whitespace-nowrap">
                            Explain the gap on PAY-138
                          </p>
                          <div className="flex flex-col h-[10.5px] items-start pt-[3px] relative shrink-0 w-[183px]">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                              Today
                            </p>
                          </div>
                        </div>
                      </Link>
                      <div
                        className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[7px] h-[42px] items-start min-h-[42px] px-[12px] py-[9px] relative shrink-0 w-full"
                        data-part="Button"
                      >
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
                            src="/design/ba3c96f2d59caaf3.svg"
                          />
                        </div>
                        <div className="flex flex-[183_0_0] flex-col h-[21px] items-start min-w-px relative">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#344b42] text-[7px] whitespace-nowrap">
                            What changed since snapshot v2?
                          </p>
                          <div className="flex flex-col h-[10.5px] items-start pt-[3px] relative shrink-0 w-[183px]">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                              Yesterday
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="bg-[white] flex gap-[7px] h-[42px] items-start min-h-[42px] px-[12px] py-[9px] relative shrink-0 w-full"
                        data-part="Button"
                      >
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
                            src="/design/ba3c96f2d59caaf3.svg"
                          />
                        </div>
                        <div className="flex flex-[183_0_0] flex-col h-[21px] items-start min-w-px relative">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#344b42] text-[7px] whitespace-nowrap">
                            List all production approvals
                          </p>
                          <div className="flex flex-col h-[10.5px] items-start pt-[3px] relative shrink-0 w-[183px]">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                              Yesterday
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start py-[10px] relative shrink-0 w-full">
                    <div
                      className="bg-[#e9f2ff] border-[#b3d4ff] border-[1px] border-solid flex gap-[8px] h-[62px] items-start p-[12px] relative rounded-[7px] shrink-0 w-full"
                      data-part="Section"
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
                          src="/design/d64f00cfbd2c33b0.svg"
                        />
                      </div>
                      <div className="flex flex-col h-full items-start relative shrink-0 w-[175.719px]">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#29463b] text-[7px] whitespace-nowrap">
                          Answers you can verify
                        </p>
                        <div className="flex flex-col h-[12px] items-start pt-[3px] relative shrink-0 w-[175.719px]">
                          <p className=" leading-[9px] relative shrink-0 text-[#687c73] text-[6px] whitespace-nowrap">
                            Every result includes links to the underlying
                            Atlassian records.
                          </p>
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
