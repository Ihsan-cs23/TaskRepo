import React from 'react'

const Map = () => {
    // const data = [
    //     "React",
    //     "Angular",
    //     "Vue",
    //     "Svelte",
    //     'Ember',
    //     'Backbone',
    //     'Preact',]

    const Phones = [
        { key: 1, name: "iPhone 17 Pro", Image: "https://m.media-amazon.com/images/I/618vU2qKXQL._AC_UY327_FMwebp_QL65_.jpg", price: 999 },
        { key: 2, name: "Samsung Galaxy S21", Image: "https://m.media-amazon.com/images/I/71w0ku3JQbL._AC_UY327_FMwebp_QL65_.jpg", price: 799 },
        { key: 3, name: "Google Pixel 6", Image: "https://m.media-amazon.com/images/I/71OG+cRsCZL._AC_UY327_FMwebp_QL65_.jpg", price: 599 },
        { key: 4, name: "OnePlus 9 Pro", Image: "https://m.media-amazon.com/images/I/71w0ku3JQbL._AC_UY327_FMwebp_QL65_.jpg", price: 969 },
        { key: 5, name: "Xiaomi Mi 11", Image: "https://m.media-amazon.com/images/I/71w0ku3JQbL._AC_UY327_FMwebp_QL65_.jpg", price: 749 },
    ]
    return (
        <>
            {
                Phones.map((phone) => (
                    <div key={phone.key}>
                        <h2>{phone.name}</h2>
                        <img src={phone.Image} alt={phone.name} />
                        <p>Price: ${phone.price.toFixed(2)}</p>
                    </div>
                ))

            }
        </>
    )
}

export default Map
