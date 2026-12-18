import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import Link from "next/link";
export default function Header() {
  return (
    <div className="border-[#00000000] border-b-[1px] border-solid flex items-center justify-between px-[32px] relative size-full">
      <Link className="flex gap-[10px] items-center relative shrink-0" href="/">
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
          <p className="font-bold leading-[28.5px] relative shrink-0 landing-ink text-[20px] tracking-[-0.57px] whitespace-nowrap">
            Evyplex
          </p>
        </div>
      </Link>
      <div
        className="flex gap-[32px] items-center pl-[80px] relative shrink-0"
        data-part="Navigation"
      >
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#features"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Product
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#chain"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            How it works
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#security"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Security
          </p>
        </Link>
        <Link
          className="flex flex-col h-full items-start relative shrink-0"
          href="/#frameworks"
        >
          <p className="font-medium leading-[16.5px] relative shrink-0 landing-ink text-[13px] whitespace-nowrap">
            Frameworks
          </p>
        </Link>
      </div>
      <div className="flex gap-[7px] items-center relative shrink-0">
        <ThemeToggle />
        <Link
          className="flex flex-col h-[36px] items-center justify-center px-[14px] relative rounded-[6px] shrink-0"
          href="/dashboard"
        >
          <p className="font-bold leading-[15px] relative shrink-0 landing-ink text-[12px] text-center whitespace-nowrap">
            View demo
          </p>
        </Link>
        <Link
          className="bg-[#1868db] flex gap-[7px] h-[36px] items-center px-[14px] relative rounded-[4px] shrink-0"
          href="/framework"
        >
          <p className="font-bold leading-[15px] relative shrink-0 text-[white] text-[12px] text-center whitespace-nowrap">
            Get started
          </p>
          <div className="relative shrink-0 size-[14px]" data-part="Icon">
            <Image
              fill
              unoptimized
              loading="eager"
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src="/design/9ea9992bd952424d.svg"
            />
          </div>
        </Link>
      </div>
    </div>
  );
}
