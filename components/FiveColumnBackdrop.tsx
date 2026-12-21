export default function FiveColumnBackdrop() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 grid w-full grid-cols-5 gap-2"
        >
            <div className="w-full bg-[#f7ece8]/70" />
            <div className="w-full bg-[#f7ece8]/70" />
            <div className="w-full bg-[#f7ece8]/70" />
            <div className="w-full bg-[#f7ece8]/70" />
            <div className="w-full bg-[#f7ece8]/70" />
        </div>
    );
}
