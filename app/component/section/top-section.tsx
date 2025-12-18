import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
const TopSection = () => {
    return (
        <nav className="w-full h-16.25 flex items-center justify-between border-b">
            {/* logo */}
            <span className="flex items-center gap-1.5 font-sans text-[20px]">
                Wayday.
            </span>
            {/* search bar */}
            <InputGroup className="w-[30%]">
                <InputGroupInput placeholder="Jakarta" />
                <InputGroupAddon align={"inline-end"}>
                    <Search />
                </InputGroupAddon>
            </InputGroup>
        </nav>
    );
};

export default TopSection;
