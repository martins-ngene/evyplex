import Link from "next/link";
export default function Footer() {
  return (
    <div className="bg-[#101214] flex flex-col items-start pb-[19px] pt-[58px] px-[36px] relative size-full">
      <div className="gap-x-[100px] gap-y-[100px] grid grid-cols-[__563.61px_512.39px] grid-rows-[_111.28px] pb-[45px] relative shrink-0 w-full">
        <div className="col-1 flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
          <Link
            className="flex gap-[10px] items-center relative shrink-0 w-full"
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
              <p className="font-bold leading-[28.5px] relative shrink-0 text-white text-[20px] tracking-[-0.57px] whitespace-nowrap">
                Evyplex
              </p>
            </div>
          </Link>
          <div className="flex flex-col items-start pt-[16px] relative shrink-0">
            <p className=" leading-[14.4px] relative shrink-0 text-[11px] text-[#839a92] w-[298px]">
              Audit-ready evidence for every change, from requirement to
              release.
            </p>
          </div>
          <div className="h-[38px] relative shrink-0 w-full">
            <div className="absolute border-[1px] border-[#365249] border-solid h-[21px] left-0 rounded-[4px] top-[17px] w-[114px]">
              <p className="absolute  leading-[9px] left-[7px] text-[8px] text-[#9db7ae] top-[5px] tracking-[0.6px] uppercase whitespace-nowrap">
                Runs on Atlassian
              </p>
            </div>
          </div>
        </div>
        <div className="col-2 grid grid-cols-[___170.80px_170.80px_170.80px] grid-rows-[_111.28px] justify-self-stretch relative row-1 self-stretch shrink-0">
          <div className="col-1 flex flex-col gap-[9px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <div className="flex flex-col h-[16px] items-start pb-[4px] relative shrink-0 w-[170.797px]">
              <p className="font-bold leading-[14px] relative shrink-0 text-[#dce7e3] text-[11px] tracking-[0.8px] uppercase whitespace-nowrap">
                Product
              </p>
            </div>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#hero"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Overview
              </p>
            </Link>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#chain"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                How it works
              </p>
            </Link>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#frameworks"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Frameworks
              </p>
            </Link>
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Link"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Marketplace
              </p>
            </div>
          </div>
          <div className="col-2 flex flex-col gap-[9px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <div className="flex flex-col h-[16px] items-start pb-[4px] relative shrink-0 w-[170.797px]">
              <p className="font-bold leading-[14px] relative shrink-0 text-[#dce7e3] text-[11px] tracking-[0.8px] uppercase whitespace-nowrap">
                Resources
              </p>
            </div>
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Link"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Documentation
              </p>
            </div>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#security"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Security
              </p>
            </Link>
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Link"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Support
              </p>
            </div>
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Link"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Status
              </p>
            </div>
          </div>
          <div className="col-3 flex flex-col gap-[9px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
            <div className="flex flex-col h-[16px] items-start pb-[4px] relative shrink-0 w-[170.797px]">
              <p className="font-bold leading-[14px] relative shrink-0 text-[#dce7e3] text-[11px] tracking-[0.8px] uppercase whitespace-nowrap">
                Legal
              </p>
            </div>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#security"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Privacy
              </p>
            </Link>
            <div
              className="flex flex-col items-start relative shrink-0 w-full"
              data-part="Link"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Terms
              </p>
            </div>
            <Link
              className="flex flex-col items-start relative shrink-0 w-full"
              href="/#frameworks"
            >
              <p className="font-semibold leading-[14px] relative shrink-0 text-[#829990] text-[11px] whitespace-nowrap">
                Disclaimer
              </p>
            </Link>
          </div>
        </div>
      </div>
      <div className="border-[#28453d] border-solid border-t-[1px] flex h-[29.5px] items-start justify-between pt-[18px] relative shrink-0 w-full">
        <div className="flex flex-col h-full items-start relative shrink-0">
          <p className=" leading-[10.5px] relative shrink-0 text-[9px] text-[#647d74] whitespace-nowrap">
            © 2026 Evyplex. All rights reserved.
          </p>
        </div>
        <div className="flex flex-col h-full items-start relative shrink-0">
          <p className=" leading-[10.5px] relative shrink-0 text-[9px] text-[#647d74] whitespace-nowrap">
            Evyplex provides evidence-gathering tools, not compliance
            certification.
          </p>
        </div>
      </div>
    </div>
  );
}
