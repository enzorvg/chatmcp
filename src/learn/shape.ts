interface Shape {
    readonly name : string;
    readonly isPolygon : boolean;
    getArea() : number

}


class AbstractShape implements Shape {
    name : string;
    isPolygon: boolean;
    constructor(name : string, isPolygon: boolean){
        this.name = name;
        this.isPolygon = isPolygon;
    }
    getArea(): number {
         return 3;
    }
}


export class Rectangle extends AbstractShape {
    width : number;
    height : number;
    constructor(name : string, width : number , height : number){
        super(name,true);
        this.width = width;
        this.height = height;
    }
    getArea(): number {
         return this.width * this.height;
    }
}

export class Square extends Rectangle {
    constructor(name : string,side : number){
        super(name,side,side)
    }
}

export class Circle extends AbstractShape {
    radius : number;
    constructor (name : string, radius : number)
    {
        super(name,false)
        this.radius = radius;
    }

    getArea(): number {
         return Math.pow(this.radius,2)*Math.PI;
    }
    
}


export function printShape(shape: Shape): void {

    const resultat = shape.getArea();
    const isPolygon : string = shape.isPolygon ? " est un polygone" : " n'est pas un polygone"

    console.log(shape.name + isPolygon + `. Son aire est de ${resultat}`)
 
}