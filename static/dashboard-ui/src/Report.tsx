import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Report() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_4843.50px] h-[4843.5px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Report" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[184.375px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[184.375px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Print-ready report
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
            <div
              className="bg-[#dfe3e1] flex flex-col items-start min-h-[830px] relative shrink-0 w-full"
              data-part="PrintReport"
            >
              <div className="bg-[#fafbfa] border-[#cfd7d3] border-b-[1px] border-solid drop-shadow-[0px_2px_3.5px_#1b30271a] flex h-[55px] items-center justify-between px-[28px] relative shrink-0 w-full">
                <Link
                  className="flex flex-col items-center justify-center relative shrink-0"
                  href="/packs"
                >
                  <p className=" leading-[13.5px] relative shrink-0 text-[#1868db] text-[9px] text-center whitespace-nowrap">
                    ← Back to evidence packs
                  </p>
                </Link>
                <div className="flex gap-[7px] items-center relative shrink-0">
                  <div className="flex flex-col h-[11px] items-start pr-[5px] relative shrink-0 w-[48px]">
                    <p className=" leading-[10.5px] relative shrink-0 text-[7px] text-[#7b8983] whitespace-nowrap">
                      Page size: A4
                    </p>
                  </div>
                  <Link
                    className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                    href="/options"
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
                      Report options
                    </p>
                  </Link>
                  <div
                    className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="print"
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
                        src="/design/919fbada96b13ad4.svg"
                      />
                    </div>
                    <p className="font-bold leading-[16.5px] relative shrink-0 text-[white] text-[11px] text-center whitespace-nowrap">
                      Print / Save as PDF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start p-[32px] relative shrink-0 w-full">
                <div className="flex flex-col items-center relative shrink-0 w-full">
                  <div
                    className="h-[1123px] min-h-[1123px] overflow-clip relative shadow-[0px_4px_18px_0px_#263b3226] shrink-0 w-[794px]"
                    style={{
                      backgroundImage:
                        "linear-gradient(135.27796679409502deg, rgb(14, 22, 36) 6.1733%, rgb(23, 43, 77) 67.531%, rgb(24, 104, 219) 93.827%)",
                    }}
                    data-part="Article"
                  >
                    <div className="absolute bg-[#ffffff00] border-[#3e6d5d] border-[1px] border-solid left-[504px] rounded-[300px] shadow-[0px_0px_0px_65px_#1a4a3b,0px_0px_0px_66px_#3e6d5d,0px_0px_0px_130px_#174334,0px_0px_0px_131px_#3e6d5d] size-[600px] top-[-210px]" />
                    <div className="absolute flex h-[18px] items-start justify-between left-[63px] top-[1057px] w-[668px]">
                      <div className="flex gap-[6px] h-full items-center relative shrink-0">
                        <div
                          className="relative shrink-0 size-[18px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/2d6614dc75a013c8.svg"
                          />
                        </div>
                        <p className=" leading-[9px] relative shrink-0 text-[#a9c7bc] text-[6px] tracking-[0.48px] whitespace-nowrap">
                          Runs on Atlassian
                        </p>
                      </div>
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[9px] relative shrink-0 text-[#789d90] text-[6px] tracking-[0.48px] whitespace-nowrap">
                          CONFIDENTIAL · SNAPSHOT V3
                        </p>
                      </div>
                    </div>
                    <div className="absolute flex items-center justify-between left-[63px] top-[55px] w-[668px]">
                      <Link
                        className="flex gap-[10px] items-center relative shrink-0"
                        href="/"
                      >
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
                          <p className="font-bold leading-[28.5px] relative shrink-0 text-[#101214] text-[19px] tracking-[-0.57px] whitespace-nowrap">
                            Evyplex
                          </p>
                        </div>
                      </Link>
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#96b3a9] text-[7px] tracking-[0.91px] uppercase whitespace-nowrap">
                          Evidence Report
                        </p>
                      </div>
                    </div>
                    <div className="absolute flex flex-col items-start left-[63px] top-[303.5px] w-[668px]">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[12px] relative shrink-0 text-[#8db3a5] text-[8px] tracking-[1.2px] whitespace-nowrap">
                          RELEASE EVIDENCE PACK
                        </p>
                      </div>
                      <div
                        className="flex flex-col h-[124px] items-start pt-[13px] relative shrink-0 w-[668px]"
                        data-part="Heading 1"
                        role="heading"
                        aria-level={1}
                      >
                        <div className="font-serif  leading-[0] relative shrink-0 text-[0px] text-[white] tracking-[-2px] whitespace-nowrap">
                          <p className="leading-[55.08px] mb-0 text-[54px] tracking-[-2px]">
                            Lumen Pay
                          </p>
                          <p className="font-serif italic leading-[55.08px] text-[#b6d8cb] text-[54px] tracking-[-2px]">
                            Release 2.4
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start pt-[25px] relative shrink-0">
                        <div className="border-[#83b8a5] border-solid border-t-2 h-[2px] relative shrink-0 w-[45px]" />
                      </div>
                      <div className="flex flex-col items-start pt-[18px] relative shrink-0">
                        <p className=" leading-[18.7px] relative shrink-0 text-[#a9c1b8] text-[11px] w-[420px]">
                          Audit-ready evidence for every production change, from
                          approved requirement to deployment.
                        </p>
                      </div>
                    </div>
                    <div className="absolute border-[#406a5b] border-solid border-t-[1px] gap-x-[45px] gap-y-[22px] grid-cols-[__311.50px_311.50px] grid-rows-[__27.50px_27.50px] inline-grid left-[63px] pt-[25px] top-[636.03px]">
                      <div className="col-1 flex flex-col gap-[5px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[9px] relative shrink-0 text-[#7fa396] text-[6px] tracking-[0.6px] uppercase whitespace-nowrap">
                            Framework
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[9px] text-[white] whitespace-nowrap">
                            SOC 2 · CC8.1
                          </p>
                        </div>
                      </div>
                      <div className="col-2 flex flex-col gap-[5px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[9px] relative shrink-0 text-[#7fa396] text-[6px] tracking-[0.6px] uppercase whitespace-nowrap">
                            Evidence period
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[9px] text-[white] whitespace-nowrap">
                            Dec 1–12, 2026
                          </p>
                        </div>
                      </div>
                      <div className="col-1 flex flex-col gap-[5px] items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[9px] relative shrink-0 text-[#7fa396] text-[6px] tracking-[0.6px] uppercase whitespace-nowrap">
                            Frozen
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[9px] text-[white] whitespace-nowrap">
                            Dec 12, 2026 · 11:18 AM
                          </p>
                        </div>
                      </div>
                      <div className="col-2 flex flex-col gap-[5px] items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className=" leading-[9px] relative shrink-0 text-[#7fa396] text-[6px] tracking-[0.6px] uppercase whitespace-nowrap">
                            Prepared by
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[9px] text-[white] whitespace-nowrap">
                            Grace Chen · Compliance Lead
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center pt-[28px] relative shrink-0 w-full">
                  <div
                    className="bg-[white] drop-shadow-[0px_4px_9px_#263b3226] flex flex-col items-start min-h-[1123px] px-[63px] py-[55px] relative shrink-0 w-[794px]"
                    data-part="Article"
                  >
                    <div className="border-[#ccd7d2] border-b-[1px] border-solid grid grid-cols-[___329.80px_329.80px_8.41px] grid-rows-[_42px] h-[43px] relative shrink-0 w-full">
                      <Link
                        className="col-1 flex gap-[10px] items-center justify-self-stretch relative row-1 self-center shrink-0"
                        href="/"
                      >
                        <div className="flex flex-col items-start relative shrink-0 size-[21px]">
                          <div className="absolute flex h-[21px] items-center justify-center left-[-0.92px] top-0 w-[22.837px]">
                            <div className="-skew-x-5 flex-none">
                              <div className="bg-[#1868db] h-[21.08px] relative rounded-[5.01px] w-[21px]" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] tracking-[-0.36px] whitespace-nowrap">
                            Evyplex
                          </p>
                        </div>
                      </Link>
                      <div className="col-2 flex flex-col h-[9px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] text-center tracking-[0.72px] uppercase whitespace-nowrap">
                          Executive summary
                        </p>
                      </div>
                      <div className="col-3 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-mono leading-[normal] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                          02
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[70px] relative shrink-0 w-full">
                      <div
                        className="gap-x-[55px] gap-y-[55px] grid grid-cols-[__413.77px_199.22px] grid-rows-[_199.22px] relative shrink-0 w-full"
                        data-part="Section"
                      >
                        <div className="col-1 flex flex-col h-[131.906px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-extrabold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] tracking-[0.72px] uppercase whitespace-nowrap">
                              Release conclusion
                            </p>
                          </div>
                          <div
                            className="flex flex-col items-start pt-[10px] relative shrink-0 w-full"
                            data-part="Heading 2"
                            role="heading"
                            aria-level={2}
                          >
                            <p className="font-serif leading-[30.68px] relative shrink-0 text-[#1f332b] text-[26px] w-[413.766px]">
                              All high-priority evidence gaps have been
                              addressed.
                            </p>
                          </div>
                          <div className="flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                            <p className=" leading-[13.2px] relative shrink-0 text-[#697972] text-[8px] w-[413.766px]">
                              Release 2.4 contains 38 production changes. Every
                              chain has an approved requirement, merged pull
                              request, successful build, recorded deployment,
                              and production approval. One peer-review gap is
                              retained as a documented accepted risk.
                            </p>
                          </div>
                        </div>
                        <div className="border-[#dce5e0] border-[1px] border-solid col-2 flex flex-col h-[199.219px] items-center justify-center justify-self-stretch p-[23px] relative rounded-[99.609px] row-1 self-center shrink-0">
                          <div
                            aria-hidden
                            className="absolute bg-[#ffffff00] inset-0 pointer-events-none rounded-[99.609px]"
                          />
                          <p className="font-serif  leading-[0] relative shrink-0 text-[#1f332b] text-[0px] text-center whitespace-nowrap">
                            <span className="leading-[55.5px] text-[37px]">
                              100
                            </span>
                            <span className=" font-normal leading-[55.5px] text-[#75857e] text-[9px]">
                              %
                            </span>
                          </p>
                          <div className="flex flex-col items-start pt-[4px] relative shrink-0">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#1f332b] text-[7px] text-center whitespace-nowrap">
                              Release coverage
                            </p>
                          </div>
                          <div className="flex flex-col items-start pt-[4px] relative shrink-0">
                            <p className=" leading-[7px] relative shrink-0 text-[#7b8983] text-[5px] text-center whitespace-nowrap">
                              38 of 38 chains have no open Critical or High
                              gaps.
                            </p>
                          </div>
                          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_#f1f6f3]" />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[50px] relative shrink-0 w-full">
                      <div className="border-[1px] border-[#dce4e0] border-solid grid grid-cols-[____166.50px_166.50px_166.50px_166.50px] grid-rows-[_78px] relative shrink-0 w-full">
                        <div className="border-[#dce4e0] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch min-h-[78px] p-[15px] relative row-1 self-stretch shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-serif leading-[33px] relative shrink-0 text-[#1f332b] text-[22px] whitespace-nowrap">
                              38
                            </p>
                          </div>
                          <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[135.5px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] whitespace-nowrap">
                              Production changes
                            </p>
                          </div>
                        </div>
                        <div className="border-[#dce4e0] border-r-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch min-h-[78px] p-[15px] relative row-1 self-stretch shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-serif leading-[33px] relative shrink-0 text-[#1f332b] text-[22px] whitespace-nowrap">
                              266
                            </p>
                          </div>
                          <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[135.5px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] whitespace-nowrap">
                              Evidence links
                            </p>
                          </div>
                        </div>
                        <div className="border-[#dce4e0] border-r-[1px] border-solid col-3 flex flex-col items-start justify-self-stretch min-h-[78px] p-[15px] relative row-1 self-stretch shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-serif leading-[33px] relative shrink-0 text-[#1f332b] text-[22px] whitespace-nowrap">
                              0
                            </p>
                          </div>
                          <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[135.5px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] whitespace-nowrap">
                              Open high-priority gaps
                            </p>
                          </div>
                        </div>
                        <div className="col-4 flex flex-col items-start justify-self-stretch min-h-[78px] p-[15px] relative row-1 self-stretch shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-serif leading-[33px] relative shrink-0 text-[#1f332b] text-[22px] whitespace-nowrap">
                              1
                            </p>
                          </div>
                          <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[136.5px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] whitespace-nowrap">
                              Accepted risk
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="flex flex-col h-[351px] items-start pt-[48px] relative shrink-0 w-[668px]"
                      data-part="Section"
                    >
                      <div
                        className="border-[#cfd9d4] border-b-[1px] border-solid flex flex-col items-start pb-[10px] relative shrink-0 w-full"
                        data-part="Heading 3"
                        role="heading"
                        aria-level={3}
                      >
                        <p className="font-serif leading-[24px] relative shrink-0 text-[#1f332b] text-[16px] whitespace-nowrap">
                          Evidence rules
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                        <div
                          className="grid grid-cols-[____242.09px_99.91px_155.28px_170.72px] grid-rows-[_______24px_39.50px_39px_39px_39px_39px_39px] h-[259px] relative shrink-0 w-[668px]"
                          data-part="Table"
                        >
                          <div className="border-[#bfcac5] border-b-[1px] border-solid col-1 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[242.094px]">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                              Rule
                            </p>
                          </div>
                          <div className="border-[#bfcac5] border-b-[1px] border-solid col-2 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[99.906px]">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                              Control
                            </p>
                          </div>
                          <div className="border-[#bfcac5] border-b-[1px] border-solid col-3 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[155.281px]">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                              Passing chains
                            </p>
                          </div>
                          <div className="border-[#bfcac5] border-b-[1px] border-solid col-4 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[170.719px]">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                              Result
                            </p>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-2 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Approved requirement
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-REQ
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39.5px] items-start justify-center px-[7px] py-[9px] relative row-2 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39.5px] items-start justify-center px-[7px] py-[9px] relative row-2 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              38 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39.5px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-2 shrink-0 w-[170.719px]">
                            <div className="bg-[#e9f2ff] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/402f2e9f5435d765.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                Passed
                              </p>
                            </div>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-3 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Merged pull request
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-PR
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-3 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-3 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              38 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-3 shrink-0 w-[170.719px]">
                            <div className="bg-[#e9f2ff] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/402f2e9f5435d765.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                Passed
                              </p>
                            </div>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-4 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Independent peer review
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-REVIEW
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-4 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-4 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              37 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-4 shrink-0 w-[170.719px]">
                            <div className="bg-[#fff3eb] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/54ecd05fdc597af1.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#8a6425] text-[5px] whitespace-nowrap">
                                Accepted risk
                              </p>
                            </div>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-5 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Successful build
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-BUILD
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-5 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-5 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              38 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-5 shrink-0 w-[170.719px]">
                            <div className="bg-[#e9f2ff] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/402f2e9f5435d765.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                Passed
                              </p>
                            </div>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-6 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Production deployment
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-DEPLOY
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-6 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-6 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              38 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-6 shrink-0 w-[170.719px]">
                            <div className="bg-[#e9f2ff] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/402f2e9f5435d765.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                Passed
                              </p>
                            </div>
                          </div>
                          <div className="col-1 flex flex-col h-[39px] items-start justify-center relative row-7 shrink-0 w-[242.094px]">
                            <div
                              className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[7px] py-[9px] relative shrink-0 w-[242.094px]"
                              data-part="PrintReport"
                            >
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                  Production approval
                                </p>
                              </div>
                              <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[228.094px]">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                  R-APPROVAL
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-7 shrink-0 w-[99.906px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              CC8.1
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[39px] items-start justify-center px-[7px] py-[9px] relative row-7 shrink-0 w-[155.281px]">
                            <p className=" leading-[9px] relative shrink-0 text-[#66766f] text-[6px] whitespace-nowrap">
                              38 / 38
                            </p>
                          </div>
                          <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[39px] items-start justify-center pb-[9px] pt-[10px] px-[7px] relative row-7 shrink-0 w-[170.719px]">
                            <div className="bg-[#e9f2ff] flex gap-[3px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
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
                                  src="/design/402f2e9f5435d765.svg"
                                />
                              </div>
                              <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                Passed
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border-[#d9e1dd] border-solid border-t-[1px] flex h-[18.5px] items-start justify-between left-[63px] pt-[10px] top-[1069.5px] w-[668px]">
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Evyplex provides evidence-gathering tools, not
                          compliance certification.
                        </p>
                      </div>
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Snapshot v3 · SHA-256 a84f21c8…48a2
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center pt-[28px] relative shrink-0 w-full">
                  <div
                    className="bg-[white] drop-shadow-[0px_4px_9px_#263b3226] flex flex-col items-start min-h-[1123px] px-[63px] py-[55px] relative shrink-0 w-[794px]"
                    data-part="Article"
                  >
                    <div className="border-[#ccd7d2] border-b-[1px] border-solid grid grid-cols-[___329.80px_329.80px_8.41px] grid-rows-[_42px] h-[43px] relative shrink-0 w-full">
                      <Link
                        className="col-1 flex gap-[10px] items-center justify-self-stretch relative row-1 self-center shrink-0"
                        href="/"
                      >
                        <div className="flex flex-col items-start relative shrink-0 size-[21px]">
                          <div className="absolute flex h-[21px] items-center justify-center left-[-0.92px] top-0 w-[22.837px]">
                            <div className="-skew-x-5 flex-none">
                              <div className="bg-[#1868db] h-[21.08px] relative rounded-[5.01px] w-[21px]" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] tracking-[-0.36px] whitespace-nowrap">
                            Evyplex
                          </p>
                        </div>
                      </Link>
                      <div className="col-2 flex flex-col h-[9px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] text-center tracking-[0.72px] uppercase whitespace-nowrap">
                          Trace-chain register
                        </p>
                      </div>
                      <div className="col-3 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-mono leading-[normal] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                          03
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start max-w-[520px] pt-[55px] relative shrink-0 w-[520px]">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-extrabold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] tracking-[0.72px] uppercase whitespace-nowrap">
                          38 production changes
                        </p>
                      </div>
                      <div
                        className="flex flex-col h-[41px] items-start pt-[10px] relative shrink-0 w-[520px]"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-serif leading-[30.68px] relative shrink-0 text-[#1f332b] text-[26px] whitespace-nowrap">
                          Requirement-to-release evidence
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                        <p className=" leading-[13.2px] relative shrink-0 text-[#697972] text-[8px] w-[520px]">
                          Each row represents the evidence chain captured for a
                          work item in release 2.4. References link to the
                          source record in the digital evidence pack.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[30px] relative shrink-0 w-full">
                      <div
                        className="grid grid-cols-[______128.38px_92.77px_133.78px_91.73px_130.95px_90.39px] grid-rows-[_________24px_43.50px_43px_43px_43px_43px_43px_43px_43px] h-[369px] relative shrink-0 w-[668px]"
                        data-part="Table"
                      >
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-1 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[128.375px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            Work item
                          </p>
                        </div>
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-2 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            Requirement
                          </p>
                        </div>
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-3 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            PR / Review
                          </p>
                        </div>
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-4 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            Build
                          </p>
                        </div>
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-5 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            Deploy / Approval
                          </p>
                        </div>
                        <div className="border-[#bfcac5] border-b-[1px] border-solid col-6 flex flex-col h-[24px] items-start justify-center px-[7px] py-[8px] relative row-1 shrink-0 w-[90.391px]">
                          <p className="font-bold leading-[7.5px] relative shrink-0 text-[#6f7e78] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                            Status
                          </p>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-2 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-142
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Merchant payout scheduling
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43.5px] items-start justify-center px-[5px] py-[11px] relative row-2 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-31
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43.5px] items-start justify-center px-[5px] py-[11px] relative row-2 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #284 · 1 approval
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43.5px] items-start justify-center px-[5px] py-[11px] relative row-2 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #991 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43.5px] items-start justify-center px-[5px] py-[11px] relative row-2 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-482 · CAB-118
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43.5px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-2 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-3 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-138
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Risk threshold update
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-3 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-28
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-3 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #281 · self-approved
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-3 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #984 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-3 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-479 · CAB-114
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-3 shrink-0 w-[90.391px]">
                          <div className="bg-[#fff3eb] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#8a6425] text-[5px] whitespace-nowrap">
                              Risk accepted
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-4 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-135
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-4 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-26
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-4 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #276 · 2 approvals
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-4 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #978 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-4 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-474 · CAB-110
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-4 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-5 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-129
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-5 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-24
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-5 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #269 · 1 approval
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-5 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #966 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-5 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-468 · CAB-105
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-5 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-6 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-122
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-6 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-22
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-6 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #257 · 1 approval
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-6 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #951 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-6 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-456 · CAB-98
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-6 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-7 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-119
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-7 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-19
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-7 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #249 · 2 approvals
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-7 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #944 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-7 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-451 · CAB-94
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-7 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-8 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-114
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-8 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-17
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-8 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #241 · 1 approval
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-8 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #932 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-8 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-443 · CAB-87
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-8 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                        <div className="col-1 flex flex-col h-[43px] items-start justify-center relative row-9 shrink-0 w-[128.375px]">
                          <div
                            className="border-[#e2e7e4] border-b-[1px] border-solid flex flex-col items-start px-[5px] py-[11px] relative shrink-0 w-[128.375px]"
                            data-part="PrintReport"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                                PAY-108
                              </p>
                            </div>
                            <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[118.375px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#80908a] text-[5px] whitespace-nowrap">
                                Production change
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-9 shrink-0 w-[92.766px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            PAYREQ-14
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-3 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-9 shrink-0 w-[133.781px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #235 · 1 approval
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-4 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-9 shrink-0 w-[91.734px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            #927 passed
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-5 flex flex-col h-[43px] items-start justify-center px-[5px] py-[11px] relative row-9 shrink-0 w-[130.953px]">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2a4037] text-[7px] whitespace-nowrap">
                            prod-439 · CAB-82
                          </p>
                        </div>
                        <div className="border-[#e2e7e4] border-b-[1px] border-solid col-6 flex flex-col h-[43px] items-start justify-center pb-[11px] pt-[12px] px-[5px] relative row-9 shrink-0 w-[90.391px]">
                          <div className="bg-[#e9f2ff] flex h-[13.5px] items-center px-[5px] py-[3px] relative rounded-[4px] shrink-0">
                            <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                              Complete
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col h-[25px] items-center pt-[16px] relative shrink-0 w-[668px]">
                      <p className=" leading-[9px] relative shrink-0 text-[#81908a] text-[6px] text-center whitespace-nowrap">
                        Showing 8 of 38 chains · Full register continues in the
                        exported report
                      </p>
                    </div>
                    <div className="absolute border-[#d9e1dd] border-solid border-t-[1px] flex h-[18.5px] items-start justify-between left-[63px] pt-[10px] top-[1069.5px] w-[668px]">
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Evyplex provides evidence-gathering tools, not
                          compliance certification.
                        </p>
                      </div>
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Snapshot v3 · SHA-256 a84f21c8…48a2
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center py-[28px] relative shrink-0 w-full">
                  <div
                    className="bg-[white] drop-shadow-[0px_4px_9px_#263b3226] flex flex-col items-start min-h-[1123px] px-[63px] py-[55px] relative shrink-0 w-[794px]"
                    data-part="Article"
                  >
                    <div className="border-[#ccd7d2] border-b-[1px] border-solid grid grid-cols-[___329.80px_329.80px_8.41px] grid-rows-[_42px] h-[43px] relative shrink-0 w-full">
                      <Link
                        className="col-1 flex gap-[10px] items-center justify-self-stretch relative row-1 self-center shrink-0"
                        href="/"
                      >
                        <div className="flex flex-col items-start relative shrink-0 size-[21px]">
                          <div className="absolute flex h-[21px] items-center justify-center left-[-0.92px] top-0 w-[22.837px]">
                            <div className="-skew-x-5 flex-none">
                              <div className="bg-[#1868db] h-[21.08px] relative rounded-[5.01px] w-[21px]" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] tracking-[-0.36px] whitespace-nowrap">
                            Evyplex
                          </p>
                        </div>
                      </Link>
                      <div className="col-2 flex flex-col h-[9px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[9px] relative shrink-0 text-[#74827c] text-[6px] text-center tracking-[0.72px] uppercase whitespace-nowrap">{`Risk & verification`}</p>
                      </div>
                      <div className="col-3 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className="font-mono leading-[normal] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                          04
                        </p>
                      </div>
                    </div>
                    <div
                      className="flex flex-col items-start pt-[48px] relative shrink-0 w-[668px]"
                      data-part="Section"
                    >
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-extrabold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] tracking-[0.72px] uppercase whitespace-nowrap">
                          Accepted risk · R-REVIEW
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                        <div className="bg-[#fcfaf4] border-[#e1d4b8] border-[1px] border-solid flex flex-col h-[124.875px] items-start overflow-clip relative rounded-[6px] shrink-0 w-full">
                          <div className="flex gap-[12px] items-start p-[16px] relative shrink-0 w-full">
                            <div className="bg-[#f2e8d1] grid grid-cols-[_34px] grid-rows-[_34px] relative rounded-[6px] shrink-0 size-[34px]">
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
                                  src="/design/70bc70249dccc047.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col items-start relative shrink-0 w-[588px]">
                              <div
                                className="flex flex-col items-start relative shrink-0 w-full"
                                data-part="Heading 3"
                                role="heading"
                                aria-level={3}
                              >
                                <p className="font-serif leading-[21px] relative shrink-0 text-[#1f332b] text-[14px] whitespace-nowrap">
                                  PAY-138 · Independent peer review missing
                                </p>
                              </div>
                              <div className="flex flex-col items-start pt-[6px] relative shrink-0 w-full">
                                <p className=" leading-[11.2px] relative shrink-0 text-[#756d5f] text-[7px] w-[588px]">
                                  Pull request #281 was approved by its author.
                                  The release manager accepted this risk because
                                  the emergency threshold change received
                                  retrospective CTO approval and was
                                  independently reviewed in the production
                                  change meeting.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="border-[#e6dcc7] border-solid border-t-[1px] grid grid-cols-[___222px_222px_222px] grid-rows-[_40.50px] relative shrink-0 w-full">
                            <div className="border-[#e6dcc7] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#8b8069] text-[5px] whitespace-nowrap">
                                  Accepted by
                                </p>
                              </div>
                              <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[201px]">
                                <p className="font-bold leading-[9px] relative shrink-0 text-[#504a3f] text-[6px] whitespace-nowrap">
                                  Grace Chen
                                </p>
                              </div>
                            </div>
                            <div className="border-[#e6dcc7] border-r-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#8b8069] text-[5px] whitespace-nowrap">
                                  Accepted at
                                </p>
                              </div>
                              <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[201px]">
                                <p className="font-bold leading-[9px] relative shrink-0 text-[#504a3f] text-[6px] whitespace-nowrap">
                                  Dec 12, 2026 · 10:58 AM
                                </p>
                              </div>
                            </div>
                            <div className="border-[#e6dcc7] border-r-[1px] border-solid col-3 flex flex-col items-start justify-self-stretch p-[10px] relative row-1 self-stretch shrink-0">
                              <div className="flex flex-col items-start relative shrink-0 w-full">
                                <p className=" leading-[7.5px] relative shrink-0 text-[#8b8069] text-[5px] whitespace-nowrap">
                                  Compensating control
                                </p>
                              </div>
                              <div className="flex flex-col h-[13px] items-start pt-[4px] relative shrink-0 w-[201px]">
                                <p className="font-bold leading-[9px] relative shrink-0 text-[#504a3f] text-[6px] whitespace-nowrap">
                                  CAB-114 retrospective approval
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[45px] relative shrink-0 w-full">
                      <div
                        className="bg-[#0e1624] flex gap-[16px] items-start p-[22px] relative rounded-[7px] shrink-0 w-full"
                        data-part="Section"
                      >
                        <div className="border-[#557d6f] border-[1px] border-solid grid grid-cols-[_45px] grid-rows-[_45px] relative rounded-[23.5px] shrink-0 size-[47px]">
                          <div
                            className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[27px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/1ffdfaa759709647.svg"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0 w-[349.938px]">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-extrabold leading-[9px] relative shrink-0 text-[#8fc0af] text-[6px] tracking-[0.72px] uppercase whitespace-nowrap">
                              Snapshot integrity
                            </p>
                          </div>
                          <div
                            className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[349.938px]"
                            data-part="Heading 2"
                            role="heading"
                            aria-level={2}
                          >
                            <p className="font-serif leading-[33px] relative shrink-0 text-[22px] text-[white] whitespace-nowrap">
                              Hash verified
                            </p>
                          </div>
                          <div className="flex flex-col h-[16px] items-start pt-[5px] relative shrink-0 w-[349.938px]">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#abc1b9] text-[7px] whitespace-nowrap">
                              The canonical evidence stored for this snapshot
                              matches the SHA-256 hash recorded when it was
                              frozen.
                            </p>
                          </div>
                          <div className="flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                            <div className="bg-[#102f27] flex flex-col items-start p-[7px] relative rounded-[4px] shrink-0 w-full">
                              <p className="font-mono leading-[normal] relative shrink-0 text-[#c4d8d1] text-[6px] whitespace-nowrap">
                                a84f21c87e3b9d4f6a0c8ef21b56d13b7e921cc48a2
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className="flex flex-col h-[167px] items-start pt-[48px] relative shrink-0 w-[668px]"
                      data-part="Section"
                    >
                      <div
                        className="border-[#cfd9d4] border-b-[1px] border-solid flex flex-col items-start pb-[10px] relative shrink-0 w-full"
                        data-part="Heading 3"
                        role="heading"
                        aria-level={3}
                      >
                        <p className="font-serif leading-[24px] relative shrink-0 text-[#1f332b] text-[16px] whitespace-nowrap">
                          Review sign-off
                        </p>
                      </div>
                      <div className="flex flex-col h-[21px] items-start pt-[10px] relative shrink-0 w-[668px]">
                        <p className=" leading-[10.85px] relative shrink-0 text-[#74827c] text-[7px] whitespace-nowrap">
                          This section may be completed by the reviewing party.
                          Signing acknowledges review of the evidence pack and
                          does not constitute certification by Evyplex.
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[45px] relative shrink-0 w-full">
                        <div className="gap-x-[20px] gap-y-[20px] grid grid-cols-[___196.25px_294.38px_137.38px] grid-rows-[_18px] relative shrink-0 w-full">
                          <div className="border-[#73827c] border-solid border-t-[1px] col-1 flex flex-col items-start justify-self-stretch pt-[8px] relative row-1 self-stretch shrink-0">
                            <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                              Reviewer name
                            </p>
                          </div>
                          <div className="border-[#73827c] border-solid border-t-[1px] col-2 flex flex-col items-start justify-self-stretch pt-[8px] relative row-1 self-stretch shrink-0">
                            <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                              Signature
                            </p>
                          </div>
                          <div className="border-[#73827c] border-solid border-t-[1px] col-3 flex flex-col items-start justify-self-stretch pt-[8px] relative row-1 self-stretch shrink-0">
                            <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                              Date
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute border-[#d9e1dd] border-solid border-t-[1px] flex h-[18.5px] items-start justify-between left-[63px] pt-[10px] top-[1069.5px] w-[668px]">
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Evyplex provides evidence-gathering tools, not
                          compliance certification.
                        </p>
                      </div>
                      <div className="flex flex-col h-full items-start relative shrink-0">
                        <p className=" leading-[7.5px] relative shrink-0 text-[#8a9691] text-[5px] whitespace-nowrap">
                          Snapshot v3 · SHA-256 a84f21c8…48a2
                        </p>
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
