import { Image, Link } from "../../../site/app/ui";
export default function Production() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f6] flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-[#ffffffe6] border-[#e5e9e6] border-b-[1px] border-solid flex h-[68px] items-center justify-between px-[42px] relative shrink-0 w-full">
            <Link
              className="flex gap-[10px] items-center relative shrink-0"
              href="/"
            >
              <div className="flex flex-col items-start relative shrink-0 size-[28px]">
                <div className="absolute flex h-[28px] items-center justify-center left-[-1.22px] top-0 w-[30.45px]">
                  <div className="-skew-x-5 flex-none">
                    <div className="bg-[#1868db] h-[28.107px] overflow-clip relative rounded-[5.01px] w-[28px]">
                      <div className="absolute flex h-[8.263px] items-center justify-center left-[6.41px] top-[2.66px] w-[14.059px]">
                        <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                          <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[14.008px]" />
                        </div>
                      </div>
                      <div className="absolute flex h-[7.087px] items-center justify-center left-[6.41px] top-[8.85px] w-[11.298px]">
                        <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                          <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[11.006px]" />
                        </div>
                      </div>
                      <div className="absolute flex h-[5.91px] items-center justify-center left-[6.41px] top-[15.05px] w-[8.536px]">
                        <div className="flex-none rotate-[-23.08deg] skew-x-[-0.16deg]">
                          <div className="bg-[white] h-[3.01px] relative rounded-[4.008px] w-[8.005px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start relative shrink-0">
                <p className="font-bold leading-[28.5px] relative shrink-0 text-[#101214] text-[19px] tracking-[-0.57px] whitespace-nowrap">
                  Evyplex
                </p>
              </div>
            </Link>
            <Link
              className="flex gap-[7px] items-center relative shrink-0"
              href="/#chain"
            >
              <div className="relative shrink-0 size-[18px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/4b54844c28475dd4.svg"
                />
              </div>
              <p className=" leading-[18px] relative shrink-0 text-[#50615b] text-[12px] text-center whitespace-nowrap">
                Setup guide
              </p>
            </Link>
          </div>
          <div
            className="grid grid-cols-[__360px_888px] grid-rows-[_835px] min-h-[835px] relative shrink-0 w-full"
            data-part="Main Content"
          >
            <div
              className="bg-[#101214] col-1 flex flex-col items-start justify-self-stretch pb-[34px] pt-[58px] px-[48px] relative row-1 self-stretch shrink-0"
              data-part="Sidebar"
            >
              <div className="flex flex-col items-start relative shrink-0 w-full">
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[15px] relative shrink-0 text-[#82b4a4] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                    Workspace setup
                  </p>
                </div>
                <div
                  className="flex flex-col items-start max-w-[250px] pt-[13px] relative shrink-0 w-[250px]"
                  data-part="Heading 2"
                  role="heading"
                  aria-level={2}
                >
                  <p className="font-serif leading-[35.38px] relative shrink-0 text-[29px] text-[white] tracking-[-0.4999px] w-[250px]">
                    Build your evidence foundation
                  </p>
                </div>
                <div className="flex flex-col items-start pt-[15px] relative shrink-0 w-[264px]">
                  <p className=" leading-[21.45px] relative shrink-0 text-[#aebdb8] text-[13px] w-[264px]">
                    Configure how Evyplex traces changes from requirement to
                    release.
                  </p>
                </div>
              </div>
              <div className="flex flex-col h-[382px] items-start pb-[30px] pt-[48px] relative shrink-0 w-full">
                <div className="flex gap-[14px] h-[76px] items-start min-h-[76px] relative shrink-0 w-[264px]">
                  <div className="border-[#4f8976] border-[1px] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]">
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[14px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/d8143984369459bc.svg"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[3px] h-full items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[12px] relative shrink-0 text-[#9bb3aa] text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
                        Step 1
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[#9bb3aa] text-[12px] whitespace-nowrap">
                        Choose a framework
                      </p>
                    </div>
                  </div>
                  <div className="absolute border-[#38524a] border-l-[1px] border-solid h-[35px] left-[13px] top-[32px] w-px" />
                </div>
                <div className="flex gap-[14px] h-[76px] items-start min-h-[76px] relative shrink-0 w-[264px]">
                  <div className="border-[#4f8976] border-[1px] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]">
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[14px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/d8143984369459bc.svg"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[3px] h-full items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[12px] relative shrink-0 text-[#9bb3aa] text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
                        Step 2
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[#9bb3aa] text-[12px] whitespace-nowrap">
                        Connect requirements
                      </p>
                    </div>
                  </div>
                  <div className="absolute border-[#38524a] border-l-[1px] border-solid h-[35px] left-[13px] top-[32px] w-px" />
                </div>
                <div className="flex gap-[14px] h-[76px] items-start min-h-[76px] relative shrink-0 w-[264px]">
                  <div className="bg-[#dbeee7] border-[#dbeee7] border-[1px] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]">
                    <p className="col-1  justify-self-center leading-[16.5px] relative row-1 self-center shrink-0 text-[#133c31] text-[11px] whitespace-nowrap">
                      3
                    </p>
                  </div>
                  <div className="flex flex-col gap-[3px] h-full items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[12px] relative shrink-0 text-[white] text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
                        Step 3
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[12px] text-[white] whitespace-nowrap">
                        Define production
                      </p>
                    </div>
                  </div>
                  <div className="absolute border-[#38524a] border-l-[1px] border-solid h-[35px] left-[13px] top-[32px] w-px" />
                </div>
                <div className="flex gap-[14px] h-[76px] items-start min-h-[76px] relative shrink-0 w-[264px]">
                  <div className="border-[#526a62] border-[1px] border-solid grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[13.5px] shrink-0 size-[27px]">
                    <p className="col-1  justify-self-center leading-[16.5px] relative row-1 self-center shrink-0 text-[#81918b] text-[11px] whitespace-nowrap">
                      4
                    </p>
                  </div>
                  <div className="flex flex-col gap-[3px] h-full items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[12px] relative shrink-0 text-[#81918b] text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
                        Step 4
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-semibold leading-[18px] relative shrink-0 text-[#81918b] text-[12px] whitespace-nowrap">
                        Test your first chain
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="flex flex-[1_0_0] flex-col items-start justify-end min-h-px relative w-full"
                data-part="Container:align"
              >
                <div className="border-[#2b463e] border-solid border-t-[1px] flex gap-[12px] h-[57px] items-start pt-[22px] relative shrink-0 w-full">
                  <div className="flex items-start pt-[2px] relative shrink-0">
                    <div
                      className="relative shrink-0 size-[18px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/0e9dec275cbdee2f.svg"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col h-full items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[17.6px] relative shrink-0 text-[#dce7e3] text-[11px] whitespace-nowrap">
                        Runs on Atlassian
                      </p>
                    </div>
                    <p className=" leading-[16px] relative shrink-0 text-[#91a59e] text-[10px] whitespace-nowrap">
                      Your evidence stays inside Atlassian.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-2 flex flex-col items-center justify-center justify-self-stretch px-[53.266px] py-[48px] relative row-1 self-stretch shrink-0"
              data-part="Section"
            >
              <div className="bg-[white] border-[#e1e6e3] border-[1px] border-solid drop-shadow-[0px_12px_17.5px_#192d260f] flex flex-col items-start relative rounded-[12px] shrink-0 w-[730px]">
                <div className="border-[#edf0ee] border-b-[1px] border-solid flex flex-col items-start pb-[25px] pt-[36px] px-[40px] relative shrink-0 w-full">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                      Step 3 of 4
                    </p>
                  </div>
                  <div
                    className="flex flex-col h-[52px] items-start pt-[8px] relative shrink-0 w-[648px]"
                    data-part="Heading 1"
                    role="heading"
                    aria-level={1}
                  >
                    <p className="font-bold leading-[43.5px] relative shrink-0 text-[#101214] text-[29px] tracking-[-0.4999px] whitespace-nowrap">
                      Define production
                    </p>
                  </div>
                  <div className="flex flex-col h-[8px] items-start pt-[8px] relative shrink-0 w-full" />
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className=" leading-[19.2px] relative shrink-0 text-[#505258] text-[12px] whitespace-nowrap">
                      Identify the environment that represents a production
                      release in your deployment data.
                    </p>
                  </div>
                  <div className="flex flex-col h-[8px] items-start pt-[8px] relative shrink-0 w-full" />
                </div>
                <div className="flex flex-col gap-[11px] items-start pb-[36px] pt-[27px] px-[40px] relative shrink-0 w-full">
                  <div className="flex flex-col gap-[7px] h-[98px] items-start pt-[11px] relative shrink-0 w-full">
                    <div
                      className="flex flex-col items-start relative shrink-0 w-full"
                      data-part="Label"
                    >
                      <p className="font-bold leading-[16.5px] relative shrink-0 text-[#344a42] text-[11px] whitespace-nowrap">
                        Production environment name
                      </p>
                    </div>
                    <div className="h-[42px] relative shrink-0 w-[648px]">
                      <div
                        className="absolute bg-[white] border-[#ccd6d1] border-[1px] border-solid flex flex-col h-[42px] items-start justify-center left-0 overflow-clip px-[13px] rounded-[7px] top-0 w-[648px]"
                        data-part="Text Input"
                      >
                        <input
                          aria-label="Production"
                          className=" leading-[16.5px] relative shrink-0 text-[#263d35] text-[11px] w-full"
                          defaultValue="Production"
                        />
                      </div>
                      <div className="absolute bg-[#e9f2ff] flex gap-[4px] items-center left-[568.23px] px-[7px] py-[4px] rounded-[4px] top-[10px]">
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
                            src="/design/1e395b666f459459.svg"
                          />
                        </div>
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#1868db] text-[9px] whitespace-nowrap">
                          Matched
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className=" leading-[13.5px] relative shrink-0 text-[#7a8983] text-[9px] whitespace-nowrap">
                        Matched to 16 deployments from Bitbucket Pipelines.
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#eef5f2] border-[#d7e7e0] border-[1px] border-solid flex gap-[11px] items-start p-[13px] relative rounded-[7px] shrink-0 w-full">
                    <div
                      className="relative shrink-0 size-[18px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/5a605fa31a9c994c.svg"
                      />
                    </div>
                    <div className="flex flex-col h-[31.5px] items-start relative shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[16.5px] relative shrink-0 text-[#233d34] text-[11px] whitespace-nowrap">
                          How this is used
                        </p>
                      </div>
                      <p className=" leading-[15px] relative shrink-0 text-[#3e5b51] text-[10px] whitespace-nowrap">
                        Evyplex checks that each production deployment is
                        recorded, approved, and linked back to a work item.
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex gap-[10px] items-start pt-[8px] relative shrink-0 w-full"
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
                    <div className="flex flex-col gap-[3px] items-start relative shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] whitespace-nowrap">
                          Require a deployment approval
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[13.5px] relative shrink-0 text-[#73827c] text-[9px] whitespace-nowrap">
                          Flag production deployments without an approval as
                          Critical.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-[#edf0ee] border-solid border-t-[1px] flex items-center justify-between min-h-[75px] px-[40px] py-[16px] relative shrink-0 w-full">
                  <div className="flex flex-col items-start max-w-[280px] relative shrink-0">
                    <p className=" leading-[12px] relative shrink-0 text-[#86928e] text-[8px] whitespace-nowrap">
                      Framework mappings are evidence aids and do not certify
                      compliance.
                    </p>
                  </div>
                  <div className="flex gap-[8px] items-start relative shrink-0">
                    <Link
                      className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                      href="/requirements"
                    >
                      <p className="font-bold leading-[19.5px] relative shrink-0 text-[#101214] text-[13px] text-center whitespace-nowrap">
                        Back
                      </p>
                    </Link>
                    <Link
                      className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[15px] py-[10px] relative rounded-[4px] self-stretch shrink-0"
                      href="/test"
                    >
                      <p className="font-bold leading-[19.5px] relative shrink-0 text-[13px] text-[white] text-center whitespace-nowrap">
                        Continue
                      </p>
                      <div
                        className="relative shrink-0 size-[16px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/dd8db15832495af7.svg"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <Link
                className="flex flex-col h-[31px] items-center justify-center pt-[16px] relative shrink-0 w-[187px]"
                href="/dashboard"
              >
                <p className="[text-underline-position:from-font] decoration-from-font decoration-solid  leading-[15px] relative shrink-0 text-[#6a7b74] text-[10px] text-center underline whitespace-nowrap">
                  Skip setup and view the Lumen Pay demo
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
