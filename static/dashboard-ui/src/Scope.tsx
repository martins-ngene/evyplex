import { Image, Link } from "../../../site/app/ui";
import Answer from "./Answer";
export default function Scope() {
  return (
    <div className="relative">
      <div inert>
        <Answer />
      </div>
      <div
        className="absolute backdrop-blur-[2px] bg-[#08171294] grid-cols-[_1208px] grid-rows-[_863px] h-[1119px] inline-grid left-0 p-[20px] top-0"
        role="dialog"
        aria-modal="true"
        aria-label="Change scope"
        data-part="AssistantScopeDialog"
      >
        <div className="bg-[white] col-1 flex flex-col h-[641px] items-start justify-self-center overflow-clip relative rounded-[8px] row-1 self-center shadow-[0px_24px_70px_0px_#06120d54] shrink-0 w-[620px]">
          <div className="border-[#e3e8e5] border-b-[1px] border-solid flex items-start justify-between min-h-[91px] px-[22px] py-[17px] relative shrink-0 w-full">
            <div className="flex flex-col items-start relative shrink-0 w-[229.234px]">
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                  Audit Assistant
                </p>
              </div>
              <div
                className="flex flex-col h-[35px] items-start pt-[3px] relative shrink-0 w-[229.234px]"
                data-part="Heading 2"
                role="heading"
                aria-level={2}
              >
                <p className="font-serif leading-[31.5px] relative shrink-0 text-[#101214] text-[21px] whitespace-nowrap">
                  Change evidence scope
                </p>
              </div>
              <div className="flex flex-col h-[16px] items-start pt-[5px] relative shrink-0 w-[229.234px]">
                <p className=" leading-[10.5px] relative shrink-0 text-[#74827c] text-[7px] whitespace-nowrap">
                  Choose the evidence the assistant can use to answer your
                  questions.
                </p>
              </div>
            </div>
            <Link
              className="bg-[white] grid grid-cols-[_36px] grid-rows-[_36px] relative rounded-[7px] shrink-0 size-[36px]"
              href="/assistant"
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
          <div className="flex flex-col items-start px-[24px] py-[21px] relative shrink-0 w-full">
            <div className="flex flex-col gap-[7px] items-start relative shrink-0 w-full">
              <div
                className="flex flex-col items-start relative shrink-0 w-full"
                data-part="Label"
              >
                <p className="font-bold leading-[12px] relative shrink-0 text-[#3c5148] text-[8px] whitespace-nowrap">
                  Jira project
                </p>
              </div>
              <div
                className="bg-[white] border-[#cdd7d2] border-[1px] border-solid flex gap-[9px] items-center min-h-[46px] px-[10px] py-[7px] relative rounded-[6px] shrink-0 w-[572px]"
                data-part="Button"
              >
                <div className="bg-[#deebff] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[5px] shrink-0 size-[30px]">
                  <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#0747a6] text-[8px] whitespace-nowrap">
                    L
                  </p>
                </div>
                <div className="flex flex-[488_0_0] flex-col gap-[2px] items-start min-w-px relative">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[12px] relative shrink-0 text-[#2e443b] text-[8px] whitespace-nowrap">
                      Lumen Pay
                    </p>
                  </div>
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7e8b86] text-[6px] whitespace-nowrap">
                      PAY · 428 work items
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start relative shrink-0 size-[14px]">
                  <div className="absolute flex items-center justify-center left-0 size-[14px] top-0">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[14px]" data-part="Icon">
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/869a4ad8a9ac7af2.svg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-[5px] items-start relative shrink-0 w-full">
                <div
                  className="bg-[#e9f2ff] border-[#1868db] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Scope"
                  aria-pressed={true}
                >
                  <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                    PAY
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d9e1dd] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Scope"
                  aria-pressed={false}
                >
                  <p className=" leading-[9px] relative shrink-0 text-[#718079] text-[6px] text-center whitespace-nowrap">
                    ID
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d9e1dd] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="Scope"
                  aria-pressed={false}
                >
                  <p className=" leading-[9px] relative shrink-0 text-[#718079] text-[6px] text-center whitespace-nowrap">
                    PLAT
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[7px] h-[95px] items-start pt-[17px] relative shrink-0 w-[572px]">
              <div
                className="flex flex-col items-start relative shrink-0 w-full"
                data-part="Label"
              >
                <p className="font-bold leading-[12px] relative shrink-0 text-[#3c5148] text-[8px] whitespace-nowrap">
                  Evidence scope
                </p>
              </div>
              <div className="gap-x-[8px] gap-y-[8px] grid grid-cols-[__282px_282px] grid-rows-[_59px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#1868db] border-[1px] border-solid col-1 flex gap-[9px] items-center justify-self-stretch min-h-[59px] overflow-clip p-[10px] relative rounded-[7px] row-1 self-stretch shadow-[0px_0px_0px_3px_#eaf3ef] shrink-0"
                  data-part="Button"
                >
                  <div
                    className="relative shrink-0 size-[14px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/1c0ef24b07ff57e0.svg"
                    />
                  </div>
                  <div className="flex flex-col gap-[3px] items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#2d433a] text-[8px] whitespace-nowrap">
                        Release
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[9px] relative shrink-0 text-[#7e8b86] text-[6px] whitespace-nowrap">
                        Evidence for one fix version
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#d7e0dc] border-[1px] border-solid col-2 flex gap-[9px] items-center justify-self-stretch min-h-[59px] p-[10px] relative rounded-[7px] row-1 self-stretch shrink-0"
                  data-part="Button"
                >
                  <div
                    className="relative shrink-0 size-[14px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/cdc084b9362d55b3.svg"
                    />
                  </div>
                  <div className="flex flex-col gap-[3px] items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#2d433a] text-[8px] whitespace-nowrap">
                        Audit period
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[9px] relative shrink-0 text-[#7e8b86] text-[6px] whitespace-nowrap">
                        Evidence across a date range
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[7px] h-[110px] items-start pt-[17px] relative shrink-0 w-[572px]">
              <div
                className="flex flex-col items-start relative shrink-0 w-full"
                data-part="Label"
              >
                <p className="font-bold leading-[12px] relative shrink-0 text-[#3c5148] text-[8px] whitespace-nowrap">
                  Fix version
                </p>
              </div>
              <div
                className="bg-[white] border-[#cdd7d2] border-[1px] border-solid flex gap-[9px] items-center min-h-[46px] px-[10px] py-[7px] relative rounded-[6px] shrink-0 w-[572px]"
                data-part="Button"
              >
                <div className="flex flex-[527_0_0] flex-col gap-[2px] items-start min-w-px relative">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[12px] relative shrink-0 text-[#2e443b] text-[8px] whitespace-nowrap">
                      Release 2.4
                    </p>
                  </div>
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[9px] relative shrink-0 text-[#7e8b86] text-[6px] whitespace-nowrap">
                      38 work items · frozen snapshot available
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start relative shrink-0 size-[14px]">
                  <div className="absolute flex items-center justify-center left-0 size-[14px] top-0">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[14px]" data-part="Icon">
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/869a4ad8a9ac7af2.svg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-[5px] items-start relative shrink-0 w-full">
                <div
                  className="bg-[#e9f2ff] border-[#1868db] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="release"
                  aria-pressed={true}
                >
                  <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                    Release 2.4
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d9e1dd] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="release"
                  aria-pressed={false}
                >
                  <p className=" leading-[9px] relative shrink-0 text-[#718079] text-[6px] text-center whitespace-nowrap">
                    Release 2.3
                  </p>
                </div>
                <div
                  className="bg-[white] border-[#d9e1dd] border-[1px] border-solid flex flex-col items-center justify-center min-w-[44px] px-[7px] py-[5px] relative rounded-[4px] self-stretch shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="choose"
                  data-choice="release"
                  aria-pressed={false}
                >
                  <p className=" leading-[9px] relative shrink-0 text-[#718079] text-[6px] text-center whitespace-nowrap">
                    Release 2.2
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start pt-[17px] relative shrink-0 w-full">
              <div className="gap-x-[10px] gap-y-[10px] grid grid-cols-[__281px_281px] grid-rows-[_73px] relative shrink-0 w-full">
                <div className="col-1 flex flex-col items-start justify-self-stretch pb-[17px] relative row-1 self-stretch shrink-0">
                  <div className="flex flex-col gap-[7px] items-start relative shrink-0 w-[281px]">
                    <div
                      className="flex flex-col items-start relative shrink-0 w-full"
                      data-part="Label"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#3c5148] text-[8px] whitespace-nowrap">
                        Framework
                      </p>
                    </div>
                    <div className="bg-[white] border-[#cad5d0] border-[1px] border-solid h-[37px] overflow-clip relative rounded-[6px] shrink-0 w-full">
                      <div className="absolute flex h-[35px] items-center left-[13px] overflow-clip top-0 w-[241px]">
                        <p className=" leading-[normal] relative shrink-0 text-[#354b42] text-[8px] whitespace-nowrap">
                          SOC 2
                        </p>
                      </div>
                      <div className="absolute flex h-[35px] items-center justify-center left-[260px] top-0 w-[20px]">
                        <div
                          className="h-[6px] relative shrink-0 w-[10px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/d4e20c912c8bda1e.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-2 flex flex-col items-start justify-self-stretch pb-[17px] relative row-1 self-stretch shrink-0">
                  <div className="flex flex-col gap-[7px] items-start relative shrink-0 w-[281px]">
                    <div
                      className="flex flex-col items-start relative shrink-0 w-full"
                      data-part="Label"
                    >
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#3c5148] text-[8px] whitespace-nowrap">
                        Control reference
                      </p>
                    </div>
                    <div className="bg-[white] border-[#cad5d0] border-[1px] border-solid h-[37px] overflow-clip relative rounded-[6px] shrink-0 w-full">
                      <div className="absolute flex h-[35px] items-center left-[13px] overflow-clip top-0 w-[241px]">
                        <p className=" leading-[normal] relative shrink-0 text-[#354b42] text-[8px] whitespace-nowrap">
                          CC8.1
                        </p>
                      </div>
                      <div className="absolute flex h-[35px] items-center justify-center left-[260px] top-0 w-[20px]">
                        <div
                          className="h-[6px] relative shrink-0 w-[10px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/d4e20c912c8bda1e.svg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#e9f2ff] border-[#b3d4ff] border-[1px] border-solid flex gap-[9px] items-start p-[11px] relative rounded-[6px] shrink-0 w-full">
              <div className="relative shrink-0 size-[15px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/93f1c9f7a08d507a.svg"
                />
              </div>
              <div className="flex flex-col items-start relative shrink-0">
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2d493e] text-[7px] whitespace-nowrap">
                    Your access is respected
                  </p>
                </div>
                <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                  <p className=" leading-[9px] relative shrink-0 text-[#687b72] text-[6px] whitespace-nowrap">
                    The assistant only searches records you are permitted to
                    view in Jira, Confluence, and connected development tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#fafbfa] border-[#e3e8e5] border-solid border-t-[1px] flex items-center justify-between min-h-[64px] px-[22px] py-[11px] relative shrink-0 w-full">
            <div className="flex flex-col items-start relative shrink-0">
              <p className=" leading-[9px] relative shrink-0 text-[#7d8a85] text-[6px] whitespace-nowrap">
                38 chains will be included
              </p>
            </div>
            <div className="flex gap-[7px] items-start relative shrink-0">
              <Link
                className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                href="/assistant"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                  Cancel
                </p>
              </Link>
              <Link
                className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                href="/assistant"
              >
                <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                  Apply scope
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
