import React from "react";
import { Cloud } from "lucide-react";
import { SubDitailInfo } from "../sm-component/sub-information-ditail";

const MainSection = () => {
    return (
        <section className="w-full h-96 border p-5 flex items-center gap-16 overflow-hidden">
            <div id="left-information" className="flex flex-col flex-1 gap-6">
                {/* left-main-information */}
                <div className="Head-information leading-20">
                    <p className="text-[6rem] font-sans font-thin">30°</p>
                    <p className="text-[1.5rem] font-thin font-sans">
                        Tunder storm
                    </p>
                </div>
                {/* left-sub-information */}
                <div className="flex gap-16">
                    <SubDitailInfo
                        data="120%"
                        iconVariant="umbrella"
                        label="entah"
                    />
                    <SubDitailInfo
                        data="Kmph./km"
                        iconVariant="umbrella"
                        label="entah"
                    />
                </div>
            </div>
            <div id="center-icon" className="shrink-0">
                <Cloud strokeWidth={0.3} size={370} />
            </div>
            <div id="right-information" className="flex flex-1 border">
                ini kanan
            </div>
        </section>
    );
};

export default MainSection;
