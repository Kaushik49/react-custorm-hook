import {useEffect, useState} from "react";

export function useDebounce(value, timeout){
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        setTimeout(()=>{
            setDebouncedValue(value);
        }, timeout);
    }, [value]);
    return debouncedValue;
}