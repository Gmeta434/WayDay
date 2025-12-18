import React from "react";
import TopSection from "./component/section/top-section";
import MainSection from "./component/section/main-section";

const Home = () => {
    return (
        <main className="px-8 pt-2.5 flex flex-col justify-center gap-5">
            <TopSection />
            <MainSection />
        </main>
    );
};

export default Home;
