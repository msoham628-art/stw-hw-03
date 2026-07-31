let cart=["vegetables","medicines","snacks"];

export function addItem(item){
    cart.push(item);
    return cart;
}
export function removeItem(itemName){
    cart = cart.filter(item => item !== itemName);
    return cart;
}
export default function calculateCart(){
    return cart.length;
}
