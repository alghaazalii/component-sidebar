import React from "react";
import CardProfile from "./cardprofile";

function SideBar() {
    return (
        <div className="w-[300px] h-[500px] bg-white rounded-2xl">
            <CardProfile></CardProfile>
            <div className="p-5 border-t border-gray-400">
                <div className="flex gap-5 items-center">
                    <img src="/public/icon-home.png" alt="icon home" width={25} height={25} />
                    <p>Home</p>
                </div>
                <div className="flex gap-5 items-center">
                    <img src="/public/icon-topics.png" alt="icon topics" width={25} height={25} />
                    <p>Topics</p>
                </div>
            </div>
        </div>
    )
}

export default SideBar