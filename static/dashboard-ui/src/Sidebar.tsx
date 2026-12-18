import { Image } from "../../../site/app/ui";
import { Link } from "../../../site/app/ui";
export default function Sidebar({ active }: { active: string }) {
  return (
    <div
      className="bg-[white] border-[#dcdfe4] border-r-[1px] border-solid flex flex-col h-[903px] items-start pb-[15px] pt-[22px] px-[14px] relative shrink-0 w-full"
      data-part="Sidebar"
    >
      <div className="flex items-start justify-between pb-[19px] px-[10px] relative shrink-0 w-full">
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
      </div>
      <div className="bg-[#f7f8f9] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center p-[10px] relative rounded-[7px] shrink-0 w-full">
        <div className="bg-[#e9f2ff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
          <p className="col-1 font-extrabold justify-self-center leading-[15px] relative row-1 self-center shrink-0 text-[#1868db] text-[10px] whitespace-nowrap">
            LP
          </p>
        </div>
        <div className="flex flex-[112_0_0] flex-col items-start min-w-px relative">
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <p className=" leading-[12px] relative shrink-0 text-[#7e8188] text-[9px] whitespace-nowrap">
              Workspace
            </p>
          </div>
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <p className="font-bold leading-[15px] relative shrink-0 text-[#101214] text-[10px] whitespace-nowrap">
              Lumen Pay
            </p>
          </div>
        </div>
        <div className="flex flex-col items-start relative shrink-0 size-[15px]">
          <div className="absolute flex items-center justify-center left-0 size-[15px] top-0">
            <div className="flex-none rotate-90">
              <div className="relative size-[15px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/76b3974e4cfcd8e0.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="flex flex-col h-[424px] items-start pt-[22px] relative shrink-0 w-full"
        data-part="Navigation"
      >
        <div className="flex flex-col items-start px-[10px] relative shrink-0 w-full">
          <p className="font-bold leading-[12px] relative shrink-0 text-[#7e8188] text-[9px] tracking-[0.96px] uppercase whitespace-nowrap">
            Evidence
          </p>
        </div>
        <div className="flex flex-col items-center pt-[7px] relative shrink-0 w-full">
          <Link
            href="/dashboard"
            aria-current={active === "Dashboard" ? "page" : undefined}
          >
            {active === "Dashboard" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/0e63c3581c812dba.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Overview
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/0e59d03277596dfc.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Overview
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/period"
            aria-current={active === "Period" ? "page" : undefined}
          >
            {active === "Period" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/b8200144f4292445.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Period evidence
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/44879083503af849.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Period evidence
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/gaps"
            aria-current={active === "Gaps" ? "page" : undefined}
          >
            {active === "Gaps" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/caae272149b4d1a5.svg"
                  />
                </div>
                <div className="flex flex-[119.578_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Gaps
                  </p>
                </div>
                <div className="bg-[#ffeceb] flex flex-col items-start px-[6px] py-[2px] relative rounded-[10px] shrink-0">
                  <p className="font-bold leading-[12px] relative shrink-0 text-[#c9372c] text-[9px] whitespace-nowrap">
                    4
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/3580475a1c330478.svg"
                  />
                </div>
                <div className="flex flex-[119.578_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Gaps
                  </p>
                </div>
                <div className="bg-[#ffeceb] flex flex-col items-start px-[6px] py-[2px] relative rounded-[10px] shrink-0">
                  <p className="font-bold leading-[12px] relative shrink-0 text-[#c9372c] text-[9px] whitespace-nowrap">
                    4
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/packs"
            aria-current={active === "Packs" ? "page" : undefined}
          >
            {active === "Packs" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/9e18443245bef936.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Evidence packs
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/1a19ace60f1cdec6.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Evidence packs
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/report"
            aria-current={active === "Report" ? "page" : undefined}
          >
            {active === "Report" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/87ba5a2e45839917.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Print report
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/ea3bc22ee5d57398.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Print report
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/assistant"
            aria-current={active === "Assistant" ? "page" : undefined}
          >
            {active === "Assistant" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/7c57ab508bd6c282.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Audit assistant
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/7ab7ca38b97efef6.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Audit assistant
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center pt-[2px] relative shrink-0 w-full">
          <Link
            href="/issue"
            aria-current={active === "Issue" ? "page" : undefined}
          >
            {active === "Issue" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/68e6f9860c1bd08a.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Issue panel demo
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/3b240d0dcdedaf02.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Issue panel demo
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-start pt-[24px] relative shrink-0 w-full">
          <div className="flex flex-col items-start px-[10px] relative shrink-0 w-full">
            <p className="font-bold leading-[12px] relative shrink-0 text-[#7e8188] text-[9px] tracking-[0.96px] uppercase whitespace-nowrap">
              Configuration
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center pt-[7px] relative shrink-0 w-full">
          <Link
            href="/controls"
            aria-current={active === "Controls" ? "page" : undefined}
          >
            {active === "Controls" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/8ef99dbd48f467e2.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">{`Controls & rules`}</p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/b2e6c44678fc67e0.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">{`Controls & rules`}</p>
                </div>
              </div>
            )}
          </Link>
        </div>
        <div className="flex flex-col items-center py-[2px] relative shrink-0 w-full">
          <Link
            href="/settings"
            aria-current={active === "Settings" ? "page" : undefined}
          >
            {active === "Settings" ? (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div
                  aria-hidden
                  className="absolute bg-[#e9f2ff] inset-0 pointer-events-none rounded-[4px]"
                />
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/647141b7ae18ace9.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#1868db] text-[12px] whitespace-nowrap">
                    Settings
                  </p>
                </div>
                <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
              </div>
            ) : (
              <div
                className="flex gap-[10px] items-center px-[10px] py-[9px] relative rounded-[4px] shrink-0 w-[195px]"
                data-part="Button"
              >
                <div className="relative shrink-0 size-[18px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/4208fe1e79c0aa78.svg"
                  />
                </div>
                <div className="flex flex-[147_0_0] flex-col items-start min-w-px relative">
                  <p className=" leading-[16.5px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                    Settings
                  </p>
                </div>
              </div>
            )}
          </Link>
        </div>
      </div>
      <div
        className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full"
        data-part="Container:align"
      >
        <div className="flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-[#f6eafa] border-[#dfc0ee] border-[1px] border-solid flex flex-col items-start p-[12px] relative rounded-[6px] shrink-0 w-full">
            <div className="flex flex-col items-start pb-[9px] relative shrink-0">
              <div className="bg-[white] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[6px] shrink-0 size-[27px]">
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
                    src="/design/936867ca3d4e8814.svg"
                  />
                </div>
              </div>
            </div>
            <p className="font-bold leading-[15px] relative shrink-0 text-[#101214] text-[10px] whitespace-nowrap">
              Audit Assistant
            </p>
            <div className="flex flex-col h-[16px] items-start pt-[4px] relative shrink-0 w-[169px]">
              <p className=" leading-[12px] relative shrink-0 text-[#505258] text-[9px] whitespace-nowrap">
                Ask about your evidence in plain language.
              </p>
            </div>
            <div className="flex flex-col items-center pt-[10px] relative shrink-0 w-full">
              <Link
                className="flex gap-[6px] items-center relative shrink-0"
                href="/assistant"
              >
                <p className="font-bold leading-[13.5px] relative shrink-0 text-[#803fa5] text-[9px] text-center whitespace-nowrap">
                  Open assistant
                </p>
                <div className="relative shrink-0 size-[14px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/00362dd6b643fcbc.svg"
                  />
                </div>
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center pt-[13px] relative shrink-0 w-full">
            <div className="border-[#dcdfe4] border-solid border-t-[1px] flex gap-[8px] items-center pt-[15px] px-[8px] relative shrink-0 w-[195px]">
              <div className="bg-[#e9f2ff] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[14.5px] shrink-0 size-[29px]">
                <p className="col-1 font-extrabold justify-self-center leading-[13.5px] relative row-1 self-center shrink-0 text-[#1868db] text-[9px] whitespace-nowrap">
                  GC
                </p>
              </div>
              <div className="flex flex-[119_0_0] flex-col items-start min-w-px relative">
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                    Grace Chen
                  </p>
                </div>
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className=" leading-[12px] relative shrink-0 text-[#7e8188] text-[9px] whitespace-nowrap">
                    Compliance lead
                  </p>
                </div>
              </div>
              <div className="relative shrink-0 size-[15px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/86fd4fd925c6334f.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
