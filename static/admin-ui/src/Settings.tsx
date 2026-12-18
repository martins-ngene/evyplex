import { Image, Link } from "../../../site/app/ui";
import Sidebar from "../../dashboard-ui/src/Sidebar";
export default function Settings() {
  return (
    <div className="bg-[#f7f8f9] flex flex-col items-start relative size-full">
      <div className="bg-[#f7f8f9] flex flex-col items-start min-h-[903px] min-w-[320px] relative shrink-0 w-full">
        <div className="bg-[#f7f8f9] grid grid-cols-[__224px_1024px] grid-rows-[_903px] h-[903px] min-h-[903px] relative shrink-0 w-full">
          <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <Sidebar active="Settings" />
          </div>
          <div
            className="bg-[#f7f8f9] col-2 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0"
            data-part="Main Content"
          >
            <div
              className="bg-[white] border-[#dcdfe4] border-b-[1px] border-solid flex h-[73px] items-center justify-between px-[32px] relative shrink-0 w-full"
              data-part="AppHeader"
            >
              <div className="flex flex-col items-start relative shrink-0 w-[84.922px]">
                <div className=" h-[12px] leading-[12px] relative shrink-0 text-[#87938f] text-[8px] w-full whitespace-nowrap">
                  <p className="absolute left-0 top-[-1px]">{`Lumen Pay `}</p>
                  <p className="absolute left-[48.14px] top-[-1px]">/</p>
                  <p className="absolute left-[55.03px] top-[-1px]">{` PAY`}</p>
                </div>
                <div
                  className="flex flex-col h-[37px] items-start pt-[4px] relative shrink-0 w-[84.922px]"
                  data-part="Heading 1"
                  role="heading"
                  aria-level={1}
                >
                  <p className="font-bold leading-[33px] relative shrink-0 text-[#101214] text-[22px] tracking-[-0.3px] whitespace-nowrap">
                    Settings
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
            <div className="bg-[#fafbfa] border-[#dcdfe4] border-b-[1px] border-solid flex h-[57px] items-center justify-between min-h-[57px] px-[32px] py-[9px] relative shrink-0 w-full">
              <div className="flex flex-col gap-[2px] items-start relative shrink-0 whitespace-nowrap">
                <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px]">
                  Workspace configuration
                </p>
                <p className=" leading-[9px] relative shrink-0 text-[#84908b] text-[6px]">
                  Changes apply to Lumen Pay · PAY
                </p>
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
                    className="relative shrink-0 size-[13px]"
                    data-part="Icon"
                  >
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src="/design/4506907fcf09634f.svg"
                    />
                  </div>
                  <p className="font-bold leading-[16.5px] relative shrink-0 text-[white] text-[11px] text-center whitespace-nowrap">
                    Save settings
                  </p>
                </div>
              </div>
            </div>
            <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[__240px_704px] grid-rows-[_569px] max-w-[1250px] pb-[40px] pt-[23px] px-[32px] relative shrink-0 w-full">
              <div
                className="bg-[white] border-[#dcdfe4] border-[1px] border-solid col-1 flex flex-col h-[422.188px] items-start justify-self-stretch overflow-clip relative rounded-[6px] row-1 self-start shrink-0"
                data-part="Sidebar"
              >
                <div className="border-[#e4e9e6] border-b-[1px] border-solid flex gap-[9px] h-[66px] items-center min-h-[66px] p-[12px] relative shrink-0 w-full">
                  <div className="bg-[#dceae4] grid grid-cols-[_35px] grid-rows-[_35px] relative rounded-[6px] shrink-0 size-[35px]">
                    <p className="col-1 font-extrabold justify-self-center leading-[12px] relative row-1 self-center shrink-0 text-[#1a4a3c] text-[8px] whitespace-nowrap">
                      LP
                    </p>
                  </div>
                  <div className="flex flex-col items-start relative shrink-0">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[13.5px] relative shrink-0 text-[#101214] text-[9px] whitespace-nowrap">
                        Lumen Pay
                      </p>
                    </div>
                    <div className="flex flex-col items-start pt-[2px] relative shrink-0 w-full">
                      <div className="flex flex-col h-[9px] items-start relative shrink-0 w-full">
                        <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#82908a] whitespace-nowrap">
                          Project PAY
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="border-[#edf0ee] border-b-[1px] border-solid flex gap-[9px] h-[54px] items-center min-h-[54px] px-[11px] py-[9px] relative shrink-0 w-full"
                  data-part="Button"
                >
                  <div
                    aria-hidden
                    className="absolute bg-[#e9f2ff] inset-0 pointer-events-none"
                  />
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
                      src="/design/0e63c3581c812dba.svg"
                    />
                  </div>
                  <div className="flex flex-[167_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#30463d] text-[8px] whitespace-nowrap">
                        Workspace
                      </p>
                    </div>
                    <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[167px]">
                      <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                        Project and evidence defaults
                      </p>
                    </div>
                  </div>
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
                      src="/design/fc59280d146e2766.svg"
                    />
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_0px_0px_0px_#1868db]" />
                </div>
                <div
                  className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[9px] h-[54px] items-center min-h-[54px] px-[11px] py-[9px] relative shrink-0 w-full"
                  data-part="Button"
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
                      src="/design/831bd443094bd989.svg"
                    />
                  </div>
                  <div className="flex flex-[167_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#30463d] text-[8px] whitespace-nowrap">
                        Data sources
                      </p>
                    </div>
                    <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[167px]">
                      <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                        Jira, Confluence, and dev tools
                      </p>
                    </div>
                  </div>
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
                      src="/design/9b186a1b60a36fd9.svg"
                    />
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[9px] h-[54px] items-center min-h-[54px] px-[11px] py-[9px] relative shrink-0 w-full"
                  data-part="Button"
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
                      src="/design/9e0a97607f525561.svg"
                    />
                  </div>
                  <div className="flex flex-[167_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#30463d] text-[8px] whitespace-nowrap">{`Evidence & snapshots`}</p>
                    </div>
                    <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[167px]">
                      <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                        Chain builds and retention
                      </p>
                    </div>
                  </div>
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
                      src="/design/9b186a1b60a36fd9.svg"
                    />
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[9px] h-[54px] items-center min-h-[54px] px-[11px] py-[9px] relative shrink-0 w-full"
                  data-part="Button"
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
                      src="/design/f6373c8ee8600483.svg"
                    />
                  </div>
                  <div className="flex flex-[167_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#30463d] text-[8px] whitespace-nowrap">
                        Notifications
                      </p>
                    </div>
                    <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[167px]">
                      <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                        Gap and snapshot alerts
                      </p>
                    </div>
                  </div>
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
                      src="/design/9b186a1b60a36fd9.svg"
                    />
                  </div>
                </div>
                <div
                  className="bg-[white] border-[#edf0ee] border-b-[1px] border-solid flex gap-[9px] h-[54px] items-center min-h-[54px] px-[11px] py-[9px] relative shrink-0 w-full"
                  data-part="Button"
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
                      src="/design/325b21f31213a515.svg"
                    />
                  </div>
                  <div className="flex flex-[167_0_0] flex-col items-start min-w-px relative">
                    <div className="flex flex-col items-start relative shrink-0 w-full">
                      <p className="font-bold leading-[12px] relative shrink-0 text-[#30463d] text-[8px] whitespace-nowrap">{`Access & security`}</p>
                    </div>
                    <div className="flex flex-col h-[9.5px] items-start pt-[2px] relative shrink-0 w-[167px]">
                      <p className=" leading-[7.5px] relative shrink-0 text-[#87938e] text-[5px] whitespace-nowrap">
                        Permissions and data handling
                      </p>
                    </div>
                  </div>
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
                      src="/design/9b186a1b60a36fd9.svg"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start p-[11px] relative shrink-0 w-full">
                  <div className="bg-[#edf5f1] flex gap-[8px] items-start p-[11px] relative rounded-[6px] shrink-0 w-full">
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
                        src="/design/be5b868c0df7a276.svg"
                      />
                    </div>
                    <div className="flex flex-col items-start relative shrink-0">
                      <div className="flex flex-col items-start relative shrink-0 w-full">
                        <p className="font-bold leading-[10.5px] relative shrink-0 text-[#2e493f] text-[7px] whitespace-nowrap">
                          Need help?
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[3px] relative shrink-0 w-full">
                        <p className=" leading-[8.7px] relative shrink-0 text-[#71827a] text-[6px] whitespace-nowrap">
                          Read the setup guide or contact Evyplex support.
                        </p>
                      </div>
                      <div className="flex flex-col items-start pt-[7px] relative shrink-0 w-full">
                        <Link
                          className="flex gap-[4px] items-center relative shrink-0 w-full"
                          href="/#chain"
                        >
                          <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                            Open documentation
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
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-2 flex flex-col h-[569px] items-start justify-self-stretch relative row-1 self-start shrink-0"
                data-part="Main Content"
              >
                <div className="flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col items-start relative shrink-0 w-full">
                    <p className="font-bold leading-[15px] relative shrink-0 text-[#1868db] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
                      General
                    </p>
                  </div>
                  <div
                    className="flex flex-col h-[40px] items-start pt-[4px] relative shrink-0 w-[704px]"
                    data-part="Heading 2"
                    role="heading"
                    aria-level={2}
                  >
                    <p className="font-serif leading-[36px] relative shrink-0 text-[#101214] text-[24px] whitespace-nowrap">
                      Workspace settings
                    </p>
                  </div>
                  <div className="flex flex-col h-[17px] items-start pt-[5px] relative shrink-0 w-[704px]">
                    <p className=" leading-[12px] relative shrink-0 text-[#74827c] text-[8px] whitespace-nowrap">
                      Configure the Jira project and defaults used to build
                      evidence chains.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
                  <div className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start relative rounded-[6px] shrink-0 w-full">
                    <div className="border-[#e5eae7] border-b-[1px] border-solid flex h-[59px] items-center justify-between min-h-[59px] px-[17px] py-[13px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-[169.922px]">
                        <div
                          className="flex flex-col items-start relative shrink-0 w-full"
                          data-part="Heading 3"
                          role="heading"
                          aria-level={3}
                        >
                          <p className=" leading-[15px] relative shrink-0 text-[#101214] text-[10px] whitespace-nowrap">
                            Workspace details
                          </p>
                        </div>
                        <div className="flex flex-col h-[12px] items-start pt-[3px] relative shrink-0 w-[169.922px]">
                          <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                            Shown throughout Evyplex and in exported evidence
                            packs.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start p-[17px] relative shrink-0 w-full">
                      <div className="border-[#e8ecea] border-b-[1px] border-solid flex gap-[10px] items-center pb-[16px] relative shrink-0 w-[668px]">
                        <div className="bg-[#dceae4] grid grid-cols-[_43px] grid-rows-[_43px] relative rounded-[8px] shrink-0 size-[43px]">
                          <p className="col-1 font-extrabold justify-self-center leading-[15px] relative row-1 self-center shrink-0 text-[#194b3c] text-[10px] whitespace-nowrap">
                            LP
                          </p>
                        </div>
                        <div className="flex flex-[539.266_0_0] flex-col items-start min-w-px relative">
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[12px] relative shrink-0 text-[#101214] text-[8px] whitespace-nowrap">
                              Workspace mark
                            </p>
                          </div>
                          <div className="flex flex-col h-[11px] items-start pt-[2px] relative shrink-0 w-[540px]">
                            <p className=" leading-[9px] relative shrink-0 text-[6px] text-[#82908a] whitespace-nowrap">
                              Generated from the workspace name
                            </p>
                          </div>
                        </div>
                        <div
                          className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex items-center justify-center px-[11px] py-[8px] relative rounded-[4px] shrink-0"
                          data-part="Button"
                        >
                          <p className="font-bold leading-[16.5px] relative shrink-0 text-[#101214] text-[11px] text-center whitespace-nowrap">
                            Change
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start pt-[16px] relative shrink-0 w-full">
                        <div className="gap-x-[15px] gap-y-[15px] grid grid-cols-[__326.50px_326.50px] grid-rows-[__53.50px_53.50px] relative shrink-0 w-full">
                          <div
                            className="col-1 flex flex-col gap-[6px] items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                            data-part="Label"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                                Workspace name
                              </p>
                            </div>
                            <div
                              className="bg-[white] border-[#ccd6d1] border-[1px] border-solid flex flex-col h-[37px] items-start justify-center overflow-clip px-[9px] relative rounded-[6px] shrink-0 w-full"
                              data-part="Text Input"
                            >
                              <input
                                aria-label="Lumen Pay"
                                className=" leading-[12px] relative shrink-0 text-[#354b42] text-[8px] w-full"
                                defaultValue="Lumen Pay"
                              />
                            </div>
                          </div>
                          <div
                            className="col-2 flex flex-col gap-[6px] items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                            data-part="Label"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                                Jira project
                              </p>
                            </div>
                            <div
                              className="bg-[white] border-[#ccd6d1] border-[1px] border-solid flex gap-[7px] h-[37px] items-center px-[8px] relative rounded-[6px] shrink-0 w-full"
                              data-part="Button"
                            >
                              <div className="bg-[#0c66e4] grid grid-cols-[_20px] grid-rows-[_20px] relative rounded-[3px] shrink-0 size-[20px]">
                                <p className="col-1 font-bold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[white] whitespace-nowrap">
                                  P
                                </p>
                              </div>
                              <div className="flex flex-[261.5_0_0] flex-col items-start min-w-px relative">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                  PAY · Lumen Pay
                                </p>
                              </div>
                              <div className="flex flex-col items-start relative shrink-0 size-[13px]">
                                <div className="absolute flex items-center justify-center left-0 size-[13px] top-0">
                                  <div className="flex-none rotate-90">
                                    <div
                                      className="relative size-[13px]"
                                      data-part="Icon"
                                    >
                                      <Image
                                        fill
                                        unoptimized
                                        loading="eager"
                                        alt=""
                                        className="absolute block inset-0 max-w-none size-full"
                                        src="/design/c2694519b2293d91.svg"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="col-1 flex flex-col gap-[6px] items-start justify-self-stretch relative row-2 self-stretch shrink-0"
                            data-part="Label"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                                Confluence space
                              </p>
                            </div>
                            <div
                              className="bg-[white] border-[#ccd6d1] border-[1px] border-solid flex gap-[7px] h-[37px] items-center px-[8px] relative rounded-[6px] shrink-0 w-full"
                              data-part="Button"
                            >
                              <div className="bg-[#1868db] grid grid-cols-[_20px] grid-rows-[_20px] relative rounded-[3px] shrink-0 size-[20px]">
                                <p className="col-1 font-bold justify-self-center leading-[9px] relative row-1 self-center shrink-0 text-[6px] text-[white] whitespace-nowrap">
                                  C
                                </p>
                              </div>
                              <div className="flex flex-[261.5_0_0] flex-col items-start min-w-px relative">
                                <p className="font-bold leading-[10.5px] relative shrink-0 text-[#101214] text-[7px] whitespace-nowrap">
                                  PAY Requirements
                                </p>
                              </div>
                              <div className="flex flex-col items-start relative shrink-0 size-[13px]">
                                <div className="absolute flex items-center justify-center left-0 size-[13px] top-0">
                                  <div className="flex-none rotate-90">
                                    <div
                                      className="relative size-[13px]"
                                      data-part="Icon"
                                    >
                                      <Image
                                        fill
                                        unoptimized
                                        loading="eager"
                                        alt=""
                                        className="absolute block inset-0 max-w-none size-full"
                                        src="/design/c2694519b2293d91.svg"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            className="col-2 flex flex-col gap-[6px] items-start justify-self-stretch relative row-2 self-stretch shrink-0"
                            data-part="Label"
                          >
                            <div className="flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                                Timezone
                              </p>
                            </div>
                            <div className="bg-[white] border-[#ccd6d1] border-[1px] border-solid h-[37px] overflow-clip relative rounded-[6px] shrink-0 w-full">
                              <div className="absolute flex h-[35px] items-center left-[13px] overflow-clip top-0 w-[286.5px]">
                                <p className=" leading-[normal] relative shrink-0 text-[#354b42] text-[8px] whitespace-nowrap">
                                  West Africa Time (UTC+1)
                                </p>
                              </div>
                              <div className="absolute flex h-[35px] items-center justify-center left-[305.5px] top-0 w-[20px]">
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
                  </div>
                </div>
                <div className="flex flex-col items-start py-[12px] relative shrink-0 w-full">
                  <div className="bg-[white] border-[#dcdfe4] border-[1px] border-solid flex flex-col items-start relative rounded-[6px] shrink-0 w-full">
                    <div className="border-[#e5eae7] border-b-[1px] border-solid flex h-[59px] items-center justify-between min-h-[59px] px-[17px] py-[13px] relative shrink-0 w-full">
                      <div className="flex flex-col items-start relative shrink-0 w-[165.125px]">
                        <div
                          className="flex flex-col items-start relative shrink-0 w-full"
                          data-part="Heading 3"
                          role="heading"
                          aria-level={3}
                        >
                          <p className=" leading-[15px] relative shrink-0 text-[#101214] text-[10px] whitespace-nowrap">
                            Production definition
                          </p>
                        </div>
                        <div className="flex flex-col h-[12px] items-start pt-[3px] relative shrink-0 w-[165.125px]">
                          <p className=" leading-[9px] relative shrink-0 text-[#7c8984] text-[6px] whitespace-nowrap">
                            Identify which deployments count as production
                            changes.
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#e9f2ff] flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[4px] shrink-0">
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
                            src="/design/afc4ff56a5efa81b.svg"
                          />
                        </div>
                        <p className="font-bold leading-[9px] relative shrink-0 text-[#1868db] text-[6px] whitespace-nowrap">
                          Matched
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start p-[17px] relative shrink-0 w-full">
                      <div className="gap-x-[15px] gap-y-[15px] grid grid-cols-[__326.50px_326.50px] grid-rows-[_67px] relative shrink-0 w-full">
                        <div
                          className="col-1 flex flex-col gap-[6px] items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                          data-part="Label"
                        >
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                              Production environment
                            </p>
                          </div>
                          <div
                            className="bg-[white] border-[#ccd6d1] border-[1px] border-solid flex flex-col h-[37px] items-start justify-center overflow-clip px-[9px] relative rounded-[6px] shrink-0 w-full"
                            data-part="Text Input"
                          >
                            <input
                              aria-label="Production"
                              className=" leading-[12px] relative shrink-0 text-[#354b42] text-[8px] w-full"
                              defaultValue="Production"
                            />
                          </div>
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] whitespace-nowrap">
                              Matched to 16 Bitbucket deployment records.
                            </p>
                          </div>
                        </div>
                        <div
                          className="col-2 flex flex-col gap-[6px] items-start justify-self-stretch relative row-1 self-stretch shrink-0"
                          data-part="Label"
                        >
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className="font-bold leading-[10.5px] relative shrink-0 text-[#3e534a] text-[7px] whitespace-nowrap">
                              Release field
                            </p>
                          </div>
                          <div className="bg-[white] border-[#ccd6d1] border-[1px] border-solid h-[37px] overflow-clip relative rounded-[6px] shrink-0 w-full">
                            <div className="absolute flex h-[35px] items-center left-[13px] overflow-clip top-0 w-[286.5px]">
                              <p className=" leading-[normal] relative shrink-0 text-[#354b42] text-[8px] whitespace-nowrap">
                                Fix version
                              </p>
                            </div>
                            <div className="absolute flex h-[35px] items-center justify-center left-[305.5px] top-0 w-[20px]">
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
                          <div className="flex flex-col items-start relative shrink-0 w-full">
                            <p className=" leading-[7.5px] relative shrink-0 text-[#84918c] text-[5px] whitespace-nowrap">
                              Used to group Jira work items into releases.
                            </p>
                          </div>
                        </div>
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
