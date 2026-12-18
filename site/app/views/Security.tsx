import Image from "next/image";
export default function Security() {
  return (
    <div className="bg-[#0e1624] relative size-full" data-part="Section">
      <div className="orbit absolute bg-[#ffffff00] border-[#394257] border-[1px] border-solid left-[-210px] rounded-[280px] shadow-[0px_0px_0px_70px_#131d2d,0px_0px_0px_71px_#394257] size-[560px] top-[-50px]" />
      <div className="absolute flex gap-[15px] items-center justify-center left-[139px] top-[200.16px] w-[297.5px]">
        <div className="border-[#669df1] border-[1px] border-solid grid grid-cols-[_88px] grid-rows-[_88px] relative rounded-[45px] shrink-0 size-[90px]">
          <div
            aria-hidden
            className="absolute bg-[#0e1624] inset-0 pointer-events-none rounded-[45px]"
          />
          <div
            className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[35px]"
            data-part="Icon"
          >
            <Image
              fill
              unoptimized
              loading="eager"
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src="/design/d17bcc373a5c8d06.svg"
            />
          </div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0px_0px_#24483e]" />
        </div>
        <div className="flex flex-col items-start relative shrink-0">
          <div className="font-serif leading-[0] relative shrink-0 text-[#b6cec5] text-[11px] tracking-[0.88px] whitespace-nowrap">
            <p className="leading-[16.5px] mb-0">RUNS ON</p>
            <p className="leading-[16.5px]">ATLASSIAN</p>
          </div>
        </div>
      </div>
      <div className="absolute flex flex-col h-[300.313px] items-start left-[556.5px] top-[95px] w-[552.5px]">
        <div className="flex gap-[9px] h-[12px] items-center relative shrink-0 w-full">
          <div className="border-[#88b8a7] border-solid border-t-[1px] h-px relative shrink-0 w-[23px]" />
          <p className="font-extrabold leading-[12px] relative shrink-0 text-[#88b8a7] text-[8px] tracking-[0.8px] uppercase whitespace-nowrap">
            Trust by architecture
          </p>
        </div>
        <div
          className="flex flex-col h-[130px] items-start pt-[22px] relative shrink-0 w-[552.5px]"
          data-part="Heading 2"
          role="heading"
          aria-level={2}
        >
          <div className="font-bold leading-[0] relative shrink-0 text-[49.92px] text-[white] tracking-[-1.9968px] whitespace-nowrap">
            <p className="leading-[53.914px] mb-0">Your evidence stays</p>
            <p className="leading-[53.914px]">where your work lives.</p>
          </div>
        </div>
        <div className="flex flex-col items-start pt-[18px] relative shrink-0 w-full">
          <p className=" leading-[19.25px] relative shrink-0 text-[#9cafaa] text-[11px] w-[552.5px]">
            Evyplex runs on Atlassian Forge. Your audit evidence is processed
            and stored within Atlassian’s platform—without introducing another
            external data silo.
          </p>
        </div>
        <div className="flex flex-col items-start pt-[23px] relative shrink-0 w-full">
          <div className="gap-x-[25px] gap-y-[10px] grid grid-cols-[__263.75px_263.75px] grid-rows-[__14px_14px] relative shrink-0 w-full">
            <div className="col-1 flex gap-[7px] items-center justify-self-stretch relative row-1 self-stretch shrink-0">
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/98ef26a90d35a823.svg"
                />
              </div>
              <p className=" leading-[12px] relative shrink-0 text-[#c0d1cb] text-[8px] whitespace-nowrap">
                No external database
              </p>
            </div>
            <div className="col-2 flex gap-[7px] items-center justify-self-stretch relative row-1 self-stretch shrink-0">
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/98ef26a90d35a823.svg"
                />
              </div>
              <p className=" leading-[12px] relative shrink-0 text-[#c0d1cb] text-[8px] whitespace-nowrap">
                User-level permissions respected
              </p>
            </div>
            <div className="col-1 flex gap-[7px] items-center justify-self-stretch relative row-2 self-stretch shrink-0">
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/98ef26a90d35a823.svg"
                />
              </div>
              <p className=" leading-[12px] relative shrink-0 text-[#c0d1cb] text-[8px] whitespace-nowrap">
                Read-only development data
              </p>
            </div>
            <div className="col-2 flex gap-[7px] items-center justify-self-stretch relative row-2 self-stretch shrink-0">
              <div className="relative shrink-0 size-[14px]" data-part="Icon">
                <Image
                  fill
                  unoptimized
                  loading="eager"
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src="/design/98ef26a90d35a823.svg"
                />
              </div>
              <p className=" leading-[12px] relative shrink-0 text-[#c0d1cb] text-[8px] whitespace-nowrap">
                Source-linked evidence
              </p>
            </div>
          </div>
        </div>
        <div className="h-[41px] relative shrink-0 w-full">
          <div
            className="absolute flex gap-[6px] items-center left-0 top-[25px]"
            tabIndex={0}
            role="button"
            data-action="security"
          >
            <p className="font-bold leading-[12px] relative shrink-0 text-[#1868db] text-[8px] whitespace-nowrap">
              Read our security overview
            </p>
            <div className="relative shrink-0 size-[14px]" data-part="Icon">
              <Image
                fill
                unoptimized
                loading="eager"
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src="/design/26e1b9e6f278bce5.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
