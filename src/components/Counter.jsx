import {useState} from "react";

export default function Counter() {


    return (
        <div className={'flex center justify-center gap-2.5 bg-black h-screen'}>
            
            <button className={'bg-amber-400 w-100 h-100 text-3xl'}>
                +
            </button>
            <div className={'text-3xl z-10 bg-red-400 text-white w-100 h-100 flex  justify-center items-center'}>
                {
                    0
                }
            </div>
            <button className={'bg-amber-300 w-100 h-100 text-3xl'}>
                -
            </button>
        </div>

    )
}