import { useState } from "react";



export default function ColorBox(props/*, colorsType, singleColor*/) {
    const getRandomColor = () =>
    {
        return props.colors[Math.floor(Math.random()*props.colors.length)];
    };
    const [color, setColor] = useState(props.colors);
    
    return (
        <div 
                className="colorBox" 
                onClick={() => setColor(getRandomColor)}
                style={{backgroundColor: color}}
                >
            </div>
        );
}

/*
if (colorsType) {
        
    }else {
        return(
            <div 
                className="colorBox" 
                style={{backgroundColor: singleColor}}
                >
            </div>
        )
    }
*/