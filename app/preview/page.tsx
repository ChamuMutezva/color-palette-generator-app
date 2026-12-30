import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Header from "@/components/header";

function Page() {
    return (
        <div className="relative mx-auto min-h-dvh w-full overflow-hidden bg-[#faf7f5]">
            <FiveColumnBackdrop />
            <div className="relative z-10 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                <Header />
            </div>
        </div>
    );
}

export default Page;
