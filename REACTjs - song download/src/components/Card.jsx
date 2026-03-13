import React from "react";

function Card(){

    const data=[
        {image:'https://i.ytimg.com/vi/kMZxSL0e40A/maxresdefault.jpg',name:"Akhiyaan Gulaab",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus suscipit repellat itaque?"},
        {image:'https://i.ytimg.com/vi/vx-ilCUeOJo/maxresdefault.jpg',name:"Titli",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus suscipit repellat itaque?"},
        {image:'https://t2.genius.com/unsafe/425x425/https%3A%2F%2Fimages.genius.com%2Fa8fa887c3dbf1ff67858bf823859412b.1000x1000x1.png',name:"Nadaniyyan",description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus suscipit repellat itaque?"}
    ]

    const clickdownload=() =>{alert("Downloading...");}

    return(
        <div className="w-full h-screen bg-zinc-600 flex justify-center gap-10 items-center">
            {data.map((item,index)=>(
                <div key={index} className="w-52  bg-zinc-100 overflow-hidden rounded-md">
                <img className="w-full h-32 object-cover" src={item.image} alt="" />
                <h3 className="text-xl px-2  font-semibold mt-2">{item.name}</h3>
                <p className="text-xs px-2 mt-3">{item.description}</p>
                <button onClick={clickdownload} className="px-3 mb-2 ml-2 py-1 bg-blue-500 mt-2 rounded text-sm  text-zinc-200">Download Now</button>
            </div>
            ))}
        </div>
    )
}
export default Card;    