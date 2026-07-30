export function capitalize(word){
    return	word[0].toUpperCase() + word.slice(1);
}
export function isEven(n){
    return n%2 === 0;
}
export function celciustoFahrenheit(c){
    return (c*9/5)+32;
}
export function formatPrice(paise){
    return (paise*100)/100;
}