import ColorBox from "./ColorBox";
//import { useState } from "react";

export default function ColorBoxesContainer({ colors }) {
    //const {btnToggle, setBtnToggle} = useState(true);
    return (
        //<div>
            <div className="colorBoxesContainer">
            {colors.map((color,index) => (   
                    <ColorBox
                    colors={colors}
                    key={index}
                    singleColor={color}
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