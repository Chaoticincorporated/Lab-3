//import { useState } from "react";
//i

export default function ColorBox({colors}) {

    return <div className="colorBoxesContainer">
        {colors.map((colors, index) => 
            (<div 
                className="colorBox" 
                key={index} 
                style={{backgroundColor: colors}}
                //onClick={() => }
                >
                </div>)
        )}
    </div>
}