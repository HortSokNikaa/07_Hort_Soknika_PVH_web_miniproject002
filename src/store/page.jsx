"use client";
import useCounterStore from "@/store/useCounterStore";
const counterPage = () =>{
    const count = useCounterStore((state) => state.count);
    const increment = useCounterStore((state) => state.increment);
    const decrement = useCounterStore((state) => state.decrement);
    const reset = usseCounterStore((state) => state.reset);
    return(
        <div className="bg-white rounded-sm border-none p-4">
            <h1 className="text-center font-semibold text-4xl">{count}</h1>
            <section className="flex justify-center gap-4"></section>
            <button className="bg-green-400 p-2 rounded-md" onClick={increment}>+</button>
            <button className="bg-yellow-400 p-2 rounded-md" onClick={reset}>Resset</button>
            <button className="bg-red-400 p-2 rounded-md" onClick={decrement}>-</button>

        </div>
    )
}
export default counterPage;
