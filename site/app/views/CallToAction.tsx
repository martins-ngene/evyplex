import Image from "next/image";
import Link from "next/link";
export default function CallToAction() {
  return (
    <div className="landing-end relative size-full" data-part="Section">
      <div className="orbit absolute bg-[#ffffff00] border-[#dfc0ee] border-[1px] border-solid left-[324px] rounded-[300px] shadow-[0px_0px_0px_65px_#f1dff7,0px_0px_0px_66px_#dfc0ee,0px_0px_0px_130px_#f6eafa,0px_0px_0px_131px_#dfc0ee] size-[600px] top-[-335px]" />
      <div className="absolute bg-[#af59e0] grid grid-cols-[_38px] grid-rows-[_38px] left-[605px] rounded-[19px] size-[38px] top-[85px]">
        <div
          className="col-1 justify-self-center relative row-1 self-center shrink-0 size-[22px]"
          data-part="Icon"
        >
          <Image
            fill
            unoptimized
            loading="eager"
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src="/design/e51536c44433cd63.svg"
          />
        </div>
      </div>
      <div
        role="heading"
        aria-level={2}
        className="-translate-x-1/2 absolute font-bold font-[700] leading-[0] left-[630.86px] landing-ink text-[56.16px] text-center top-[141px] tracking-[-2px] whitespace-nowrap"
      >
        <p className="font-bold leading-[57.283px] mb-0 tracking-[-2px]">
          Make every release
        </p>
        <p className="font-bold leading-[57.283px] landing-purple tracking-[-2px]">
          ready to prove.
        </p>
      </div>
      <p className="-translate-x-1/2 absolute  leading-[15px] left-[618px] landing-muted text-[12px] text-center top-[268.53px] whitespace-nowrap">
        Build your first evidence chain in minutes.
      </p>
      <div className="absolute flex gap-[9px] h-[48px] items-start left-[437.3px] top-[308.53px]">
        <Link
          className="bg-[#1868db] flex gap-[9px] h-full items-center justify-center min-h-[48px] px-[22px] relative rounded-[4px] shrink-0"
          href="/framework"
        >
          <p className="font-bold leading-[19.5px] relative shrink-0 text-[14px] text-[white] text-center whitespace-nowrap">
            Get started with Evyplex
          </p>
          <div className="relative shrink-0 size-[16px]" data-part="Icon">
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
        <Link
          className="border-[1px] landing-border border-solid flex gap-[9px] h-full items-center justify-center min-h-[48px] px-[22px] relative rounded-[4px] shrink-0"
          href="/dashboard"
        >
          <p className="font-bold leading-[19.5px] relative shrink-0 landing-ink text-[14px] text-center whitespace-nowrap">
            View the demo
          </p>
        </Link>
      </div>
    </div>
  );
}
