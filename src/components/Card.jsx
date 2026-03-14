
import ProductCard from "./ProductCard";


function Card() {
    return (
        <div>

            <ProductCard
                name="Burger"
                price="10.99"
                description="Juicy beef burger with cheese and lettuce"
            />

            <ProductCard
                name="Pizza"
                price="15.99"
                description="Classic pizza with mozzarella and toppings"
            />

            <ProductCard
                name="Sandwich"
                price="8.99"
                description="Fresh sandwich with vegetables"
            />

        </div>
    );
}

export default Card;