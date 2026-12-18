import { Image, Link } from "../../../site/app/ui";
import Dashboard from "./Dashboard";
export default function Freeze() {
  return (
    <div className="relative">
      <div inert>
        <Dashboard />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Freeze snapshot"
        data-part="FreezeSnapshotDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[509.297px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[560px]">
          <div className="border-[#e4e9e6] border-b-[1px] border-solid flex items-center justify-between min-h-[74px] px-[21px] py-[16px] relative shrink-0 w-full">
            <div className="flex flex-col items-start relative shrink-0 w-[224.828px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Release 2.4
                </p>
              </div>
              <div
                className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[224.828px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[30px] relative shrink-0 text-[#101214] text-[20px] whitespace-nowrap">
                  Freeze evidence snapshot
                </p>
              </div>
            </div>
            <Link
              className="bg-[white] grid grid-cols-[_36px] grid-rows-[_36px] relative rounded-[7px] shrink-0 size-[36px]"
              href="/dashboard"
              aria-label="Close"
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
                  src="/design/1d82927d4e4cfff6.svg"
                />
              </div>
            </Link>
          </div>
          <div className="flex flex-col items-start min-h-[360px] px-[27px] py-[24px] relative shrink-0 w-full">
            <div className="flex gap-[13px] items-start relative shrink-0 w-full">
              <div className="bg-[#e9f2ff] grid grid-cols-[_43px] grid-rows-[_43px] relative rounded-[8px] shrink-0 size-[43px]">
                <div
                  className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[24px]"
                  data-part="Icon"
                >
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/19ea3564adc59ab2.svg"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start relative shrink-0 w-[423.797px]">
                <div
                  className="flex flex-col items-start relative shrink-0 w-full"
                  data-part="Heading 3"
                  role="heading"
                  aria-level={3}
                >
                  <p className="font-serif leading-[27px] relative shrink-0 text-[#101214] text-[18px] whitespace-nowrap">
                    Create an immutable evidence record
                  </p>
                </div>
                <div className="flex flex-col h-[18px] items-start pt-[5px] relative shrink-0 w-[423.797px]">
                  <p className=" leading-[12.8px] relative shrink-0 text-[#6f7e78] text-[8px] whitespace-nowrap">
                    Evyplex will capture the current chains, links, gaps, and
                    accepted risks, then generate a SHA-256 integrity hash.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start pt-[21px] relative shrink-0 w-full">
              <div className="border-[1px] border-[#dde5e1] border-solid grid grid-cols-[__252px_252px] grid-rows-[__61.50px_61px] h-[124.5px] overflow-clip relative rounded-[7px] shrink-0 w-full">
                <div className="border-[#e2e7e4] border-b-[1px] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch min-h-[61px] p-[11px] relative row-1 self-stretch shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                      Release coverage
                    </p>
                  </div>
                  <div className="flex flex-col h-[29.5px] items-start pt-[4px] relative shrink-0 w-[229px]">
                    <p className="font-serif leading-[25.5px] relative shrink-0 text-[#101214] text-[17px] whitespace-nowrap">
                      100%
                    </p>
                  </div>
                </div>
                <div className="border-[#e2e7e4] border-b-[1px] border-solid col-2 flex flex-col items-start justify-self-stretch min-h-[61px] p-[11px] relative row-1 self-stretch shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                      Trace chains
                    </p>
                  </div>
                  <div className="flex flex-col h-[29.5px] items-start pt-[4px] relative shrink-0 w-[230px]">
                    <p className="font-serif leading-[25.5px] relative shrink-0 text-[#101214] text-[17px] whitespace-nowrap">
                      38
                    </p>
                  </div>
                </div>
                <div className="border-[#e2e7e4] border-r-[1px] border-solid col-1 flex flex-col items-start justify-self-stretch min-h-[61px] p-[11px] relative row-2 self-stretch shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                      Open high-priority gaps
                    </p>
                  </div>
                  <div className="flex flex-col h-[29.5px] items-start pt-[4px] relative shrink-0 w-[229px]">
                    <p className="font-serif leading-[25.5px] relative shrink-0 text-[#101214] text-[17px] whitespace-nowrap">
                      0
                    </p>
                  </div>
                </div>
                <div className="col-2 flex flex-col items-start justify-self-stretch min-h-[61px] p-[11px] relative row-2 self-stretch shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                      Accepted risks
                    </p>
                  </div>
                  <div className="flex flex-col h-[29.5px] items-start pt-[4px] relative shrink-0 w-[230px]">
                    <p className="font-serif leading-[25.5px] relative shrink-0 text-[#101214] text-[17px] whitespace-nowrap">
                      1
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[7px] items-start pt-[11px] relative shrink-0 w-[506px]">
              <div
                className="h-[16.5px] relative shrink-0 w-full whitespace-nowrap"
                data-part="Label"
              >
                <p className="absolute font-bold leading-[16.5px] left-0 text-[#344a42] text-[11px] top-[-1px]">{`Snapshot note `}</p>
                <p className="absolute  leading-[9px] left-[84.44px] text-[6px] text-[#8b9792] top-[5px]">
                  Optional
                </p>
              </div>
              <div
                className="border-[#cad5d0] border-[1px] border-solid flex flex-col h-[38px] items-start justify-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
                data-part="Text Input"
              >
                <input
                  aria-label="Example: Final evidence pack for Q4 audit"
                  className=" leading-[normal] relative shrink-0 text-[#10121480] text-[8px] w-full"
                  placeholder="Example: Final evidence pack for Q4 audit"
                />
              </div>
            </div>
            <div className="flex flex-col items-start pt-[16px] relative shrink-0 w-full">
              <div className="bg-[#faf6eb] border-[#e8ddc5] border-[1px] border-solid flex gap-[8px] items-start p-[10px] relative rounded-[6px] shrink-0 w-full">
                <div className="relative shrink-0 size-[15px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/8fc57cff3cd4e5cb.svg"
                  />
                </div>
                <div className="flex flex-col items-start relative shrink-0">
                  <p className=" leading-[9.3px] relative shrink-0 text-[#795f2d] text-[6px] whitespace-nowrap">
                    Snapshots cannot be edited or deleted. Later evidence
                    changes will require a new snapshot version.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfa] border-[#e4e9e6] border-solid border-t-[1px] flex gap-[7px] items-center justify-end min-h-[64px] px-[21px] py-[11px] relative shrink-0 w-full">
            <Link
              className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/dashboard"
            >
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                Cancel
              </p>
            </Link>
            <Link
              className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/frozen"
            >
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/33a2678c768bcdf2.svg"
                />
              </div>
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                Freeze snapshot
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
