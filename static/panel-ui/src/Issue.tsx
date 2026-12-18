import { Image, Link } from "../../../site/app/ui";
import Sidebar from "../../dashboard-ui/src/Sidebar";
export default function Issue() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_950.50px] h-[950.5px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Issue" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[158.188px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[158.188px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Jira issue panel
                  </p>
                </div>
              </div>
              <div className="flex gap-[7px] items-center relative shrink-0">
                <div
                  className="bg-[white] grid grid-cols-[_31px] grid-rows-[_31px] relative rounded-[7px] shrink-0 size-[31px]"
                  tabIndex={0}
                  role="button"
                  data-action="search"
                  aria-label="Search"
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
                      src="/design/9d829706c5fce943.svg"
                    />
                  </div>
                </div>
                <Link
                  className="bg-[white] grid grid-cols-[_31px] grid-rows-[_31px] relative rounded-[7px] shrink-0 size-[31px]"
                  href="/#chain"
                  aria-label="Help"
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
                      src="/design/840b27b2b9629b0e.svg"
                    />
                  </div>
                </Link>
                <div className="flex items-start px-[6px] relative shrink-0">
                  <div className="bg-[#dde3e0] h-[23px] relative shrink-0 w-px" />
                </div>
                <Link
                  className="bg-[#d9e8e2] grid grid-cols-[_29px] grid-rows-[_29px] relative rounded-[14.5px] shrink-0 size-[29px]"
                  href="/settings"
                >
                  <p className="col-1 font-extrabold justify-self-center leading-[13.5px] relative row-1 self-center shrink-0 text-[#1e4a3d] text-[9px] text-center whitespace-nowrap">
                    GC
                  </p>
                </Link>
              </div>
            </div>
            <div className="bg-[#f7f8fa] flex flex-col items-start min-h-[830px] pb-[55px] relative shrink-0 w-full">
              <div className="bg-[white] border-[#dfe3e8] border-b-[1px] border-solid flex h-[45px] items-center justify-between px-[22px] relative shrink-0 w-full">
                <div className="flex flex-col items-start relative shrink-0">
                  <p className="font-bold leading-[0] relative shrink-0 text-[#5e6c84] text-[0px] whitespace-nowrap">
                    <span className="font-bold leading-[12px] text-[8px]">
                      Jira
                    </span>
                    <span className=" leading-[12px] text-[8px]">{` / Lumen Pay / PAY-138`}</span>
                  </p>
                </div>
                <div className="flex gap-[6px] items-center relative shrink-0">
                  <div
                    className="grid grid-cols-[_27px] grid-rows-[_27px] relative shrink-0 size-[27px]"
                    data-part="Button"
                  >
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/b26d98bb2705dc47.svg"
                      />
                    </div>
                  </div>
                  <div
                    className="grid grid-cols-[_27px] grid-rows-[_27px] relative shrink-0 size-[27px]"
                    data-part="Button"
                  >
                    <div
                      className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/d3a4356750eb91cc.svg"
                      />
                    </div>
                  </div>
                  <div className="bg-[#deebff] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[13.5px] shrink-0 size-[27px]">
                    <p className="col-1 font-extrabold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#0747a6] text-[7px] whitespace-nowrap">
                      GC
                    </p>
                  </div>
                </div>
              </div>
              <div className="gap-x-[18px] gap-y-[18px] grid grid-cols-[___350px_220px_390px] grid-rows-[_615px] max-w-[1200px] pb-[40px] pt-[28px] px-[28px] relative shrink-0 w-full">
                <div
                  className="bg-[white] border-[#e1e5ea] border-[1px] border-solid col-1 flex flex-col h-[615px] items-start justify-self-stretch min-h-[615px] p-[22px] relative rounded-[6px] row-1 self-start shrink-0"
                  data-part="Main Content"
                >
                  <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                        Projects
                      </p>
                    </div>
                    <div
                      className="relative shrink-0 size-[12px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/fa180b0f8a416633.svg"
                      />
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                        Lumen Pay
                      </p>
                    </div>
                    <div
                      className="relative shrink-0 size-[12px]"
                      data-part="Icon"
                    >
                      <Image
                        fill
                        unoptimized
                        loading="eager"
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src="/design/fa180b0f8a416633.svg"
                      />
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <p className="font-medium leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                        PAY-138
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[10px] items-start pt-[22px] relative shrink-0 w-full">
                    <div className="flex items-start pt-[2px] relative shrink-0">
                      <div className="bg-[#36b37e] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[3px] shrink-0 size-[25px]">
                        <div
                          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                          data-part="Icon"
                        >
                          <Image
                            fill
                            unoptimized
                            loading="eager"
                            alt=""
                            className="absolute block inset-0 max-w-none size-full"
                            src="/design/4239a56e5152b33e.svg"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-[203.797_0_0] flex-col items-start min-w-px relative">
                      <div className="h-[24px] relative shrink-0 w-full">
                        <p className="absolute  leading-[24px] left-0 text-[#5e6c84] text-[7px] top-[8px] whitespace-nowrap">
                          PAY-138
                        </p>
                      </div>
                      <div
                        className="flex flex-col items-start pt-[5px] relative shrink-0 w-[204px]"
                        data-part="Heading 1"
                        role="heading"
                        aria-level={1}
                      >
                        <p className="font-medium leading-[26px] relative shrink-0 text-[#172b4d] text-[20px] w-[203.797px]">
                          Update transaction risk threshold
                        </p>
                      </div>
                    </div>
                    <div
                      className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                      data-part="Button"
                    >
                      <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                        Share
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[5px] h-[48px] items-start pl-[35px] pt-[20px] relative shrink-0 w-[304px]">
                    <div
                      className="bg-[#f1f2f4] flex gap-[5px] h-[28px] items-center px-[9px] relative rounded-[3px] shrink-0"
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
                          src="/design/0793f15a7a0054c5.svg"
                        />
                      </div>
                      <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] text-center whitespace-nowrap">
                        Add
                      </p>
                    </div>
                    <div
                      className="bg-[#f1f2f4] flex gap-[5px] h-[28px] items-center px-[9px] relative rounded-[3px] shrink-0"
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
                          src="/design/d57fecfb87d71ac3.svg"
                        />
                      </div>
                      <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] text-center whitespace-nowrap">
                        Link issue
                      </p>
                    </div>
                    <div
                      className="bg-[#f1f2f4] flex h-[28px] items-center px-[9px] relative rounded-[3px] shrink-0"
                      data-part="Button"
                    >
                      <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] text-center whitespace-nowrap">
                        •••
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex flex-col items-start pl-[35px] pt-[27px] relative shrink-0 w-[304px]"
                    data-part="Section"
                  >
                    <div
                      className="flex flex-col items-start relative shrink-0 w-full"
                      data-part="Heading 2"
                      role="heading"
                      aria-level={2}
                    >
                      <p className="font-bold leading-[16.5px] relative shrink-0 text-[#172b4d] text-[11px] whitespace-nowrap">
                        Description
                      </p>
                    </div>
                    <div className="flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                      <p className=" leading-[13.2px] relative shrink-0 text-[#42526e] text-[8px] w-[269px]">
                        Allow risk operations to adjust the transaction review
                        threshold without requiring a code deployment for each
                        change.
                      </p>
                    </div>
                    <div
                      className="flex flex-col h-[34px] items-start pt-[20px] relative shrink-0 w-[269px]"
                      data-part="Heading 3"
                      role="heading"
                      aria-level={3}
                    >
                      <p className=" leading-[13.5px] relative shrink-0 text-[#172b4d] text-[9px] whitespace-nowrap">
                        Acceptance criteria
                      </p>
                    </div>
                    <div className="flex flex-col items-start pl-[17px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[13.2px] relative shrink-0 text-[#42526e] text-[8px] whitespace-nowrap">
                          Threshold can be configured per merchant tier
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[13.2px] relative shrink-0 text-[#42526e] text-[8px] whitespace-nowrap">
                          All configuration changes are written to the audit log
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[13.2px] relative shrink-0 text-[#42526e] text-[8px] whitespace-nowrap">
                          Existing transaction scoring is not interrupted
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start pl-[35px] pt-[35px] relative shrink-0 w-full">
                    <div
                      className="border-[#e6e9ed] border-solid border-t-[1px] flex flex-col items-start pt-[20px] relative shrink-0 w-full"
                      data-part="Section"
                    >
                      <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                        <div className="flex flex-[1_0_0] items-start min-w-px relative">
                          <div
                            className="flex flex-col items-start relative shrink-0"
                            data-part="Heading 2"
                            role="heading"
                            aria-level={2}
                          >
                            <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] whitespace-nowrap">
                              Activity
                            </p>
                          </div>
                        </div>
                        <div
                          className="bg-[#f1f2f4] flex flex-col items-center justify-center px-[7px] py-[5px] relative rounded-[3px] shrink-0"
                          data-part="Button"
                        >
                          <p className=" leading-[9px] relative shrink-0 text-[#42526e] text-[6px] text-center whitespace-nowrap">
                            All
                          </p>
                        </div>
                        <div
                          className="bg-[#f1f2f4] flex flex-col items-center justify-center px-[7px] py-[5px] relative rounded-[3px] shrink-0"
                          data-part="Button"
                        >
                          <p className=" leading-[9px] relative shrink-0 text-[#42526e] text-[6px] text-center whitespace-nowrap">
                            Comments
                          </p>
                        </div>
                        <div
                          className="bg-[#f1f2f4] flex flex-col items-center justify-center px-[7px] py-[5px] relative rounded-[3px] shrink-0"
                          data-part="Button"
                        >
                          <p className=" leading-[9px] relative shrink-0 text-[#42526e] text-[6px] text-center whitespace-nowrap">
                            History
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-[8px] h-[46px] items-center pt-[17px] relative shrink-0 w-full">
                        <div className="bg-[#deebff] grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[13.5px] shrink-0 size-[27px]">
                          <p className="col-1 font-bold justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[#0747a6] text-[7px] whitespace-nowrap">
                            GC
                          </p>
                        </div>
                        <div className="border-[#dfe1e6] border-[1px] border-solid flex flex-[216_0_0] flex-col items-start min-w-px p-[8px] relative rounded-[3px]">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#7a869a] text-[7px] whitespace-nowrap">
                            Add a comment...
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#e1e5ea] border-[1px] border-solid col-2 flex flex-col h-[245px] items-start justify-self-stretch p-[17px] relative rounded-[6px] row-1 self-start shrink-0"
                  data-part="Sidebar"
                >
                  <div
                    className="flex flex-col items-start relative shrink-0 w-full"
                    data-part="Heading 3"
                    role="heading"
                    aria-level={3}
                  >
                    <p className=" leading-[15px] relative shrink-0 text-[#172b4d] text-[10px] whitespace-nowrap">
                      Details
                    </p>
                  </div>
                  <div className="flex flex-col h-[194px] items-start pt-[14px] relative shrink-0 w-[184px]">
                    <div className="grid grid-cols-[__68px_116px] grid-rows-[_36px] min-h-[36px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[10.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                          Assignee
                        </p>
                      </div>
                      <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <div className="bg-[#eae6ff] grid grid-cols-[_20px] grid-rows-[_20px] relative rounded-[10px] shrink-0 size-[20px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[7.5px] relative row-1 self-center shrink-0 text-[#403294] text-[5px] whitespace-nowrap">
                            ML
                          </p>
                        </div>
                        <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] whitespace-nowrap">
                          Marcus Lee
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-[__68px_116px] grid-rows-[_36px] min-h-[36px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[10.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                          Reporter
                        </p>
                      </div>
                      <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <div className="bg-[#eae6ff] grid grid-cols-[_20px] grid-rows-[_20px] relative rounded-[10px] shrink-0 size-[20px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[7.5px] relative row-1 self-center shrink-0 text-[#403294] text-[5px] whitespace-nowrap">
                            NS
                          </p>
                        </div>
                        <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] whitespace-nowrap">
                          Nina Shah
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-[__68px_116px] grid-rows-[_36px] min-h-[36px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[10.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                          Priority
                        </p>
                      </div>
                      <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[16.5px] relative shrink-0 text-[#ff5630] text-[11px] whitespace-nowrap">
                            ↑
                          </p>
                        </div>
                        <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] whitespace-nowrap">
                          High
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-[__68px_116px] grid-rows-[_36px] min-h-[36px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[10.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                          Status
                        </p>
                      </div>
                      <div className="col-2 flex items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <div className="bg-[#e3fcef] flex flex-col items-start px-[5px] py-[3px] relative rounded-[3px] shrink-0">
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#064] text-[6px] whitespace-nowrap">
                            DONE
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-[__68px_116px] grid-rows-[_36px] min-h-[36px] relative shrink-0 w-full">
                      <div className="col-1 flex flex-col h-[10.5px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#6b778c] text-[7px] whitespace-nowrap">
                          Fix version
                        </p>
                      </div>
                      <div className="col-2 flex h-[10.5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#42526e] text-[7px] whitespace-nowrap">
                          2.4
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#d6ded9] border-[1px] border-solid col-3 flex flex-col h-[446.797px] items-start justify-self-stretch overflow-clip relative rounded-[7px] row-1 self-start shadow-[0px_5px_18px_0px_#091e4217] shrink-0"
                  data-part="Section"
                >
                  <div
                    className="bg-[white] flex gap-[9px] h-[58px] items-center min-h-[58px] px-[13px] py-[10px] relative shrink-0 w-full"
                    data-part="Button"
                  >
                    <div className="bg-[#1868db] grid grid-cols-[_30px] grid-rows-[_30px] relative rounded-[6px] shrink-0 size-[30px]">
                      <div
                        className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[16px]"
                        data-part="Icon"
                      >
                        <Image
                          fill
                          unoptimized
                          loading="eager"
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src="/design/d6db1e6b4a9d9b2b.svg"
                        />
                      </div>
                    </div>
                    <div className="flex flex-[225.359_0_0] flex-col gap-[2px] items-start min-w-px relative">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[13.5px] relative shrink-0 text-[#233a32] text-[9px] whitespace-nowrap">
                          Evyplex evidence
                        </p>
                      </div>
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#7b8983] whitespace-nowrap">
                          6 of 7 links verified
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#ffeceb] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[12px] shrink-0">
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
                          src="/design/5c91a09c00b6b994.svg"
                        />
                      </div>
                      <p className="font-bold leading-[9px] relative shrink-0 text-[#c9372c] text-[6px] whitespace-nowrap">
                        1 critical gap
                      </p>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 size-[16px]">
                      <div className="absolute flex items-center justify-center left-0 size-[16px] top-0">
                        <div className="flex-none rotate-90">
                          <div
                            className="relative size-[16px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/caf944adfe713516.svg"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#e5eae7] border-solid border-t-[1px] flex flex-col items-start relative shrink-0 w-full">
                    <div className="flex items-center justify-between px-[14px] py-[12px] relative shrink-0 w-full">
                      <div className="flex gap-[9px] items-center relative shrink-0">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-serif leading-[0] relative shrink-0 text-[#243a32] text-[0px] whitespace-nowrap">
                            <span className="font-serif  leading-[31.5px] text-[21px]">
                              86
                            </span>
                            <span className="font-serif  leading-[31.5px] text-[#83908b] text-[6px]">
                              %
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Chain coverage
                            </p>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className=" leading-[9px] relative shrink-0 text-[#83908b] text-[6px] whitespace-nowrap">
                              Last rebuilt 8 min ago
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="bg-[white] border-[#d6ded9] border-[1px] border-solid flex gap-[4px] items-center px-[7px] py-[6px] relative rounded-[5px] shrink-0"
                        tabIndex={0}
                        role="button"
                        data-action="refresh"
                      >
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
                            src="/design/47d14a144b5b7caf.svg"
                          />
                        </div>
                        <p className="font-bold leading-[9px] relative shrink-0 text-[#496158] text-[6px] text-center whitespace-nowrap">
                          Rebuild
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#f8faf9] border-[#ebefed] border-b-[1px] border-solid border-t-[1px] flex flex-col items-start pb-[13px] pt-[11px] px-[14px] relative shrink-0 w-full">
                      <div className="flex items-start relative shrink-0 w-[360px]">
                        <div className="flex-[51.422_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.7px] top-[12px] w-[29.422px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.422px]"
                            data-part="Button"
                          >
                            <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                  src="/design/450bb898dfa0f404.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[29.891px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Requirement
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex-[51.438_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.72px] top-[12px] w-[29.438px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.438px]"
                            data-part="Button"
                          >
                            <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                  src="/design/450bb898dfa0f404.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[23.875px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Work item
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex-[51.422_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.7px] top-[12px] w-[29.422px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.422px]"
                            data-part="Button"
                          >
                            <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                  src="/design/450bb898dfa0f404.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[27.906px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Pull request
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex-[51.438_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.72px] top-[12px] w-[29.438px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.438px]"
                            data-part="Button"
                          >
                            <div className="bg-[#ffeceb] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_2px_#f8faf9,0px_0px_0px_3px_#c9372c] shrink-0 size-[20px]">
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
                                  src="/design/3a45485a6ea954ca.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[27.844px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Peer review
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex-[51.422_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.7px] top-[12px] w-[29.422px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.422px]"
                            data-part="Button"
                          >
                            <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                  src="/design/450bb898dfa0f404.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[11.719px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Build
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex-[51.438_0_0] h-[36.5px] min-w-px relative">
                          <div className="absolute border-[#a8bbb3] border-solid border-t-[1px] h-px left-[36.72px] top-[12px] w-[29.438px]" />
                          <div
                            className="absolute flex flex-col gap-[5px] items-center left-0 py-[2px] top-0 w-[51.438px]"
                            data-part="Button"
                          >
                            <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                  src="/design/450bb898dfa0f404.svg"
                                />
                              </div>
                            </div>
                            <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[28.406px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                                Deployment
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          className="flex flex-[51.422_0_0] flex-col gap-[5px] items-center min-w-px py-[2px] relative"
                          data-part="Button"
                        >
                          <div className="bg-[#e9f2ff] border-2 border-[#f8faf9] border-solid grid grid-cols-[_16px] grid-rows-[_16px] overflow-clip relative rounded-[10px] shadow-[0px_0px_0px_1px_#b9d5ca] shrink-0 size-[20px]">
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
                                src="/design/450bb898dfa0f404.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col h-[7.5px] items-center max-w-[45px] overflow-clip relative shrink-0 w-[21.078px]">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#65756e] text-[5px] text-center whitespace-nowrap">
                              Approval
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-start pt-[11px] relative shrink-0 w-full">
                        <div className="bg-[white] border-[#d9e2de] border-[1px] border-solid flex gap-[8px] h-[83px] items-start min-h-[83px] p-[10px] relative rounded-[6px] shrink-0 w-[360px]">
                          <div className="bg-[#ffeceb] grid grid-cols-[_26px] grid-rows-[_26px] relative rounded-[5px] shrink-0 size-[26px]">
                            <div
                              className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[15px]"
                              data-part="Icon"
                            >
                              <Image
                                fill
                                unoptimized
                                loading="eager"
                                alt=""
                                className="absolute block inset-0 max-w-none size-full"
                                src="/design/30369c08d3f01f49.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-[236.484_0_0] flex-col items-start min-w-px relative">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#85918c] text-[5px] tracking-[0.4px] uppercase whitespace-nowrap">
                                Peer review
                              </p>
                            </div>
                            <div className="flex flex-col h-[14px] items-start pt-[2px] relative shrink-0 w-[237px]">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#243a32] text-[8px] whitespace-nowrap">
                                Missing
                              </p>
                            </div>
                            <div className="flex flex-col h-[12px] items-start overflow-clip pt-[3px] relative shrink-0 w-[237px]">
                              <p className=" leading-[9px] relative shrink-0 text-[#61726a] text-[6px] whitespace-nowrap">
                                The only approver was the pull request author.
                              </p>
                            </div>
                            <div className="flex flex-col h-[10.5px] items-start pt-[3px] relative shrink-0 w-[237px]">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] whitespace-nowrap">
                                Critical gap
                              </p>
                            </div>
                          </div>
                          <div className="flex h-full items-center overflow-clip relative shrink-0">
                            <div
                              className="flex gap-[4px] items-center relative shrink-0"
                              data-part="Button"
                            >
                              <p className="font-bold leading-[9px] relative shrink-0 text-[#c9372c] text-[6px] text-center whitespace-nowrap">
                                How to resolve
                              </p>
                              <div
                                className="relative shrink-0 size-[12px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/92fb805739a21dfc.svg"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[12px] px-[14px] relative shrink-0 w-full">
                      <div className="bg-[#fffafa] border-[#ebc4c1] border-[1px] border-solid flex flex-col items-start p-[11px] relative rounded-[6px] shrink-0 w-full">
                        <div className="flex gap-[8px] items-center relative shrink-0 w-full">
                          <div className="bg-[#ffeceb] grid grid-cols-[_25px] grid-rows-[_25px] relative rounded-[5px] shrink-0 size-[25px]">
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
                                src="/design/a111c505d9ce5fd4.svg"
                              />
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className=" leading-[7.5px] relative shrink-0 text-[#c9372c] text-[5px] tracking-[0.3px] whitespace-nowrap">
                                CRITICAL · R-REVIEW
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                                Independent peer review missing
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col h-[18px] items-start pt-[8px] relative shrink-0 w-[336px]">
                          <p className=" leading-[9.3px] relative shrink-0 text-[#6c7773] text-[6px] whitespace-nowrap">
                            PR #281 was approved by its author. Ask a different
                            reviewer to approve, then rebuild this chain.
                          </p>
                        </div>
                        <div className="flex gap-[5px] h-[43px] items-center pt-[8px] relative shrink-0 w-[336px]">
                          <div
                            className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                            data-part="Button"
                          >
                            <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                              Assign gap
                            </p>
                          </div>
                          <div className="flex flex-[1_0_0] items-start justify-end min-w-px relative">
                            <Link
                              className="flex gap-[5px] items-center relative shrink-0"
                              href="/gaps"
                            >
                              <p className="font-bold leading-[12px] relative shrink-0 text-[#c9372c] text-[8px] text-center whitespace-nowrap">
                                View in Evyplex
                              </p>
                              <div
                                className="relative shrink-0 size-[12px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/92fb805739a21dfc.svg"
                                />
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start pt-[12px] relative shrink-0 w-full">
                      <div className="border-[#e5eae7] border-solid border-t-[1px] flex h-[41px] items-center justify-between min-h-[41px] px-[14px] relative shrink-0 w-full">
                        <div className="flex gap-[4px] items-center relative shrink-0">
                          <div
                            className="relative shrink-0 size-[12px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/a23f4316e1ca4c72.svg"
                            />
                          </div>
                          <p className=" leading-[7.5px] relative shrink-0 text-[#82908a] text-[5px] whitespace-nowrap">
                            Evidence is read-only and source-linked
                          </p>
                        </div>
                        <Link
                          className="flex gap-[4px] items-center relative shrink-0"
                          href="/issue"
                        >
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] text-center whitespace-nowrap">
                            Open full chain
                          </p>
                          <div
                            className="relative shrink-0 size-[12px]"
                            data-part="Icon"
                          >
                            <Image
                              fill
                              unoptimized
                              loading="eager"
                              alt=""
                              className="absolute block inset-0 max-w-none size-full"
                              src="/design/d1977cb2a20a2d11.svg"
                            />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute flex gap-[8px] items-center left-[828.47px] top-[795.5px]">
                <div className="relative shrink-0 size-[14px]" data-part="Icon">
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src="/design/30a3916d3914a461.svg"
                  />
                </div>
                <div className="flex flex-col h-[19.5px] items-start relative shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[10.5px] relative shrink-0 text-[#557169] text-[7px] whitespace-nowrap">
                      Issue panel preview
                    </p>
                  </div>
                  <p className=" leading-[9px] relative shrink-0 text-[#557169] text-[6px] whitespace-nowrap">
                    This is how Evyplex appears inside a Jira work item.
                  </p>
                </div>
              </div>
            </div>
            <div className="border-[#e0e5e2] border-solid border-t-[1px] flex h-[47.5px] items-start justify-between px-[32px] py-[18px] relative shrink-0 w-full">
              <div className="flex flex-col h-full items-start relative shrink-0">
                <p className=" leading-[10.5px] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                  Evyplex provides evidence-gathering tools, not compliance
                  certification.
                </p>
              </div>
              <div className="flex flex-col h-full items-start relative shrink-0">
                <p className=" leading-[0] relative shrink-0 text-[#87938f] text-[7px] whitespace-nowrap">
                  <span className=" leading-[10.5px]">{`Data refreshed from Atlassian · `}</span>
                  <span className=" leading-[10.5px] text-[#59736a]">{`Privacy & security`}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
