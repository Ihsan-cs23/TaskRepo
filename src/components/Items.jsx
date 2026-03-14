import React from 'react'

const Items = () => {
    const CNIC = true;
    const gmail = false;
    return (
        <>

            {CNIC && <h1> you can open your bank account</h1>}
            {gmail && <h1>You can create a youtube channel</h1>}


            {/* {
                (age >= 18) ? (<><h1>You can drive</h1></>) : (<><h1> You can not drive</h1></>)
            } */}



        </>
    )
}

export default Items
