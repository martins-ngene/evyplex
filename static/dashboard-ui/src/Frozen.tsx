import { Image, Link } from "../../../site/app/ui";
import Dashboard from "./Dashboard";
export default function Frozen() {
  return (
    <div className="relative">
      <div inert>
        <Dashboard />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Snapshot frozen"
        data-part="FreezeSnapshotDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[505.5px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[560px]">
          <div className="border-[#e4e9e6] border-b-[1px] border-solid flex items-center justify-between min-h-[74px] px-[21px] py-[16px] relative shrink-0 w-full">
            <div className="flex flex-col items-start relative shrink-0 w-[152.422px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Release 2.4
                </p>
              </div>
              <div
                className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[152.422px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[30px] relative shrink-0 text-[#101214] text-[20px] whitespace-nowrap">
                  Snapshot created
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
            <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
              <div className="flex flex-col items-center relative shrink-0 w-full">
                <div className="bg-[#e9f2ff] grid grid-cols-[_65px] grid-rows-[_65px] overflow-clip relative rounded-[32.5px] shadow-[0px_0px_0px_8px_#f1f7f4] shrink-0 size-[65px]">
                  <div
                    className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[31px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/6fb928c137a12a20.svg"
                    />
                  </div>
                </div>
              </div>
              <div
                className="flex flex-col h-[47px] items-center pt-[20px] relative shrink-0 w-[506px]"
                data-part="Heading 3"
                role="heading"
                aria-level={3}
              >
                <p className="font-serif leading-[27px] relative shrink-0 text-[#101214] text-[18px] text-center whitespace-nowrap">
                  Snapshot v4 is frozen
                </p>
              </div>
              <div className="flex flex-col h-[18px] items-center pt-[6px] relative shrink-0 w-[506px]">
                <p className=" leading-[12px] relative shrink-0 text-[#74827c] text-[8px] text-center whitespace-nowrap">
                  The release evidence is now immutable and ready to verify or
                  export.
                </p>
              </div>
              <div className="flex flex-col items-center pt-[21px] relative shrink-0 w-full">
                <div className="bg-[#f6faf8] border-[#cfddd7] border-[1px] border-solid gap-x-[5px] gap-y-[5px] grid-cols-[__357px_14px] grid-rows-[__7.50px_14px] inline-grid max-w-[400px] p-[11px] relative rounded-[6px] shrink-0">
                  <div className="col-[1/span_2] flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                    <p className=" leading-[7.5px] relative shrink-0 text-[#7c8c85] text-[5px] tracking-[0.4px] whitespace-nowrap">
                      SHA-256
                    </p>
                  </div>
                  <div className="col-1 flex flex-col items-start justify-self-stretch relative row-2 self-stretch shrink-0">
                    <p className="font-mono leading-[normal] relative shrink-0 text-[#2d4a3e] text-[7px] whitespace-nowrap">
                      f29c38a41d72e05b...8a7e1134c921d65f
                    </p>
                  </div>
                  <div
                    className="col-2 flex flex-col items-start justify-center justify-self-stretch relative row-2 self-stretch shrink-0"
                    data-part="Button"
                  >
                    <div
                      className="h-[14px] overflow-clip relative shrink-0 w-full"
                      data-part="Icon"
                    >
                      <div className="absolute inset-[33.33%_16.67%_16.67%_33.33%]">
                        <div className="absolute inset-[-7.5%]">
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="block max-w-none size-full"
                            src="/design/0c150c386c55fbc4.svg"
                          />
                        </div>
                      </div>
                      <div className="absolute inset-[16.67%_33.33%_33.33%_16.67%]">
                        <div className="absolute inset-[-7.5%]">
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="block max-w-none size-full"
                            src="/design/ba9cfaa7769fe655.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center pt-[13px] relative shrink-0 w-full">
                <div className="flex flex-col items-start max-w-[400px] relative shrink-0 w-[400px]">
                  <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[25.5px] items-start justify-between py-[7px] relative shrink-0 w-full">
                    <div className="flex flex-col h-full items-center relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] text-center whitespace-nowrap">
                        Frozen by
                      </p>
                    </div>
                    <div className="flex flex-col h-full items-center relative shrink-0">
                      <p className="font-bold leading-[10.5px] relative shrink-0 text-[#30473e] text-[7px] text-center whitespace-nowrap">
                        Grace Chen
                      </p>
                    </div>
                  </div>
                  <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[25.5px] items-start justify-between py-[7px] relative shrink-0 w-full">
                    <div className="flex flex-col h-full items-center relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] text-center whitespace-nowrap">
                        Frozen at
                      </p>
                    </div>
                    <div className="flex flex-col h-full items-center relative shrink-0">
                      <p className="font-bold leading-[10.5px] relative shrink-0 text-[#30473e] text-[7px] text-center whitespace-nowrap">
                        Just now
                      </p>
                    </div>
                  </div>
                  <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[26px] items-start justify-between py-[7px] relative shrink-0 w-full">
                    <div className="flex flex-col h-full items-center relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] text-center whitespace-nowrap">
                        Evidence page
                      </p>
                    </div>
                    <div className="h-full relative shrink-0 w-[82.594px]">
                      <div
                        className="absolute flex gap-[4px] items-center left-0 top-0"
                        data-part="Link"
                      >
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#1868db] text-[7px] text-center whitespace-nowrap">
                          Open in Confluence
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
                      </div>
                    </div>
                  </div>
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
                Close
              </p>
            </Link>
            <Link
              className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/packs"
            >
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                View evidence pack
              </p>
              <div className="relative shrink-0 size-[13px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/65892056d421d1d1.svg"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
