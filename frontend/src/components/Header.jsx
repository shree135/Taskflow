import { useRef } from "react"

export default function Header({date,setDate}){

    const dateRef = useRef(null)

    return(
        <header>
            <div className="flex justify-between">
            <h1 className="font-bold text-3xl text-blue-900">Taskflow</h1>
            <div>
                <button
                        type="button"
                        onClick={() => dateRef.current.showPicker()}
                        className="cursor-pointer"
                        aria-label="Pick a date"
                    >
                    📅
                </button>

                <input
                    ref={dateRef}
                    value={date}
                    type="date"
                    onChange={(e) => setDate(e.target.value)}
                    className="absolute w-0 h-0 opacity-0"
                />
                        
            </div>
            </div>
            <p className="text-md text-blue-700"> Small steps, big progress</p>
            {date!=="" && (
                <button
                className="bg-white rounded-lg px-3 py-1 mt-2"
                onClick={() => setDate("")}>
                    ✕ Clear date
                </button>
            )}
        </header>
    )
}