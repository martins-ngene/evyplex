import { Image, Link } from "../../../site/app/ui";
import Sidebar from "../../dashboard-ui/src/Sidebar";
export default function Controls() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_1147.50px] h-[1147.5px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Controls" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[161.938px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[161.938px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">{`Controls & rules`}</p>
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
            <div className="bg-[#fafbfa] border-[#dcdfe4] border-b-[1px] border-solid flex h-[57px] items-center justify-between min-h-[57px] px-[32px] py-[9px] relative shrink-0 w-full">
              <div className="flex flex-col gap-[2px] items-start relative shrink-0">
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className="font-bold leading-[15px] relative shrink-0 text-[#101214] text-[10px] whitespace-nowrap">
                    Framework configuration
                  </p>
                </div>
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <p className=" leading-[10.5px] relative shrink-0 text-[#84908c] text-[7px] whitespace-nowrap">
                    Changes apply to new chain builds and snapshots
                  </p>
                </div>
              </div>
              <div className="flex gap-[7px] items-center relative shrink-0">
                <div
                  className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="discard"
                >
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                    Discard
                  </p>
                </div>
                <div
                  className="bg-[#1868db] border-[#00000000] border-[1px] border-solid flex gap-[8px] items-center justify-center opacity-45 px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                  tabIndex={0}
                  role="button"
                  data-action="save"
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
                      src="/design/f1a41f29acf7845e.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[white] text-[11px] text-center whitespace-nowrap">
                    Save changes
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start max-w-[1400px] pb-[40px] pt-[23px] px-[32px] relative shrink-0 w-full">
              <div
                className="drop-shadow-[0px_7px_10px_#173b3021] gap-x-[16px] gap-y-[16px] grid grid-cols-[___57px_580px_247px] grid-rows-[_74px] min-h-[112px] px-[22px] py-[19px] relative rounded-[9px] shrink-0 w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(168.57592941109738deg, rgb(12, 102, 228) 7.735%, rgb(107, 119, 188) 92.265%)",
                }}
                data-part="Section"
              >
                <div className="bg-[white] col-1 grid grid-cols-[_57px] grid-rows-[_57px] justify-self-start relative rounded-[9px] row-1 self-center shrink-0 size-[57px]">
                  <p className="col-1 font-extrabold justify-self-center leading-[16.5px] relative row-1 self-center shrink-0 text-[#1868db] text-[11px] whitespace-nowrap">
                    SOC
                  </p>
                </div>
                <div className="col-2 flex items-center justify-between justify-self-stretch pr-[30px] relative row-1 self-center shrink-0">
                  <div className="flex flex-col items-start relative shrink-0 w-[195.516px]">
                    <p className="font-extrabold leading-[10.5px] relative shrink-0 text-[#80ab9c] text-[7px] tracking-[0.7px] uppercase whitespace-nowrap">
                      Active framework
                    </p>
                    <div
                      className="flex flex-col h-[33px] items-start pt-[3px] relative shrink-0 w-[195.516px]"
                      data-part="Heading 2"
                      role="heading"
                      aria-level={2}
                    >
                      <p className="font-serif leading-[30px] relative shrink-0 text-[white] text-[20px] whitespace-nowrap">
                        SOC 2
                      </p>
                    </div>
                    <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[195.516px]">
                      <p className=" leading-[12px] relative shrink-0 text-[#a9c1b8] text-[8px] whitespace-nowrap">
                        Change management · Trust Services Criteria CC8.1
                      </p>
                    </div>
                  </div>
                  <Link
                    className="border-[#5b7f72] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                    href="/framework"
                  >
                    <p className="font-bold leading-[16.5px] relative shrink-0 text-[#dbe8e3] text-[11px] text-center whitespace-nowrap">
                      Change framework
                    </p>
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
                        src="/design/c3d5d0a63ee327fa.svg"
                      />
                    </div>
                  </Link>
                </div>
                <div className="border-[#3d695a] border-l-[1px] border-solid col-3 flex items-center justify-self-stretch relative row-1 self-center shrink-0">
                  <div className="border-[#3d695a] border-r-[1px] border-solid flex flex-col items-center min-w-[82px] px-[12px] py-[6px] relative shrink-0">
                    <p className="font-serif leading-[27px] relative shrink-0 text-[18px] text-[white] whitespace-nowrap">
                      6
                    </p>
                    <div className="flex flex-col items-start pt-[3px] relative shrink-0">
                      <p className=" leading-[9px] relative shrink-0 text-[#91afa5] text-[6px] whitespace-nowrap">
                        Active rules
                      </p>
                    </div>
                  </div>
                  <div className="border-[#3d695a] border-r-[1px] border-solid flex flex-col items-center min-w-[82px] px-[12px] py-[6px] relative shrink-0">
                    <p className="font-serif leading-[27px] relative shrink-0 text-[18px] text-[white] whitespace-nowrap">
                      1
                    </p>
                    <div className="flex flex-col items-start pt-[3px] relative shrink-0">
                      <p className=" leading-[9px] relative shrink-0 text-[#91afa5] text-[6px] whitespace-nowrap">
                        Control mapped
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center min-w-[82px] px-[12px] py-[6px] relative shrink-0">
                    <p className="font-serif leading-[27px] relative shrink-0 text-[18px] text-[white] whitespace-nowrap">
                      v1.0
                    </p>
                    <div className="flex flex-col items-start pt-[3px] relative shrink-0">
                      <p className=" leading-[9px] relative shrink-0 text-[#91afa5] text-[6px] whitespace-nowrap">
                        Template version
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start pt-[14px] relative shrink-0 w-full">
                <div className="gap-x-[14px] gap-y-[14px] grid grid-cols-[__235px_711px] grid-rows-[_781px] relative shrink-0 w-full">
                  <div
                    className="col-1 flex flex-col gap-[11px] items-start justify-self-stretch relative row-1 self-start shrink-0"
                    data-part="Sidebar"
                  >
                    <div
                      className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start p-[17px] relative rounded-[6px] shrink-0 w-full"
                      data-part="Section"
                    >
                      <div className="flex items-center justify-between relative shrink-0 w-full">
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className="font-extrabold leading-[10.5px] relative shrink-0 text-[#81908a] text-[7px] tracking-[0.63px] uppercase whitespace-nowrap">
                            Control reference
                          </p>
                        </div>
                        <div
                          className="flex flex-col items-start justify-center relative shrink-0"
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
                              src="/design/ff217385afe7b89c.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="h-[32px] relative shrink-0 w-[199px]">
                        <div className="absolute bg-[#e9f2ff] h-[17px] left-0 rounded-[4px] top-[15px] w-[35px]">
                          <p className="absolute font-mono leading-[normal] left-[7px] text-[#1868db] text-[7px] top-[4px] whitespace-nowrap">
                            CC8.1
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex flex-col items-start pt-[9px] relative shrink-0 w-full"
                        data-part="Heading 3"
                        role="heading"
                        aria-level={3}
                      >
                        <p className="font-serif leading-[21.6px] relative shrink-0 text-[#101214] text-[16px] w-[199px]">
                          Changes to infrastructure and software are managed
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[9px] relative shrink-0 w-full">
                        <p className=" leading-[12.8px] relative shrink-0 text-[#74827c] text-[8px] w-[199px]">
                          The entity authorizes, designs, develops or acquires,
                          configures, documents, tests, approves, and implements
                          changes.
                        </p>
                      </div>
                      <div
                        className="flex gap-[5px] h-[26px] items-center pt-[14px] relative shrink-0 w-[199px]"
                        data-part="Link"
                      >
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#1868db] text-[7px] whitespace-nowrap">
                          View control guidance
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
                      </div>
                    </div>
                    <div
                      className="bg-[#f8f4e9] border-[#eadfc4] border-[1px] border-solid flex gap-[9px] items-start p-[17px] relative rounded-[8px] shrink-0 w-full"
                      data-part="Section"
                    >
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
                          src="/design/01db77df5e06e724.svg"
                        />
                      </div>
                      <div className="flex flex-col h-[59.5px] items-start relative shrink-0 w-[172px]">
                        <p className="font-bold leading-[12px] relative shrink-0 text-[#795d28] text-[8px] whitespace-nowrap">
                          Your team owns the mapping
                        </p>
                        <div className="flex flex-col items-start pt-[4px] relative shrink-0 w-full">
                          <p className=" leading-[10.5px] relative shrink-0 text-[#81755d] text-[7px] w-[172px]">
                            Framework references are a starting point. Confirm
                            control mappings with your compliance lead or
                            auditor.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start p-[17px] relative rounded-[6px] shrink-0 w-full"
                      data-part="Section"
                    >
                      <p className="font-extrabold leading-[10.5px] relative shrink-0 text-[#81908a] text-[7px] tracking-[0.63px] uppercase whitespace-nowrap">
                        Coverage calculation
                      </p>
                      <div className="flex gap-[7px] h-[38px] items-center pt-[13px] relative shrink-0 w-[199px]">
                        <div className="border-[#dce3df] border-[1px] border-solid flex flex-col items-start p-[6px] relative rounded-[4px] shrink-0">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                            Passing chains
                          </p>
                        </div>
                        <div className="flex flex-col items-start relative shrink-0">
                          <p className=" leading-[24px] relative shrink-0 text-[#81908a] text-[16px] whitespace-nowrap">
                            ÷
                          </p>
                        </div>
                        <div className="border-[#dce3df] border-[1px] border-solid flex flex-col items-start p-[6px] relative rounded-[4px] shrink-0">
                          <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                            Total chains
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col h-[22px] items-start pt-[11px] relative shrink-0 w-[199px]">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#7d8a85] text-[7px] whitespace-nowrap">
                          Only open Critical and High gaps reduce release
                          coverage.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-2 flex flex-col h-[781px] items-start justify-self-stretch overflow-clip relative rounded-[6px] row-1 self-start shrink-0"
                    data-part="Section"
                  >
                    <div className="border-[#e4e9e6] border-b-[1px] border-solid flex h-[68px] items-center justify-between min-h-[68px] px-[17px] py-[14px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-[184.297px]">
                        <div
                          className="flex flex-col items-start relative shrink-0 w-full"
                          data-part="Heading 2"
                          role="heading"
                          aria-level={2}
                        >
                          <p className=" leading-[18px] relative shrink-0 text-[#101214] text-[12px] whitespace-nowrap">
                            Evidence rules
                          </p>
                        </div>
                        <div className="flex flex-col h-[15px] items-start pt-[3px] relative shrink-0 w-[184.297px]">
                          <p className=" leading-[12px] relative shrink-0 text-[#7d8a85] text-[8px] whitespace-nowrap">
                            Define what a complete evidence chain requires.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-[7px] items-center relative shrink-0">
                        <div className="bg-[#e9eeeb] flex gap-[3px] h-[31px] items-start p-[3px] relative rounded-[6px] shrink-0">
                          <div
                            className="bg-[white] drop-shadow-[0px_1px_1.5px_#1a30271a] flex flex-col h-full items-center justify-center px-[7px] py-[5px] relative rounded-[4px] shrink-0"
                            data-part="Button"
                          >
                            <p className=" leading-[12px] relative shrink-0 text-[#273c35] text-[8px] text-center whitespace-nowrap">
                              All
                            </p>
                          </div>
                          <div
                            className="h-full relative rounded-[4px] shrink-0 w-[52.406px]"
                            data-part="Button"
                          >
                            <p className="-translate-x-1/2 absolute  leading-[12px] left-[22px] text-[#6f7e78] text-[8px] text-center top-[5.5px] whitespace-nowrap">
                              Enabled
                            </p>
                            <div className="absolute h-[10px] left-[40.44px] opacity-70 top-[7.5px] w-[4.969px]">
                              <p className="-translate-x-1/2 absolute  leading-[12px] left-[2.5px] text-[#6f7e78] text-[8px] text-center top-[-2px] whitespace-nowrap">
                                6
                              </p>
                            </div>
                          </div>
                          <div
                            className="h-full relative rounded-[4px] shrink-0 w-[54.719px]"
                            data-part="Button"
                          >
                            <p className="-translate-x-1/2 absolute  leading-[12px] left-[23px] text-[#6f7e78] text-[8px] text-center top-[5.5px] whitespace-nowrap">
                              Disabled
                            </p>
                            <div className="absolute h-[10px] left-[42.83px] opacity-70 top-[7.5px] w-[4.891px]">
                              <p className="-translate-x-1/2 absolute  leading-[12px] left-[2.5px] text-[#6f7e78] text-[8px] text-center top-[-2px] whitespace-nowrap">
                                2
                              </p>
                            </div>
                          </div>
                        </div>
                        <div
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex gap-[8px] items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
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
                              src="/design/18c1206a226260fa.svg"
                            />
                          </div>
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Custom rule
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <div className="bg-[#fafbfa] border-[#e5eae7] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_9px] px-[14px] py-[9px] relative shrink-0 w-full">
                        <div className="col-1 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <p className=" leading-[9px] relative shrink-0 text-[#84918c] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Rule
                          </p>
                        </div>
                        <div className="col-2 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <p className=" leading-[9px] relative shrink-0 text-[#84918c] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Evidence source
                          </p>
                        </div>
                        <div className="col-3 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <p className=" leading-[9px] relative shrink-0 text-[#84918c] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Severity
                          </p>
                        </div>
                        <div className="col-4 flex flex-col h-[9px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <p className=" leading-[9px] relative shrink-0 text-[#84918c] text-[6px] tracking-[0.48px] uppercase whitespace-nowrap">
                            Status
                          </p>
                        </div>
                        <div className="col-5 h-0 justify-self-stretch relative row-1 self-center shrink-0" />
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#fff3eb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/01e561891d8b16d9.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[180.375px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-REQ
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[180.375px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Approved requirement linked
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  Every work item must link to an approved
                                  requirement.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/485cde9424e65494.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Confluence or Jira
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#fff3eb] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#a54800] text-[7px] whitespace-nowrap">
                                High
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#fff3eb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/01e561891d8b16d9.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[214.328px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-PR
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[214.328px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Merged pull request linked
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  Every code change must link to at least one
                                  merged pull request.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/698d806f3e6da3ba.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Teamwork Graph
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#fff3eb] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#a54800] text-[7px] whitespace-nowrap">
                                High
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#ffeceb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/8458e5f874a75d32.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[224.594px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-REVIEW
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[224.594px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Independent peer review
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  At least one approver must be different from
                                  the pull request author.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/698d806f3e6da3ba.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Teamwork Graph
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#ffeceb] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                                Critical
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#fff3eb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/01e561891d8b16d9.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[213.078px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-BUILD
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[213.078px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Successful build before deploy
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  The final build before production deployment
                                  must have passed.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/698d806f3e6da3ba.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Teamwork Graph
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#fff3eb] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#a54800] text-[7px] whitespace-nowrap">
                                High
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#e9f2ff] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/a2ebacd3f884407e.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[223.109px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-DEPLOY
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[223.109px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Production deployment recorded
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  A deployment to the configured production
                                  environment must exist.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/698d806f3e6da3ba.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Teamwork Graph
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#eef1f7] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#53698c] text-[7px] whitespace-nowrap">
                                Medium
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#ffeceb] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[13px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/8458e5f874a75d32.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[196.531px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-APPROVAL
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[196.531px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Production approval recorded
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  Production deployment must have a linked
                                  approval record.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch relative row-1 self-center shrink-0">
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
                              src="/design/485cde9424e65494.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Jira approval field
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#ffeceb] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#c9372c] text-[7px] whitespace-nowrap">
                                Critical
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#1868db] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[15px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#fafbfa] border-[#e9edeb] border-b-[1px] border-solid gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_57px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch opacity-58 relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#e9f2ff] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[12px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/56869fc4f6f9c931.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[243.656px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-WINDOW
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[243.656px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Inside allowed change window
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  Production deployment must occur inside the
                                  configured change window.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch opacity-58 relative row-1 self-center shrink-0">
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
                              src="/design/d4ac3389f13956a7.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Deployment timestamp
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 opacity-45 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#eef1ef] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                                Low
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#cbd4d0] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[2px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#fafbfa] gap-x-[10px] gap-y-[10px] grid grid-cols-[_____325.11px_140.88px_95px_55px_25px] grid-rows-[_58px] min-h-[80px] px-[14px] py-[11px] relative shrink-0 w-full">
                        <div className="col-1 flex gap-[10px] items-start justify-self-stretch opacity-58 relative row-1 self-center shrink-0">
                          <div className="flex items-start pt-[2px] relative shrink-0">
                            <div className="bg-[#e9f2ff] grid grid-cols-[_28px] grid-rows-[_28px] relative rounded-[6px] shrink-0 size-[28px]">
                              <div
                                className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[12px]"
                                data-part="Icon"
                              >
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute block inset-0 max-w-none size-full"
                                  src="/design/56869fc4f6f9c931.svg"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-[197.125px]">
                            <div className="flex gap-[5px] items-center relative shrink-0 w-full">
                              <div className="flex flex-col items-start relative shrink-0">
                                <p className="font-mono leading-[normal] relative shrink-0 text-[#6b7d75] text-[6px] whitespace-nowrap">
                                  R-TEST
                                </p>
                              </div>
                              <div className="bg-[#e9f2ff] flex flex-col items-start px-[4px] py-[2px] relative rounded-[3px] shrink-0">
                                <p className="font-bold leading-[7.5px] relative shrink-0 text-[#1868db] text-[5px] whitespace-nowrap">
                                  CC8.1
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-[18px] items-start pt-[4px] relative shrink-0 w-[197.125px]">
                              <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                                Test evidence linked
                              </p>
                            </div>
                            <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                              <div className="flex flex-col h-[9.797px] items-start overflow-clip relative shrink-0 w-full">
                                <p className=" leading-[9.8px] relative shrink-0 text-[#7f8d87] text-[7px] whitespace-nowrap">
                                  A test plan page or test run must be linked to
                                  the work item.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-2 flex gap-[5px] items-center justify-self-stretch opacity-58 relative row-1 self-center shrink-0">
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
                              src="/design/485cde9424e65494.svg"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0">
                            <p className=" leading-[10.5px] relative shrink-0 text-[#65766f] text-[7px] whitespace-nowrap">
                              Confluence or Jira
                            </p>
                          </div>
                        </div>
                        <div className="col-3 h-[29.75px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute border-[#00000000] border-[1px] border-solid h-[27px] left-0 opacity-45 overflow-clip rounded-[5px] top-[2.75px] w-[86px]">
                            <div
                              aria-hidden
                              className="absolute inset-0 pointer-events-none rounded-[5px]"
                            >
                              <div className="absolute bg-[#eef1f7] inset-0 rounded-[5px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[5px]">
                                <Image
                                  fill
                                  unoptimized
                                  loading="eager"
                                  alt=""
                                  className="absolute h-[25.93%] left-0 max-w-none top-[37.04%] w-[8.14%]"
                                  src="/design/aa1c15801b5a93ff.png"
                                />
                              </div>
                            </div>
                            <div className="absolute flex h-[25px] items-center left-[8px] overflow-clip top-0 w-[59px]">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#53698c] text-[7px] whitespace-nowrap">
                                Medium
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-4 h-[24px] justify-self-stretch relative row-1 self-center shrink-0">
                          <div className="absolute bg-[#cbd4d0] h-[17px] left-0 rounded-[20px] top-[3px] w-[30px]">
                            <div className="absolute bg-[white] left-[2px] rounded-[6.5px] shadow-[0px_1px_2px_0px_#132a2140] size-[13px] top-[2px]" />
                          </div>
                        </div>
                        <div
                          className="col-5 grid grid-cols-[_25px] grid-rows-[_25px] justify-self-start relative row-1 self-center shrink-0 size-[25px]"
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
                              src="/design/d3726c76fe53b270.svg"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#fafbfa] border-[#e4e9e6] border-solid border-t-[1px] flex gap-[7px] h-[43px] items-center min-h-[43px] px-[16px] relative shrink-0 w-full">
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
                          src="/design/76ce6bc748f2d009.svg"
                        />
                      </div>
                      <div className="flex flex-col items-start relative shrink-0">
                        <p className=" leading-[10.5px] relative shrink-0 text-[#75837d] text-[7px] whitespace-nowrap">
                          Rule changes take effect the next time evidence chains
                          are rebuilt. Existing snapshots are never changed.
                        </p>
                      </div>
                    </div>
                  </div>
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
