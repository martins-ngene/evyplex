import { Image, Link } from "../../../site/app/ui";
import Packs from "./Packs";
export default function Options() {
  return (
    <div className="relative">
      <div inert>
        <Packs />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] h-[927px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Configure export"
        data-part="ExportDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[535.5px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[680px]">
          <div className="border-[#e5eae7] border-b-[1px] border-solid h-[81px] min-h-[73px] relative shrink-0 w-full">
            <div className="absolute flex flex-col h-[48px] items-start left-[21px] top-[16px] w-[383.531px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Evidence pack
                </p>
              </div>
              <div
                className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[383.531px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[30px] relative shrink-0 text-[#101214] text-[20px] whitespace-nowrap">
                  Export snapshot v3
                </p>
              </div>
            </div>
            <div className="absolute flex gap-[19px] h-[18px] items-start left-[429.53px] top-[31px]">
              <div className="flex gap-[5px] h-full items-center relative shrink-0">
                <div className="bg-[#1868db] border-[#1868db] border-[1px] border-solid grid grid-cols-[_16px] grid-rows-[_16px] relative rounded-[9px] shrink-0 size-[18px]">
                  <div
                    className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[10px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/c5a5e98793042dc4.svg"
                    />
                  </div>
                </div>
                <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                  Format
                </p>
                <div className="absolute border-[#d5ded9] border-solid border-t-[1px] h-px left-[46.67px] top-[8.5px] w-[13px]" />
              </div>
              <div className="flex gap-[5px] h-full items-center relative shrink-0">
                <div className="bg-[#1868db] border-[#1868db] border-[1px] border-solid grid grid-cols-[_16px] grid-rows-[_16px] relative rounded-[9px] shrink-0 size-[18px]">
                  <p className="col-1 font-bold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[white] whitespace-nowrap">
                    2
                  </p>
                </div>
                <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                  Options
                </p>
                <div className="absolute border-[#d5ded9] border-solid border-t-[1px] h-px left-[49px] top-[8.5px] w-[13px]" />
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
                Configure your export
              </p>
            </div>
            <div className="flex flex-col h-[17px] items-start pt-[5px] relative shrink-0 w-[622px]">
              <p className=" leading-[12px] relative shrink-0 text-[#77857f] text-[8px] whitespace-nowrap">
                Choose what to include in the auditor-facing record.
              </p>
            </div>
            <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-[622px]">
              <div className="flex flex-col gap-[7px] items-start relative shrink-0 w-full">
                <div
                  className="flex flex-col items-start relative shrink-0 w-full"
                  data-part="Label"
                >
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[#344a42] text-[11px] whitespace-nowrap">
                    Report title
                  </p>
                </div>
                <div
                  className="border-[#ccd6d1] border-[1px] border-solid flex flex-col h-[36px] items-start justify-center overflow-clip px-[9px] relative rounded-[6px] shrink-0 w-full"
                  data-part="Text Input"
                >
                  <input
                    aria-label="Lumen Pay — Release 2.4 Evidence Report"
                    className=" leading-[12px] relative shrink-0 text-[#101214] text-[8px] w-full"
                    defaultValue="Lumen Pay — Release 2.4 Evidence Report"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                <div className="border-[1px] border-[#e0e6e3] border-solid gap-x-[8px] gap-y-[8px] grid grid-cols-[__292px_292px] grid-rows-[___13px_13px_13px] p-[14px] relative rounded-[7px] shrink-0 w-full">
                  <div
                    className="col-1 flex gap-[7px] items-center justify-self-stretch relative row-1 self-stretch shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="toggle"
                    data-toggle=""
                    aria-pressed="true"
                  >
                    <div className="bg-[white] border-[#767676] border-[1px] border-solid relative rounded-[2px] shrink-0 size-[13px]">
                      <div className="absolute bg-[#1868db] border-[#1868db] border-[1px] border-solid flex items-center justify-center left-[-1px] rounded-[2px] size-[13px] top-[-1px]">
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
                            src="/design/b7d7e4df80772cfb.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                        Executive summary and coverage
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-2 flex gap-[7px] items-center justify-self-stretch relative row-1 self-stretch shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="toggle"
                    data-toggle=""
                    aria-pressed="true"
                  >
                    <div className="bg-[white] border-[#767676] border-[1px] border-solid relative rounded-[2px] shrink-0 size-[13px]">
                      <div className="absolute bg-[#1868db] border-[#1868db] border-[1px] border-solid flex items-center justify-center left-[-1px] rounded-[2px] size-[13px] top-[-1px]">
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
                            src="/design/b7d7e4df80772cfb.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                        Detailed trace-chain register
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-1 flex gap-[7px] items-center justify-self-stretch relative row-2 self-stretch shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="toggle"
                    data-toggle=""
                    aria-pressed="true"
                  >
                    <div className="bg-[white] border-[#767676] border-[1px] border-solid relative rounded-[2px] shrink-0 size-[13px]">
                      <div className="absolute bg-[#1868db] border-[#1868db] border-[1px] border-solid flex items-center justify-center left-[-1px] rounded-[2px] size-[13px] top-[-1px]">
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
                            src="/design/b7d7e4df80772cfb.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                        Gap and accepted-risk records
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-2 flex gap-[7px] items-center justify-self-stretch relative row-2 self-stretch shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="toggle"
                    data-toggle=""
                    aria-pressed="true"
                  >
                    <div className="bg-[white] border-[#767676] border-[1px] border-solid relative rounded-[2px] shrink-0 size-[13px]">
                      <div className="absolute bg-[#1868db] border-[#1868db] border-[1px] border-solid flex items-center justify-center left-[-1px] rounded-[2px] size-[13px] top-[-1px]">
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
                            src="/design/b7d7e4df80772cfb.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                        Snapshot hash and verification
                      </p>
                    </div>
                  </div>
                  <div
                    className="col-1 flex gap-[7px] items-center justify-self-stretch relative row-3 self-stretch shrink-0"
                    tabIndex={0}
                    role="button"
                    data-action="toggle"
                    data-toggle=""
                    aria-pressed="true"
                  >
                    <div className="bg-[white] border-[#767676] border-[1px] border-solid relative rounded-[2px] shrink-0 size-[13px]">
                      <div className="absolute bg-[#1868db] border-[#1868db] border-[1px] border-solid flex items-center justify-center left-[-1px] rounded-[2px] size-[13px] top-[-1px]">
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
                            src="/design/b7d7e4df80772cfb.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                        Auditor sign-off section
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="flex flex-col gap-[6px] items-start pt-[17px] relative shrink-0 w-[622px]"
                data-part="Label"
              >
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                    Prepared for
                  </p>
                </div>
                <div
                  className="border-[#ccd6d1] border-[1px] border-solid flex flex-col h-[36px] items-start justify-center overflow-clip px-[9px] relative rounded-[6px] shrink-0 w-full"
                  data-part="Text Input"
                >
                  <input
                    aria-label="Auditor or organization name (optional)"
                    className=" leading-[normal] relative shrink-0 text-[#10121480] text-[8px] w-full"
                    placeholder="Auditor or organization name (optional)"
                  />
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
                href="/export"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                  Back
                </p>
              </Link>
              <Link
                className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                href="/packs"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                  Cancel
                </p>
              </Link>
              <Link
                className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                href="/ready"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                  Generate export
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
    </div>
  );
}
