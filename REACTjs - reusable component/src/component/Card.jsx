import React from "react";

function Card() {
    return (
        <div className="w-full h-screen bg-zinc-700">
            <div className="w-60 bg-zinc-300 absolute left-1/2 top-1/2 -translate-x-[50%] -translate-y-[50%] rounded-md overflow-hidden">
                <div className="w-full h-40 overflow-hidden  bg-zinc-500">
                    <img className="w-full h-full object-cover bg-bottom" src="https://plus.unsplash.com/premium_photo-1683936164558-7061805e86d0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHRlY2glMjBzaG9wcGluZ3xlbnwwfHwwfHx8MA%3D%3D" alt="" />
                </div>
                <div className="w-full px-4 py-4">
                    <h1 className="font-semibold text-lg">Amazon Basics</h1>
                    <p className="text-sm mt-3 ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus suscipit repellat itaque?</p>
                </div>
            </div>
        </div>
    );
}

export default Card;    