import Image from "next/image";
export default function Problems() {
  return (
    <div
      className="flex flex-col items-start px-[36px] py-[128px] relative size-full"
      data-part="Section"
    >
      <div className="flex gap-[9px] h-[12px] items-center relative shrink-0 w-full">
        <div className="border-[#1868db] border-solid border-t-[1px] h-px relative shrink-0 w-[23px]" />
        <p className="font-extrabold leading-[12px] relative shrink-0 landing-blue text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
          From fragmented to defensible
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
            <div className="font-bold font-[700] leading-[0] relative shrink-0 landing-ink text-[0px] tracking-[-1.96px] whitespace-nowrap">
              <p className="font-bold leading-[52.92px] mb-0 text-[49px]">
                Your audit trail already exists.
              </p>
              <p className="font-bold leading-[52.92px] landing-purple text-[49px]">
                It’s just scattered everywhere.
              </p>
            </div>
          </div>
          <div className="col-2 flex flex-col h-[68px] items-start justify-self-stretch pb-[5px] relative row-1 self-end shrink-0">
            <p className=" leading-[21px] relative shrink-0 text-[12px] landing-muted w-[411px]">
              Requirements live in Confluence. Work happens in Jira. Reviews,
              tests, and deployments live in your dev tools. Evyplex connects
              the evidence that is already there.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start pt-[68px] relative shrink-0 w-full">
        <div className="gap-x-[28px] gap-y-[28px] grid grid-cols-[___373.33px_373.33px_373.34px] grid-rows-[_280px] relative shrink-0 w-full">
          <div
            className="landing-card landing-border border-solid border-t-[1px] col-1 flex flex-col items-start justify-self-stretch min-h-[280px] px-[4px] py-[28px] relative row-1 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[4px] shrink-0 size-[48px]">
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
                  src="/design/a07ba236e88e3279.svg"
                />
              </div>
            </div>
            <div
              className="flex flex-col h-[71px] items-start pt-[44px] relative shrink-0 w-[365.328px]"
              data-part="Heading 3"
              role="heading"
              aria-level={3}
            >
              <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                Weeks of evidence gathering
              </p>
            </div>
            <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className=" leading-[16.5px] relative shrink-0 landing-muted text-[10px] w-[365.328px]">
                Stop chasing screenshots, pipeline logs, and spreadsheet rows
                before every audit.
              </p>
            </div>
            <p className="absolute font-mono leading-[12px] left-[344.72px] landing-muted text-[8px] top-[18px] whitespace-nowrap">
              01
            </p>
          </div>
          <div
            className="landing-card landing-border border-solid border-t-[1px] col-2 flex flex-col items-start justify-self-stretch min-h-[280px] px-[4px] py-[28px] relative row-1 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[4px] shrink-0 size-[48px]">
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
            <div
              className="flex flex-col h-[71px] items-start pt-[44px] relative shrink-0 w-[365.328px]"
              data-part="Heading 3"
              role="heading"
              aria-level={3}
            >
              <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                Gaps found too late
              </p>
            </div>
            <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-[365.328px]">
              <p className=" leading-[16.5px] relative shrink-0 landing-muted text-[10px] w-[366px]">
                See missing requirements, self-approved PRs, and unapproved
                deploys while they can still be fixed.
              </p>
            </div>
            <p className="absolute font-mono leading-[12px] left-[344.72px] landing-muted text-[8px] top-[18px] whitespace-nowrap">
              02
            </p>
          </div>
          <div
            className="landing-card landing-border border-solid border-t-[1px] col-3 flex flex-col items-start justify-self-stretch min-h-[280px] px-[4px] py-[28px] relative row-1 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_48px] grid-rows-[_48px] relative rounded-[4px] shrink-0 size-[48px]">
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
            <div
              className="flex flex-col h-[71px] items-start pt-[44px] relative shrink-0 w-[365.344px]"
              data-part="Heading 3"
              role="heading"
              aria-level={3}
            >
              <p className="font-bold leading-[27px] relative shrink-0 landing-ink text-[18px] whitespace-nowrap">
                Evidence no one can verify
              </p>
            </div>
            <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <p className=" leading-[16.5px] relative shrink-0 landing-muted text-[10px] w-[365.344px]">
                Replace disconnected screenshots with source-linked,
                timestamped, tamper-evident records.
              </p>
            </div>
            <p className="absolute font-mono leading-[12px] left-[344.73px] landing-muted text-[8px] top-[18px] whitespace-nowrap">
              03
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
