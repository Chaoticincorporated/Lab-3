import { useState } from "react";

const getRandomColor = (colors) =>
{
    return colors[Math.floor(Math.random()*colors.length)];
};

export default function ColorBox({colors/*, colorsType, singleColor*/}) {
    const {color, setColor} = useState(getRandomColor(colors));
    return (
        <div 
                className="colorBox" 
                style={{backgroundColor: color}}
                onClick={() => setColor(getRandomColor(colors))}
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