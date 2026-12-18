import { Image, Link } from "../../../site/app/ui";
import Sidebar from "./Sidebar";
export default function Packs() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_927px] h-[927px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Packs" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[160.953px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[160.953px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Evidence packs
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
              <div className="flex items-center justify-between relative shrink-0 w-full">
                <div className="flex flex-col items-start relative shrink-0 w-[281.375px]">
                  <div
                    className="flex flex-col items-start relative shrink-0 w-full"
                    data-part="Heading 2"
                    role="heading"
                    aria-level={2}
                  >
                    <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                      Frozen, verifiable evidence
                    </p>
                  </div>
                  <div className="flex flex-col h-[19px] items-start pt-[5px] relative shrink-0 w-[281.375px]">
                    <p className=" leading-[13.5px] relative shrink-0 text-[#75837e] text-[9px] whitespace-nowrap">
                      Each pack is an immutable record of a release at a point
                      in time.
                    </p>
                  </div>
                </div>
                <Link
                  className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
                  href="/freeze"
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
                      src="/design/aabe00b0d62f3b2f.svg"
                    />
                  </div>
                  <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                    Freeze new snapshot
                  </p>
                </Link>
              </div>
              <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div
                  className="gap-x-[16px] gap-y-[16px] grid grid-cols-[___47px_596.27px_242.73px] grid-rows-[_106px] p-[21px] relative rounded-[6px] shrink-0 w-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(165.04944310948486deg, rgb(12, 102, 228) 7.735%, rgb(107, 119, 188) 92.265%)",
                  }}
                  data-part="Section"
                >
                  <div className="bg-[white] col-1 grid grid-cols-[_47px] grid-rows-[_47px] justify-self-start relative rounded-[9px] row-1 self-center shrink-0 size-[47px]">
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[25px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/e27272fa0ff337dd.svg"
                      />
                    </div>
                  </div>
                  <div className="col-2 flex flex-col h-[106px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                    <div className="flex gap-[8px] items-center relative shrink-0 w-full">
                      <div className="bg-[#e9f2ff] flex gap-[4px] items-center px-[8px] py-[5px] relative rounded-[99px] shrink-0">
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
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#1868db] text-[9px] whitespace-nowrap">
                          Current
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className=" leading-[12px] relative shrink-0 text-[#a9c2b9] text-[8px] whitespace-nowrap">
                          Snapshot v3
                        </p>
                      </div>
                    </div>
                    <div
                      className="flex flex-col h-[36px] items-start pt-[7px] relative shrink-0 w-[596.266px]"
                      data-part="Heading 2"
                      role="heading"
                      aria-level={2}
                    >
                      <p className="font-serif leading-[28.5px] relative shrink-0 text-[19px] text-[white] whitespace-nowrap">
                        Lumen Pay · Release 2.4
                      </p>
                    </div>
                    <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[596.266px]">
                      <p className=" leading-[12px] relative shrink-0 text-[#a4bbb3] text-[8px] whitespace-nowrap">
                        Frozen by Grace Chen on Dec 12, 2026 at 11:18 AM
                      </p>
                    </div>
                    <div className="flex gap-[7px] h-[32px] items-center pt-[12px] relative shrink-0 w-[596.266px]">
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#81a69a] text-[7px] tracking-[0.56px] whitespace-nowrap">
                          SHA-256
                        </p>
                      </div>
                      <div className="bg-[#0e3027] flex flex-col items-start px-[7px] py-[5px] relative rounded-[4px] shrink-0">
                        <p className="font-mono leading-[normal] relative shrink-0 text-[#d8e8e2] text-[8px] whitespace-nowrap">
                          a84f21c87e3b9d4f...6d13b7e921cc48a2
                        </p>
                      </div>
                      <div
                        className="flex flex-col items-start justify-center relative shrink-0"
                        data-part="Button"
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
                            src="/design/5b5405cd6ce96015.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-3 flex gap-[7px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                    <Link
                      className="border-[#74a493] border-[1px] border-solid flex gap-[6px] items-center px-[11px] py-[9px] relative rounded-[6px] shrink-0"
                      href="/verify"
                    >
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
                          src="/design/2bc1b67c77b147bd.svg"
                        />
                      </div>
                      <p className="font-bold leading-[13.5px] relative shrink-0 text-[#d4e6df] text-[9px] text-center whitespace-nowrap">
                        Verify snapshot
                      </p>
                    </Link>
                    <Link
                      className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
                      href="/export"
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
                          src="/design/24d4d73198bde5d9.svg"
                        />
                      </div>
                      <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                        Export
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
                          src="/design/95c159d6ef29ebcf.svg"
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
                    <div className="flex flex-col items-start relative shrink-0 w-[98.484px]">
                      <div
                        className="flex flex-col items-start relative shrink-0 w-full"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                          Pack contents
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[98.484px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                          Snapshot v3 · Release 2.4
                        </p>
                      </div>
                    </div>
                    <Link
                      className="flex gap-[5px] items-center relative shrink-0"
                      href="/report"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        Open print view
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
                  <div className="border-[#e6eae8] border-b-[1px] border-solid grid grid-cols-[____239.50px_239.50px_239.50px_239.50px] grid-rows-[_86px] relative shrink-0 w-full">
                    <div className="border-[#e6eae8] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch p-[19px] relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-serif leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                          38
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[200.5px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7c8984] text-[8px] whitespace-nowrap">
                          Trace chains
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eae8] border-r-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch p-[19px] relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-serif leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                          266
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[200.5px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7c8984] text-[8px] whitespace-nowrap">
                          Evidence links
                        </p>
                      </div>
                    </div>
                    <div className="border-[#e6eae8] border-r-[1px] border-solid col-3 flex flex-col items-start justify-self-stretch p-[19px] relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-serif leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                          100%
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[200.5px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7c8984] text-[8px] whitespace-nowrap">
                          Release coverage
                        </p>
                      </div>
                    </div>
                    <div className="col-4 flex flex-col items-start justify-self-stretch p-[19px] relative row-1 self-stretch shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-serif leading-[33px] relative shrink-0 text-[#101214] text-[22px] whitespace-nowrap">
                          1
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[201.5px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7c8984] text-[8px] whitespace-nowrap">
                          Accepted risk
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-[__479px_479px] grid-rows-[__59px_58px] relative shrink-0 w-full">
                    <div className="border-[#e6eae8] border-b-[1px] border-r-[1px] border-solid col-1 flex gap-[10px] items-center justify-self-stretch px-[18px] py-[14px] relative row-1 self-stretch shrink-0">
                      <div className="bg-[#e9f2ff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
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
                            src="/design/1ed1e34d66290830.svg"
                          />
                        </div>
                      </div>
                      <div className="flex flex-[376_0_0] flex-col items-start min-w-px relative">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                            Confluence evidence page
                          </p>
                        </div>
                        <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[376px]">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7d8a85] text-[7px] whitespace-nowrap">
                            Published to PAY Requirements
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex flex-col items-start justify-center relative shrink-0"
                        data-part="Button"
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
                            src="/design/6481c20df898a3d4.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eae8] border-b-[1px] border-solid col-2 flex gap-[10px] items-center justify-self-stretch px-[18px] py-[14px] relative row-1 self-stretch shrink-0">
                      <div className="bg-[#e9f2ff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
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
                            src="/design/c60f029f34a424aa.svg"
                          />
                        </div>
                      </div>
                      <div className="flex flex-[377_0_0] flex-col items-start min-w-px relative">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                            CSV evidence register
                          </p>
                        </div>
                        <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[377px]">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7d8a85] text-[7px] whitespace-nowrap">
                            38 chains · 266 links
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex flex-col items-start justify-center relative shrink-0"
                        data-part="Button"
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
                            src="/design/6481c20df898a3d4.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e6eae8] border-r-[1px] border-solid col-1 flex gap-[10px] items-center justify-self-stretch px-[18px] py-[14px] relative row-2 self-stretch shrink-0">
                      <div className="bg-[#e9f2ff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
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
                            src="/design/1ed1e34d66290830.svg"
                          />
                        </div>
                      </div>
                      <div className="flex flex-[376_0_0] flex-col items-start min-w-px relative">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                            Canonical JSON
                          </p>
                        </div>
                        <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[376px]">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7d8a85] text-[7px] whitespace-nowrap">
                            Source record used for verification
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex flex-col items-start justify-center relative shrink-0"
                        data-part="Button"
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
                            src="/design/6481c20df898a3d4.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-2 flex gap-[10px] items-center justify-self-stretch px-[18px] py-[14px] relative row-2 self-stretch shrink-0">
                      <div className="bg-[#e9f2ff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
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
                            src="/design/f2fdc8af5b1052cc.svg"
                          />
                        </div>
                      </div>
                      <div className="flex flex-[377_0_0] flex-col items-start min-w-px relative">
                        <div className="flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                            Print-ready report
                          </p>
                        </div>
                        <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[377px]">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7d8a85] text-[7px] whitespace-nowrap">
                            Cover, summary, chains and sign-off
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex flex-col items-start justify-center relative shrink-0"
                        data-part="Button"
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
                            src="/design/6481c20df898a3d4.svg"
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
                    <div className="flex flex-col items-start relative shrink-0 w-[189.938px]">
                      <div
                        className="flex flex-col items-start relative shrink-0 w-full"
                        data-part="Heading 2"
                        role="heading"
                        aria-level={2}
                      >
                        <p className="font-bold leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                          Snapshot history
                        </p>
                      </div>
                      <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[189.938px]">
                        <p className=" leading-[12px] relative shrink-0 text-[#7a8883] text-[8px] whitespace-nowrap">
                          Previous versions remain immutable and verifiable
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[11px] gap-y-[11px] grid grid-cols-[_____28px_613.73px_100px_100px_36.27px] grid-rows-[_28px] px-[18px] py-[13px] relative shrink-0 w-full">
                    <div className="bg-[#edf1ef] col-1 grid grid-cols-[_28px] grid-rows-[_28px] justify-self-start relative rounded-[5px] row-1 self-center shrink-0 size-[28px]">
                      <p className="col-1 font-bold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#4e655d] text-[8px] whitespace-nowrap">
                        v2
                      </p>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-center shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                          Release 2.4
                        </p>
                      </div>
                      <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[613.734px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          Dec 12, 2026 · 10:31 AM · Grace Chen
                        </p>
                      </div>
                    </div>
                    <div className="col-3 flex flex-col items-start justify-self-stretch pt-[2px] relative row-1 self-center shrink-0">
                      <div className="flex flex-col h-[10.5px] items-start relative shrink-0 w-[100px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          96% coverage
                        </p>
                      </div>
                    </div>
                    <div className="col-4 flex flex-col items-start justify-self-stretch pt-[2px] relative row-1 self-center shrink-0">
                      <div className="flex flex-col h-[10.5px] items-start relative shrink-0 w-[100px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          2 open gaps
                        </p>
                      </div>
                    </div>
                    <Link
                      className="col-5 flex items-center justify-self-stretch relative row-1 self-center shrink-0"
                      href="/verify"
                    >
                      <p className=" leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        Verify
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
                          src="/design/1ab9c58673b4c37f.svg"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="gap-x-[11px] gap-y-[11px] grid grid-cols-[_____28px_613.73px_100px_100px_36.27px] grid-rows-[_28px] px-[18px] py-[13px] relative shrink-0 w-full">
                    <div className="bg-[#edf1ef] col-1 grid grid-cols-[_28px] grid-rows-[_28px] justify-self-start relative rounded-[5px] row-1 self-center shrink-0 size-[28px]">
                      <p className="col-1 font-bold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#4e655d] text-[8px] whitespace-nowrap">
                        v1
                      </p>
                    </div>
                    <div className="col-2 flex flex-col items-start justify-self-stretch relative row-1 self-center shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                          Release 2.4
                        </p>
                      </div>
                      <div className="flex flex-col h-[12.5px] items-start pt-[2px] relative shrink-0 w-[613.734px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          Dec 11, 2026 · 4:08 PM · Grace Chen
                        </p>
                      </div>
                    </div>
                    <div className="col-3 flex flex-col items-start justify-self-stretch pt-[2px] relative row-1 self-center shrink-0">
                      <div className="flex flex-col h-[10.5px] items-start relative shrink-0 w-[100px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          89% coverage
                        </p>
                      </div>
                    </div>
                    <div className="col-4 flex flex-col items-start justify-self-stretch pt-[2px] relative row-1 self-center shrink-0">
                      <div className="flex flex-col h-[10.5px] items-start relative shrink-0 w-[100px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7e8b86] text-[7px] whitespace-nowrap">
                          4 open gaps
                        </p>
                      </div>
                    </div>
                    <Link
                      className="col-5 flex items-center justify-self-stretch relative row-1 self-center shrink-0"
                      href="/verify"
                    >
                      <p className=" leading-[12px] relative shrink-0 text-[#1868db] text-[8px] text-center whitespace-nowrap">
                        Verify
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
                          src="/design/1ab9c58673b4c37f.svg"
                        />
                      </div>
                    </Link>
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
