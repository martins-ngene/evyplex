import { Image, Link } from "../../../site/app/ui";
import Packs from "./Packs";
export default function Export() {
  return (
    <div className="relative">
      <div inert>
        <Packs />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] h-[928px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Export snapshot"
        data-part="ExportDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[535.5px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[680px]">
          <div className="border-[#e5eae7] border-b-[1px] border-solid h-[81px] min-h-[73px] relative shrink-0 w-full">
            <div className="absolute flex flex-col h-[48px] items-start left-[21px] top-[16px] w-[384.547px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Evidence pack
                </p>
              </div>
              <div
                className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[384.547px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[30px] relative shrink-0 text-[#101214] text-[20px] whitespace-nowrap">
                  Export snapshot v3
                </p>
              </div>
            </div>
            <div className="absolute flex gap-[19px] h-[18px] items-start left-[430.55px] top-[31px]">
              <div className="flex gap-[5px] h-full items-center relative shrink-0">
                <div className="bg-[#1868db] border-[#1868db] border-[1px] border-solid grid grid-cols-[_16px] grid-rows-[_16px] relative rounded-[9px] shrink-0 size-[18px]">
                  <p className="col-1 font-bold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[white] whitespace-nowrap">
                    1
                  </p>
                </div>
                <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                  Format
                </p>
                <div className="absolute border-[#d5ded9] border-solid border-t-[1px] h-px left-[46.67px] top-[8.5px] w-[13px]" />
              </div>
              <div className="flex gap-[5px] h-full items-center relative shrink-0">
                <div className="border-[#cbd5d0] border-[1px] border-solid grid grid-cols-[_16px] grid-rows-[_16px] relative rounded-[9px] shrink-0 size-[18px]">
                  <p className="col-1  justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[#89958f] whitespace-nowrap">
                    2
                  </p>
                </div>
                <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#89958f] whitespace-nowrap">
                  Options
                </p>
                <div className="absolute border-[#d5ded9] border-solid border-t-[1px] h-px left-[48px] top-[8.5px] w-[13px]" />
              </div>
              <div className="flex gap-[5px] h-full items-center relative shrink-0">
                <div className="border-[#cbd5d0] border-[1px] border-solid grid grid-cols-[_16px] grid-rows-[_16px] relative rounded-[9px] shrink-0 size-[18px]">
                  <p className="col-1  justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[#89958f] whitespace-nowrap">
                    3
                  </p>
                </div>
                <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#89958f] whitespace-nowrap">
                  Ready
                </p>
              </div>
            </div>
            <Link
              className="absolute bg-[white] grid grid-cols-[_36px] grid-rows-[_36px] left-[623px] rounded-[7px] size-[36px] top-[22px]"
              href="/packs"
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
          <div className="flex flex-col items-start min-h-[390px] px-[29px] py-[25px] relative shrink-0 w-full">
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Heading 3"
              role="heading"
              aria-level={3}
            >
              <p className="font-serif leading-[27px] relative shrink-0 text-[#101214] text-[18px] whitespace-nowrap">
                Choose an export format
              </p>
            </div>
            <div className="flex flex-col h-[17px] items-start pt-[5px] relative shrink-0 w-[622px]">
              <p className=" leading-[12px] relative shrink-0 text-[#77857f] text-[8px] whitespace-nowrap">
                Select how you want to share this frozen evidence record.
              </p>
            </div>
            <div className="flex flex-col items-start pt-[19px] relative shrink-0 w-full">
              <div className="gap-x-[9px] gap-y-[9px] grid grid-cols-[__306.50px_306.50px] grid-rows-[__91px_91px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#1868db] border-[1px] border-solid col-1 flex gap-[10px] items-center justify-self-stretch min-h-[91px] overflow-clip p-[12px] relative rounded-[7px] row-1 self-stretch shadow-[0px_0px_0px_3px_#eaf3ef] shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Export"
                  aria-pressed={true}
                >
                  <div className="bg-[#e9f2ff] grid grid-cols-[_35px] grid-rows-[_35px] relative rounded-[6px] shrink-0 size-[35px]">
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
                  <div className="flex flex-[208.5_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                        Print-ready report
                      </p>
                    </div>
                    <div className="flex flex-col h-[12.688px] items-start pt-[4px] relative shrink-0 w-[208.5px]">
                      <p className=" leading-[8.7px] relative shrink-0 text-[#788680] text-[6px] whitespace-nowrap">
                        Professional cover, summary, chain tables, gaps, and
                        sign-off.
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#1868db] border-[#1868db] border-[1px] border-solid grid grid-cols-[_15px] grid-rows-[_15px] relative rounded-[8.5px] shrink-0 size-[17px]">
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[11px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/1a009dba5fbf0882.svg"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-2 flex gap-[10px] items-center justify-self-stretch min-h-[91px] p-[12px] relative rounded-[7px] row-1 self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Export"
                  aria-pressed={false}
                >
                  <div className="bg-[#e9f2ff] grid grid-cols-[_35px] grid-rows-[_35px] relative rounded-[6px] shrink-0 size-[35px]">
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
                  <div className="flex flex-[208.5_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                        Confluence evidence page
                      </p>
                    </div>
                    <div className="flex flex-col h-[12.688px] items-start pt-[4px] relative shrink-0 w-[208.5px]">
                      <p className=" leading-[8.7px] relative shrink-0 text-[#788680] text-[6px] whitespace-nowrap">
                        Publish a linked evidence summary to PAY Requirements.
                      </p>
                    </div>
                  </div>
                  <div className="bg-[white] border-[#b8c5bf] border-[1px] border-solid relative rounded-[8.5px] shrink-0 size-[17px]" />
                </div>
                <div
                  className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-1 flex gap-[10px] items-center justify-self-stretch min-h-[91px] p-[12px] relative rounded-[7px] row-2 self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Export"
                  aria-pressed={false}
                >
                  <div className="bg-[#e9f2ff] grid grid-cols-[_35px] grid-rows-[_35px] relative rounded-[6px] shrink-0 size-[35px]">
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
                  <div className="flex flex-[208.5_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                        CSV evidence register
                      </p>
                    </div>
                    <div className="flex flex-col h-[12.688px] items-start pt-[4px] relative shrink-0 w-[208.5px]">
                      <p className=" leading-[8.7px] relative shrink-0 text-[#788680] text-[6px] whitespace-nowrap">
                        Flat register of all chains, links, statuses, and source
                        URLs.
                      </p>
                    </div>
                  </div>
                  <div className="bg-[white] border-[#b8c5bf] border-[1px] border-solid relative rounded-[8.5px] shrink-0 size-[17px]" />
                </div>
                <div
                  className="bg-[white] border-[1px] border-[#dce4e0] border-solid col-2 flex gap-[10px] items-center justify-self-stretch min-h-[91px] p-[12px] relative rounded-[7px] row-2 self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Export"
                  aria-pressed={false}
                >
                  <div className="bg-[#e9f2ff] grid grid-cols-[_35px] grid-rows-[_35px] relative rounded-[6px] shrink-0 size-[35px]">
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
                  <div className="flex flex-[208.5_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                        Canonical JSON
                      </p>
                    </div>
                    <div className="flex flex-col h-[12.688px] items-start pt-[4px] relative shrink-0 w-[208.5px]">
                      <p className=" leading-[8.7px] relative shrink-0 text-[#788680] text-[6px] whitespace-nowrap">
                        Complete machine-readable snapshot used for hash
                        verification.
                      </p>
                    </div>
                  </div>
                  <div className="bg-[white] border-[#b8c5bf] border-[1px] border-solid relative rounded-[8.5px] shrink-0 size-[17px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfa] border-[#e5eae7] border-solid border-t-[1px] flex items-center justify-between min-h-[64px] px-[21px] py-[11px] relative shrink-0 w-full">
            <div className="flex gap-[5px] items-center relative shrink-0">
              <div className="relative shrink-0 size-[12px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/0d79b9282217ab55.svg"
                />
              </div>
              <p className=" leading-[9px] relative shrink-0 text-[#7f8c87] text-[6px] whitespace-nowrap">
                Based on frozen snapshot v3
              </p>
            </div>
            <div className="flex gap-[7px] items-start relative shrink-0">
              <Link
                className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                href="/packs"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                  Cancel
                </p>
              </Link>
              <div
                className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                role="button"
                tabIndex={0}
                data-action="export"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                  Continue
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
