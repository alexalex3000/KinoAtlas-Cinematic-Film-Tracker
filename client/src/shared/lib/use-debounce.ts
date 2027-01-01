import {useEffect, useState} from "react";

export function useDebounce(value: string, time: number = 400){
    const [targetValue, setTargetValue] = useState(value)

    useEffect(() => {
        const timer= setTimeout(() => {
            setTargetValue(value)
        }, time)

        return () => clearTimeout(timer)
    }, [value, time]);

    return targetValue
}