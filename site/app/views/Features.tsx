import Image from "next/image";
import Link from "next/link";
export default function Features() {
  return (
    <div
      className="landing-card flex flex-col items-start px-[36px] py-[128px] relative size-full"
      data-part="Section"
    >
      <div className="flex gap-[9px] h-[12px] items-center relative shrink-0 w-full">
        <div className="border-[#1868db] border-solid border-t-[1px] h-px relative shrink-0 w-[23px]" />
        <p className="font-extrabold leading-[12px] relative shrink-0 landing-blue text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
          A clearer path to audit readiness
        </p>
      </div>
      <div className="flex flex-col items-start pt-[30px] relative shrink-0 w-full">
        <div className="gap-x-[80px] gap-y-[80px] grid grid-cols-[__685px_411px] grid-rows-[_105.81px] relative shrink-0 w-full">
          <div
            className="col-1 flex flex-col h-[105.813px] items-start justify-self-stretch relative row-1 self-end shrink-0"
            data-part="Heading 2"
            role="heading"
            aria-level={2}
          >
            <div className="font-bold leading-[0] relative shrink-0 landing-ink text-[49px] tracking-[-1.96px] whitespace-nowrap">
              <p className="leading-[52.92px] mb-0">Know what’s ready.</p>
              <p className="leading-[52.92px]">Know what needs attention.</p>
            </div>
          </div>
          <div className="col-2 flex flex-col h-[47px] items-start justify-self-stretch pb-[5px] relative row-1 self-end shrink-0">
            <p className=" leading-[21px] relative shrink-0 text-[12px] landing-muted w-[411px]">
              Give compliance and engineering one shared view of release
              evidence—without changing how either team works.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start pt-[70px] relative shrink-0 w-full">
        <div className="gap-x-[100px] gap-y-[100px] grid grid-cols-[__457.30px_618.70px] grid-rows-[_430px] relative shrink-0 w-full">
          <div className="landing-recess landing-border border-[1px] border-solid col-1 h-[430px] justify-self-stretch min-h-[430px] overflow-clip relative rounded-[8px] row-1 self-center shrink-0">
            <div className="coverage-wave absolute border-[1px] landing-border border-solid left-[52.63px] rounded-[175px] size-[350px] top-[39px]" />
            <div className="coverage-wave absolute border-[1px] landing-border border-solid left-[7.63px] rounded-[220px] size-[440px] top-[-6px]" />
            <div className="absolute bg-[#ffffff00] left-[115.14px] rounded-[112.5px] shadow-[0px_12px_30px_0px_#163c2e1c] size-[225px] top-[83.5px]">
              <div className="absolute landing-card left-[27px] rounded-[85.5px] size-[171px] top-[27px]" />
              <div className="absolute flex flex-col items-center left-[64.98px] top-[62.5px]">
                <p className="font-serif leading-[72px] relative shrink-0 landing-ink text-[48px] whitespace-nowrap">
                  89%
                </p>
                <p className="font-bold leading-[13.5px] relative shrink-0 landing-ink text-[9px] whitespace-nowrap">
                  Release coverage
                </p>
                <div className="flex flex-col items-start pt-[4px] relative shrink-0">
                  <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted whitespace-nowrap">
                    34 of 38 complete
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute flex gap-[17px] h-[9px] items-start left-[119px] top-[335.5px]">
              <div className="flex gap-[4px] h-full items-center relative shrink-0">
                <div className="bg-[#1868db] relative rounded-[3px] shrink-0 size-[6px]" />
                <p className=" leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                  Complete chains
                </p>
                <div className="flex flex-col items-start pl-[2px] relative shrink-0 size-[9px]">
                  <p className="font-bold leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                    34
                  </p>
                </div>
              </div>
              <div className="flex gap-[4px] h-full items-center relative shrink-0">
                <div className="bg-[#c9372c] relative rounded-[3px] shrink-0 size-[6px]" />
                <p className=" leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                  Open gaps
                </p>
                <div className="flex flex-col h-[9px] items-start pl-[2px] relative shrink-0 w-[6px]">
                  <p className="font-bold leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                    4
                  </p>
                </div>
              </div>
              <div className="flex gap-[4px] h-full items-center relative shrink-0">
                <div className="bg-[#db8b3f] relative rounded-[3px] shrink-0 size-[6px]" />
                <p className=" leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                  Accepted risks
                </p>
                <div className="flex flex-col h-[9px] items-start pl-[2px] relative shrink-0 w-[6px]">
                  <p className="font-bold leading-[9px] relative shrink-0 text-[6px] landing-muted whitespace-nowrap">
                    1
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-2 flex flex-col h-[290.031px] items-start justify-self-stretch relative row-1 self-center shrink-0">
            <div
              className="landing-border border-b-[1px] border-solid flex gap-[18px] h-[98.344px] items-start pb-[23px] relative shrink-0 w-full"
              data-part="Article"
            >
              <div className="landing-tint grid grid-cols-[_38px] grid-rows-[_38px] relative rounded-[4px] shrink-0 size-[38px]">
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
                    src="/design/09af2ce9d968828a.svg"
                  />
                </div>
              </div>
              <div className="flex flex-col h-full items-start relative shrink-0 w-[448.703px]">
                <div
                  className="flex flex-col items-start relative shrink-0 w-full"
                  data-part="Heading 3"
                  role="heading"
                  aria-level={3}
                >
                  <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                    Surface gaps before the audit
                  </p>
                </div>
                <div className="flex flex-col h-[22px] items-start pt-[7px] relative shrink-0 w-[448.703px]">
                  <p className=" leading-[14.85px] relative shrink-0 text-[9px] landing-muted whitespace-nowrap">
                    Every failed evidence rule becomes an actionable gap with
                    severity, owner, and a clear path to resolution.
                  </p>
                </div>
                <div className="h-[25.5px] relative shrink-0 w-full">
                  <Link
                    className="absolute flex gap-[6px] items-center left-0 top-[10px]"
                    href="/gaps"
                  >
                    <p className="font-bold leading-[12px] relative shrink-0 landing-blue text-[8px] whitespace-nowrap">
                      Explore gap management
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
              </div>
            </div>
            <div
              className="landing-border border-b-[1px] border-solid flex gap-[18px] items-start py-[23px] relative shrink-0 w-full"
              data-part="Article"
            >
              <div className="landing-tint grid grid-cols-[_38px] grid-rows-[_38px] relative rounded-[4px] shrink-0 size-[38px]">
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
                    src="/design/48049728af22a25a.svg"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-[431.406px]">
                <div
                  className="flex flex-col items-start relative shrink-0 w-full"
                  data-part="Heading 3"
                  role="heading"
                  aria-level={3}
                >
                  <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                    Freeze the record with confidence
                  </p>
                </div>
                <div className="flex flex-col h-[22px] items-start pt-[7px] relative shrink-0 w-[431.406px]">
                  <p className=" leading-[14.85px] relative shrink-0 text-[9px] landing-muted whitespace-nowrap">
                    Immutable snapshots preserve the exact evidence state, who
                    froze it, when, and its verification hash.
                  </p>
                </div>
              </div>
            </div>
            <div
              className="landing-border border-b-[1px] border-solid flex gap-[18px] items-start py-[23px] relative shrink-0 w-full"
              data-part="Article"
            >
              <div className="landing-tint grid grid-cols-[_38px] grid-rows-[_38px] relative rounded-[4px] shrink-0 size-[38px]">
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
                    src="/design/2016b4050d3f2b3e.svg"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-[422.594px]">
                <div
                  className="flex flex-col items-start relative shrink-0 w-full"
                  data-part="Heading 3"
                  role="heading"
                  aria-level={3}
                >
                  <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                    Hand auditors a professional pack
                  </p>
                </div>
                <div className="flex flex-col h-[22px] items-start pt-[7px] relative shrink-0 w-[422.594px]">
                  <p className=" leading-[14.85px] relative shrink-0 text-[9px] landing-muted whitespace-nowrap">
                    Export to Confluence, CSV, JSON, or a print-ready report
                    with every claim linked back to its source.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
