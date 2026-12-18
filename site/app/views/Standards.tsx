export default function Standards() {
  return (
    <div
      className="flex flex-col items-start px-[32px] py-[48px] relative size-full"
      data-part="Section"
    >
      <div className="flex flex-col items-center relative shrink-0 w-full">
        <p className=" leading-[12px] relative shrink-0 landing-muted text-[10px] text-center tracking-[0.96px] uppercase whitespace-nowrap">
          Evidence for the standards your team already works with
        </p>
      </div>
      <div className="flex gap-[57px] h-[50px] items-center justify-center pt-[21px] relative shrink-0 w-[1184px]">
        <div className="flex gap-[8px] items-center relative shrink-0">
          <div className="border-[1px] landing-border border-solid grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[14.5px] shrink-0 size-[29px]">
            <p className="col-1  font-bold font-[700] justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[7px] landing-muted text-center whitespace-nowrap">
              SOC 2
            </p>
          </div>
          <p className="font-serif leading-[21px] relative shrink-0 landing-muted text-[15px] text-center whitespace-nowrap">
            SOC 2
          </p>
        </div>
        <div className="flex gap-[8px] items-center relative shrink-0">
          <div className="border-[1px] landing-border border-solid grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[14.5px] shrink-0 size-[29px]">
            <p className="col-1  font-bold font-[700] justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[7px] landing-muted text-center whitespace-nowrap">
              ISO
            </p>
          </div>
          <p className="font-serif leading-[21px] relative shrink-0 landing-muted text-[15px] text-center whitespace-nowrap">
            ISO 27001
          </p>
        </div>
        <div className="flex gap-[8px] items-center relative shrink-0">
          <div className="border-[1px] landing-border border-solid grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[14.5px] shrink-0 size-[29px]">
            <p className="col-1  font-bold font-[700] justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[7px] landing-muted text-center whitespace-nowrap">
              PCI
            </p>
          </div>
          <p className="font-serif leading-[21px] relative shrink-0 landing-muted text-[15px] text-center whitespace-nowrap">
            PCI DSS
          </p>
        </div>
        <div className="flex gap-[8px] items-center relative shrink-0">
          <div className="border-[1px] landing-border border-solid grid grid-cols-[_27px] grid-rows-[_27px] relative rounded-[14.5px] shrink-0 size-[29px]">
            <p className="col-1  font-bold font-[700] justify-self-center leading-[10.5px] relative row-1 self-center shrink-0 text-[7px] landing-muted text-center whitespace-nowrap">
              IEC
            </p>
          </div>
          <p className="font-serif leading-[21px] relative shrink-0 landing-muted text-[15px] text-center whitespace-nowrap">
            IEC 62304
          </p>
        </div>
      </div>
    </div>
  );
}
