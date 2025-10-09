import ColorBox from "./ColorBox";
//import { useState } from "react";

export default function ColorBoxesContainer(props) {
    //const {btnToggle, setBtnToggle} = useState(true);
    const colorArray = props.colors;
    function randomColor()
    {
        return colorArray[Math.floor(Math.random()*colorArray.length)];
    }
    return (
        //<div>
            <div className="colorBoxesContainer">
            {colorArray.map((index) => (   
                    <ColorBox
                    key={index}
                    color={randomColor()}
                    colors={colorArray}
                    
                    //singleColor={color}
                    //colorsType={btnToggle}
                    />
                ))}
        </div>
        
        
    );
}
/*
        <div>
            <button onClick={() => setBtnToggle(true)}>Random</button>
            <button onClick={() => setBtnToggle(false)}>Harmonized</button>
        </div>
    </div>
*/