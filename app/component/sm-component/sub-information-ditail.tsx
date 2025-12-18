import React from "react";
import { Wind, Umbrella, CircleQuestionMark } from "lucide-react";
type SubDitailInfoProps = {
    iconVariant: string;
    label: string;
    data: string;
};

export const SubDitailInfo = ({
    data,
    iconVariant,
    label,
}: SubDitailInfoProps) => {
    return (
        <div className="flex flex-col leading-7">
            <span className="flex items-center gap-1.5">
                {iconVariant === "wind" ? (
                    <Wind size={20} strokeWidth={2} color="white" />
                ) : iconVariant === "umbrella" ? (
                    <Umbrella size={20} strokeWidth={2} color="white" />
                ) : (
                    <CircleQuestionMark
                        size={20}
                        strokeWidth={2}
                        color="primary"
                    />
                )}
                <p className="font-sans">{label}</p>
            </span>
            <p className="text-primary font-thin text-[1.6rem]">{data}</p>
        </div>
    );
};
