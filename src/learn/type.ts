import {Rectangle , Circle , Square }from './shape';
import { printShape } from './shape';
// Ajoutez les annotations de types pour les variables suivantes :

let firstName : string = "Bob";
let age : number = 25;
let isStudent : boolean = true;
let marks : number[] = [ 9, 14.5, 18 ];


//interface Vector2D {x : number , y : number};
type Vector2D = {x : number , y : number};
// Ajoutez les annotations de type à la déclaration de la fonction suivante et écrivez son code :
function dotProduct(vector1: Vector2D  , vector2: Vector2D) {
    const resultat : number = ( vector1.x * vector2.x ) + (vector1.y * vector2.y);
    return resultat;
}

console.log("dotProduct ---------------------------------------------------");
console.log(dotProduct({ x : 3, y : 2 }, { x : 4, y : 5 })); // doit afficher 22
        



const rectangle = new Rectangle("Rectangle", 2, 4);
const square = new Square("Carré", 3);
const circle = new Circle("Cercle", 10);

printShape(rectangle); // doit afficher "Rectangle est un polygone. Son aire est 8."
printShape(square);    // doit afficher "Carré est un polygone. Son aire est 9."
printShape(circle);    // doit afficher "Cercle n'est pas un polygone. Son aire est 314.1592653589793"
                