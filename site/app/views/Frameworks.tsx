import Image from "next/image";
export default function Frameworks() {
  return (
    <div
      className="flex flex-col items-start px-[36px] py-[128px] relative size-full"
      data-part="Section"
    >
      <div className="flex gap-[9px] h-[12px] items-center justify-center relative shrink-0 w-full">
        <div className="border-[#1868db] border-solid border-t-[1px] h-px relative shrink-0 w-[23px]" />
        <p className="font-extrabold leading-[12px] relative shrink-0 landing-blue text-[8px] text-center tracking-[0.8px] uppercase whitespace-nowrap">
          Start with the framework you know
        </p>
      </div>
      <div
        className="flex flex-col h-[74px] items-center pt-[21px] relative shrink-0 w-[1176px]"
        data-part="Heading 2"
        role="heading"
        aria-level={2}
      >
        <p className="font-bold leading-[52.92px] relative shrink-0 landing-ink text-[49px] text-center tracking-[-1.96px] whitespace-nowrap">
          Evidence rules, ready to configure.
        </p>
      </div>
      <div className="flex flex-col h-[29px] items-center pt-[12px] relative shrink-0 w-[1176px]">
        <p className=" leading-[16.5px] relative shrink-0 landing-muted text-[11px] text-center whitespace-nowrap">
          Templates give your team a practical starting point. You decide the
          final control mapping.
        </p>
      </div>
      <div className="flex flex-col items-center pt-[42px] relative shrink-0 w-full">
        <div className="gap-x-[16px] gap-y-[16px] grid-cols-[__432px_432px] grid-rows-[__74px_74px] inline-grid max-w-[880px] relative shrink-0">
          <div
            className="landing-card landing-border border-[1px] border-solid col-1 flex gap-[12px] items-center justify-self-stretch min-h-[74px] p-[15px] relative rounded-[4px] row-1 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[4px] shrink-0 size-[37px]">
              <p className="col-1 font-extrabold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 landing-blue text-[7px] whitespace-nowrap">
                SOC 2
              </p>
            </div>
            <div className="flex flex-[324_0_0] flex-col gap-[3px] items-start min-w-px relative">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[10px] whitespace-nowrap">
                  SOC 2
                </p>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted whitespace-nowrap">
                  Change management · CC8.1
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
                src="/design/9177d07a7454bcd2.svg"
              />
            </div>
          </div>
          <div
            className="landing-card landing-border border-[1px] border-solid col-2 flex gap-[12px] items-center justify-self-stretch min-h-[74px] p-[15px] relative rounded-[4px] row-1 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[4px] shrink-0 size-[37px]">
              <p className="col-1 font-extrabold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 landing-blue text-[7px] whitespace-nowrap">
                ISO
              </p>
            </div>
            <div className="flex flex-[324_0_0] flex-col gap-[3px] items-start min-w-px relative">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[10px] whitespace-nowrap">
                  ISO 27001
                </p>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted whitespace-nowrap">
                  Information security · A.8.32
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
                src="/design/9177d07a7454bcd2.svg"
              />
            </div>
          </div>
          <div
            className="landing-card landing-border border-[1px] border-solid col-1 flex gap-[12px] items-center justify-self-stretch min-h-[74px] p-[15px] relative rounded-[4px] row-2 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[4px] shrink-0 size-[37px]">
              <p className="col-1 font-extrabold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 landing-blue text-[7px] whitespace-nowrap">
                PCI
              </p>
            </div>
            <div className="flex flex-[324_0_0] flex-col gap-[3px] items-start min-w-px relative">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[10px] whitespace-nowrap">
                  PCI DSS
                </p>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted whitespace-nowrap">
                  Payment change control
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
                src="/design/9177d07a7454bcd2.svg"
              />
            </div>
          </div>
          <div
            className="landing-card landing-border border-[1px] border-solid col-2 flex gap-[12px] items-center justify-self-stretch min-h-[74px] p-[15px] relative rounded-[4px] row-2 self-stretch shrink-0"
            data-part="Article"
          >
            <div className="landing-tint grid grid-cols-[_37px] grid-rows-[_37px] relative rounded-[4px] shrink-0 size-[37px]">
              <p className="col-1 font-extrabold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 landing-blue text-[7px] whitespace-nowrap">
                IEC
              </p>
            </div>
            <div className="flex flex-[324_0_0] flex-col gap-[3px] items-start min-w-px relative">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[10px] whitespace-nowrap">
                  IEC 62304
                </p>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted whitespace-nowrap">
                  Medical software traceability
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
                src="/design/9177d07a7454bcd2.svg"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col h-[32px] items-center pt-[21px] relative shrink-0 w-[1176px]">
        <p className=" leading-[10.5px] relative shrink-0 text-[7px] landing-muted text-center whitespace-nowrap">
          Framework templates help teams gather evidence. They do not certify
          compliance or replace an auditor’s judgment.
        </p>
      </div>
    </div>
  );
}
