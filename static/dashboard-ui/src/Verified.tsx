import { Image, Link } from "../../../site/app/ui";
import Packs from "./Packs";
export default function Verified() {
  return (
    <div className="relative">
      <div inert>
        <Packs />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] h-[1000px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Verification result"
        data-part="VerificationDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[464px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[520px]">
          <div className="border-[#e5eae7] border-b-[1px] border-solid flex items-center justify-between min-h-[73px] px-[21px] py-[16px] relative shrink-0 w-full">
            <div className="flex flex-col items-start relative shrink-0 w-[163.953px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Snapshot integrity
                </p>
              </div>
              <div
                className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[163.953px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[30px] relative shrink-0 text-[#101214] text-[20px] whitespace-nowrap">
                  Verify snapshot v3
                </p>
              </div>
            </div>
            <Link
              className="bg-[white] grid grid-cols-[_36px] grid-rows-[_36px] relative rounded-[7px] shrink-0 size-[36px]"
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
          <div className="flex flex-col items-start min-h-[310px] px-[35px] py-[28px] relative shrink-0 w-[520px]">
            <div className="flex flex-col items-center relative shrink-0 w-full">
              <div className="bg-[#e9f2ff] grid grid-cols-[_64px] grid-rows-[_64px] overflow-clip relative rounded-[32px] shadow-[0px_0px_0px_8px_#f2f7f4] shrink-0 size-[64px]">
                <div
                  className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[30px]"
                  data-part="Icon"
                >
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/5e286aa560323ba4.svg"
                  />
                </div>
              </div>
            </div>
            <div
              className="flex flex-col h-[45px] items-center pt-[18px] relative shrink-0 w-[450px]"
              data-part="Heading 3"
              role="heading"
              aria-level={3}
            >
              <p className="font-serif leading-[27px] relative shrink-0 text-[#101214] text-[18px] text-center whitespace-nowrap">
                Snapshot integrity verified
              </p>
            </div>
            <div className="flex flex-col items-center relative shrink-0 w-full">
              <p className=" leading-[24px] relative shrink-0 text-[#101214] text-[16px] text-center w-[450px]">
                The recomputed hash exactly matches the value recorded on Dec
                12, 2026.
              </p>
            </div>
            <div className="flex flex-col items-center pt-[21px] relative shrink-0 w-full">
              <div className="flex flex-col items-start max-w-[320px] relative shrink-0 w-[320px]">
                <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[27.5px] items-start justify-between py-[8px] relative shrink-0 w-full">
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                      Result
                    </p>
                  </div>
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2f473d] text-[7px] whitespace-nowrap">
                      Match
                    </p>
                  </div>
                </div>
                <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[27.5px] items-start justify-between py-[8px] relative shrink-0 w-full">
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                      Verified at
                    </p>
                  </div>
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2f473d] text-[7px] whitespace-nowrap">
                      Just now
                    </p>
                  </div>
                </div>
                <div className="border-[#e8ecea] border-b-[1px] border-solid flex h-[27.5px] items-start justify-between py-[8px] relative shrink-0 w-full">
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className=" leading-[10.5px] relative shrink-0 text-[#7c8984] text-[7px] whitespace-nowrap">
                      Verified by
                    </p>
                  </div>
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2f473d] text-[7px] whitespace-nowrap">
                      Grace Chen
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfa] border-[#e5eae7] border-solid border-t-[1px] flex gap-[7px] items-center justify-end min-h-[64px] px-[21px] py-[12px] relative shrink-0 w-full">
            <Link
              className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/packs"
            >
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                Close
              </p>
            </Link>
            <div
              className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              tabIndex={0}
              role="button"
              data-action="download"
            >
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/919fbada96b13ad4.svg"
                />
              </div>
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                Download verification
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
