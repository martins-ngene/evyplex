import { Image, Link } from "../../../site/app/ui";
import Packs from "./Packs";
export default function Verify() {
  return (
    <div className="relative">
      <div inert>
        <Packs />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] h-[928px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Verify snapshot"
        data-part="VerificationDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[457.5px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[520px]">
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
          <div className="flex flex-col items-start min-h-[310px] px-[35px] py-[28px] relative shrink-0 w-full">
            <div className="flex items-center justify-center relative shrink-0 w-full">
              <div className="bg-[#e9f2ff] grid grid-cols-[_55px] grid-rows-[_55px] relative rounded-[10px] shrink-0 size-[55px]">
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
                    src="/design/ba2b1e51958a8439.svg"
                  />
                </div>
              </div>
              <div className="border-[#9db2aa] border-dashed border-t-[1px] h-px relative shrink-0 w-[55px]" />
              <div className="bg-[#e9f2ff] grid grid-cols-[_55px] grid-rows-[_55px] relative rounded-[10px] shrink-0 size-[55px]">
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
                    src="/design/6f1d07b679f576af.svg"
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
                Confirm this evidence has not changed
              </p>
            </div>
            <div className="flex flex-col items-center pt-[8px] relative shrink-0 w-full">
              <p className=" leading-[12.8px] relative shrink-0 text-[#6e7d77] text-[8px] text-center w-[390px]">
                Evyplex will recompute the SHA-256 hash from the stored
                canonical evidence and compare it with the hash captured when
                this snapshot was frozen.
              </p>
            </div>
            <div className="flex flex-col items-start pt-[22px] relative shrink-0 w-full">
              <div className="bg-[#f8faf9] border-[1px] border-[#dce4e0] border-solid gap-x-[5px] gap-y-[5px] grid grid-cols-[__407px_14px] grid-rows-[__7.50px_14px] p-[11px] relative rounded-[6px] shrink-0 w-full">
                <div className="col-[1/span_2] flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
                  <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] tracking-[0.4px] whitespace-nowrap">
                    RECORDED SHA-256
                  </p>
                </div>
                <div className="col-1 flex flex-col items-start justify-self-stretch overflow-clip relative row-2 self-stretch shrink-0">
                  <p className="font-mono leading-[normal] relative shrink-0 text-[#354c43] text-[7px] whitespace-nowrap">
                    a84f21c87e3b9d4f6a0c8ef21b56d13b7e921cc48a2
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
                          src="/design/e479038c84abed18.svg"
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
                          src="/design/f9794cb4fd4140d0.svg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfa] border-[#e5eae7] border-solid border-t-[1px] flex gap-[7px] items-center justify-end min-h-[64px] px-[21px] py-[12px] relative shrink-0 w-full">
            <div className="flex flex-[1_0_0] items-start min-w-px relative">
              <div
                className="flex flex-col items-center justify-center relative shrink-0"
                tabIndex={0}
                role="button"
                data-action="mismatch"
              >
                <p className="[text-underline-position:from-font] decoration-from-font decoration-solid  leading-[9px] relative shrink-0 text-[#8a9691] text-[6px] text-center underline whitespace-nowrap">
                  Preview mismatch state
                </p>
              </div>
            </div>
            <Link
              className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/packs"
            >
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                Cancel
              </p>
            </Link>
            <Link
              className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] shrink-0"
              href="/verified"
            >
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/c8062cd9db061a60.svg"
                />
              </div>
              <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                Verify now
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
