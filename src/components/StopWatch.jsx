import { useState, useRef } from 'react'
import { VscDebugPause, VscDebugRestart, VscDebugStart } from 'react-icons/vsc'

const StopWatch = () => {
    const [count, setCount] = useState(0)
    const timerRef = useRef(null)

    const startStopWatch = ()=>{
        if(timerRef.current) return

        timerRef.current = setInterval(()=>{
            setCount(prev=>prev+1)
        }, 1000)
    }

    const pauseStopWatch = ()=>{
        if(!timerRef.current) return 

        clearInterval(timerRef.current)

        timerRef.current = null
    }

    const resetStopWatch = ()=>{
        pauseStopWatch()
        setCount(0)
    }

    return (
        <div
            className='h-fit space-y-10 text-white absolute top-1/2 -translate-y-3/4 left-1/2 -translate-x-1/2 bg-[#071952]/90 p-4 sm:p-20 pt-10 rounded-2xl z-10'
        >
            <h1
                className='font-bold text-3xl text-center'
            >STOP WATCH</h1>

            <div
                className='p-8 rounded-lg flex flex-col gap-10 justify-center items-center bg-[#294291]/95 px-10'
            >
                <p
                    className='text-3xl font-semibold'
                >{count}</p>

                <div
                    className='flex justify-between items-center w-full gap-12 sm:gap-16'
                >
                    <button
                        className='text2xl font-medium px-3 py-2 flex justify-center items-center border-0 outline-0 rounded-md cursor-pointer active:scale-95'
                        onClick={startStopWatch}
                        style={{
                            background:'radial-gradient(circle 80px at 90% -50%, #071952, #97feed', 
                            boxShadow: '-2px -1px 10px #0b666a, 4px 4px 8px #97feed, inset 0 0 10px #35a29f'
                        }}
                    >
                        <VscDebugStart />

                    </button>

                    <button
                        className='text2xl font-medium px-3 py-2 flex justify-center items-center border-0 outline-0 rounded-md cursor-pointer active:scale-95'
                        onClick={pauseStopWatch}
                        style={{
                            background:'radial-gradient(circle 80px at 90% -50%, #071952, #97feed', 
                            boxShadow: '-2px -1px 10px #0b666a, 4px 4px 8px #97feed, inset 0 0 10px #35a29f'
                        }}
                    >
                        <VscDebugPause />

                    </button>

                    <button
                        className='text2xl font-medium px-3 py-2 flex justify-center items-center border-0 outline-0 rounded-md cursor-pointer active:scale-95'
                        onClick={resetStopWatch}

                        style={{
                            background:'radial-gradient(circle 80px at 90% -50%, #071952, #97feed', 
                            boxShadow: '-2px -1px 10px #0b666a, 4px 4px 8px #97feed, inset 0 0 10px #35a29f'
                        }}
                    >
                        <VscDebugRestart />
                    </button>
                </div>

            </div>

        </div>
    )
}

export default StopWatch
