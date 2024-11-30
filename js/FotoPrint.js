// Importing various drawing object classes from the DrawingObjects.js file
import { 
    Rect,        // Class for drawing rectangles
    Picture,     // Class for handling picture objects
    Oval,  
    Ghost, 
    Estrela,     // Class for drawing ovals
    Heart,
    Bear       // Class for drawing heart shapes
    /* TODO: Import the classes for the remaining objects */
} from "./DrawingObjects.js";

/**
 * Represents a drawing application that manages a pool of drawing objects.
 * @class
 */
class FotoPrint {
    /**
     * Creates a new instance of the FotoPrint class.
     * @constructor
     */
    constructor() {
        // Keeps track of the object being moved.
        this.thingInMotion = null;
        // Mouse offset in the x-direction during drag.
        this.offsetx = null;
        // Mouse offset in the y-direction during drag.
        this.offsety = null;
        // Creates a pool to manage drawing objects.
        this.shpinDrawing = new Pool(100);

        this.objPool  = new Pool(25);

        // Default color for drawing objects.
        this.color = '#add8e6';

        this.isSelected = false;

        /*TO DO*/
    }

    /**
     * Initializes the application with various drawing objects.
     */
    init() {
        // Initialize the application with various drawing objects.
        const r = new Rect(10, 25, 50, 50, this.color);
        //this.shpinDrawing.insert(r);
        this.objPool.insert(r);

        const o = new Oval(110, 50, 25, 1, 1, this.color);
        //this.shpinDrawing.insert(o);
        this.objPool.insert(o);


        const h = new Heart(190, 45, 60, this.color);
        //this.shpinDrawing.insert(h);
        this.objPool.insert(h);


        const B = new Bear(300,64, 40, 1, 1, "red"); // px, py, raio, hs, vs, cor
        //this.shpinDrawing.insert(B);
        this.objPool.insert(B);



        const G = new Ghost(420, 64, 32, 1, 1, "blue"); // px, py, raio, hs, vs, cor
        //this.shpinDrawing.insert(G);
        this.objPool.insert(G);

        



        const E = new Estrela(550, 70, 50, 1, 1,"gold"); // px, py, raio, hs, vs, cor
        //this.shpinDrawing.insert(E);
        this.objPool.insert(E);


        // Create a picture (loaded from an image file) and insert it into the drawing pool.
        const p = new Picture(10, 100, 100, 100, 'imgs/allison1.jpg');
        //this.shpinDrawing.insert(p);
    }

    /**
     * Draws all objects in the pool on the canvas.
     * @param {CanvasRenderingContext2D} cnv - The canvas context to draw on.
     */
    drawObj(cnv) {
        // Draw all objects in the pool on the canvas.
        this.shpinDrawing.stuff.forEach(o => o.draw(cnv));
    }


    drawObjCnvObj(cnv) {
        // Draw all objects in the pool on the canvas.
        this.objPool.stuff.forEach(o => o.draw(cnv));
    }

    /**
     * Checks if an object is being dragged based on mouse coordinates.
     * @param {number} mx - The x coordinate of the mouse.
     * @param {number} my - The y coordinate of the mouse.
     * @returns {boolean} - True if an object is being dragged, false otherwise.
     */
    dragObj(mx, my) {
        // Check if an object is being dragged based on mouse coordinates.
        return this.shpinDrawing.stuff.find((o, i, arr) => {
            if(o.mouseOver(mx, my)) {
                this.offsetx = mx - o.posx;
                this.offsety = my - o.posy;
                this.thingInMotion = arr.length - 1;
                arr.splice(i, 1);
                arr.push(o);
                return true;
            }
            return false;
        });
    }

    /**
     * Move the currently dragged object based on mouse coordinates.
     * @param {number} mx - The x-coordinate of the mouse.
     * @param {number} my - The y-coordinate of the mouse.
     */
    moveObj(mx, my) {
        // Move the currently dragged object based on mouse coordinates.
        this.shpinDrawing.stuff[this.thingInMotion].posx = mx - this.offsetx;
        this.shpinDrawing.stuff[this.thingInMotion].posy = my - this.offsety;
    }

    /**
     * Removes the last object from the pool.
     */
    removeObj() {
        // Remove the last object from the pool.
        this.shpinDrawing.remove();
    }

    /**
     * Inserts a cloned object into the pool based on mouse coordinates.
     * @param {number} mx - The x-coordinate of the mouse.
     * @param {number} my - The y-coordinate of the mouse.
     * @returns {boolean} - Returns true if an object was inserted, false otherwise.
     */
    insertObj(mx, my) {
        return this.shpinDrawing.stuff.find((o, i, arr) => {
            if (o.mouseOver(mx, my)) {
                this.shpinDrawing.insert(this.cloneObj(o,20, 20, this.color, false));
                return true;
            }
            return false;
        });
    }

    insertSelectedObj(mx, my) {
        if (this.selectedItem) {
            // Clona o objeto selecionado e mantém sua cor
            const newObj = this.cloneObj(
                this.selectedItem,
                mx - this.selectedItem.posx, // Ajusta a posição
                my - this.selectedItem.posy, // Ajusta a posição
                this.selectedItem.color,     // Usa a cor do objeto selecionado
                false                        // Não altera a seleção
            );
            this.shpinDrawing.insert(newObj);
            return true;
        }
        return false;
    }
    
    

    /**
     * Clones a drawing object based on its type.
     * @param {Object} obj - The object to be cloned.
     * @returns {Object} - The cloned object.
     * @throws {TypeError} - If the object type cannot be cloned.
     */
    // cloneObj(obj) {
    //     let item = {};
    
    //     switch (obj.name) {
    //         case 'R':
    //             item = new Rect(obj.posx + 20, obj.posy + 20, obj.w, obj.h, obj.color);
    //             break;
    //         case 'P':
    //             item = new Picture(obj.posx + 20, obj.posy + 20, obj.w, obj.h, obj.impath);
    //             break;
    //         case 'O':
    //             item = new Oval(obj.posx + 20, obj.posy + 20, obj.r, obj.hor, obj.ver, obj.color);
    //             break;
    //         case 'H':
    //             item = new Heart(obj.posx + 20, obj.posy + 20, obj.drx * 4, obj.color);
    //             break;
    //         case 'B': // Clonagem do Bear
    //             item = new Bear(obj.posx + 20, obj.posy + 20, obj.r, obj.hs, obj.vs, obj.color);
    //             break;
    //         case 'G': // Clonagem do Ghost
    //             item = new Ghost(obj.posx + 20, obj.posy + 20, obj.r, obj.hs, obj.vs, obj.color);
    //             break;
    //         case 'E': // Estrela
    //             item = new Estrela(obj.posx + 20, obj.posy + 20, obj.r, obj.color);
    //             break;
    //         default:
    //             throw new TypeError('Cannot clone this type of object');
    //     }
    //     return item;
    // }

    cloneObj(obj, offsetx, offsety, color, select) {
        let item = {};
    
        if (!select) {
            // Se não for selecionado, use a cor original do objeto
            color = obj.color;
        }
    
        switch (obj.name) {
            case "R":
                item = new Rect(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.w,
                    obj.h,
                    obj.color
                );
                break;
    
            case "P":
                item = new Picture(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.w,
                    obj.h,
                    obj.impath
                );
                break;
    
            case "O":
                item = new Oval(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.r,
                    obj.hor,
                    obj.ver,
                    obj.color
                );
                break;
    
            case "H":
                item = new Heart(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.drx * 4,
                    obj.color
                );
                break;
    
            case "B":
                item = new Bear(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.r,
                    obj.hs,
                    obj.vs,
                    obj.color // Usa a cor original do objeto
                );
                break;
    
            case "G":
                item = new Ghost(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.r,
                    obj.hs,
                    obj.vs,
                    obj.color// Usa a cor original do objeto
                );
                break;
    
            case "E":
                item = new Estrela(
                    obj.posx + offsetx,
                    obj.posy + offsety,
                    obj.r,
                    obj.hs,
                    obj.vs,
                    obj.color // Usa a cor original do objeto
                );
                break;
    
            default:
                throw new TypeError("Cannot clone this type of object");
        }
        return item;
    }
    
    
    

    /* TO DO */
    /**
     * Selects an object from the selection pool based on mouse coordinates.
     * @param {number} mx - The x-coordinate of the mouse.
     * @param {number} my - The y-coordinate of the mouse.
     * @returns {boolean} - True if an object is selected, false otherwise.
     */
    selectObj(mx, my) {
        let endpt = this.objPool.stuff.length - 1;
    
        for (let i = endpt; i >= 0; i--) {
          if (this.objPool.stuff[i].mouseOver(mx, my)) {
            this.selectedItem = this.cloneObj(this.objPool.stuff[i],0,0,this.color,true);
            console.log("true");
            this.isSelected = true;
            return true;
          }
        }
        console.log("false");
        return false;


    }

// deselectObj() {
//     this.selectedItem = null; // Limpa o item selecionado
//     this.isSelected = false;  // Define o estado como "não selecionado"

//     // Atualiza o canvas para remover o highlight
//     const cnv = document.getElementById("canvasObjects");
//     drawCanvasRect(cnv);      // Redesenha o canvas vazio
//     this.drawObjCnvObj(cnv);  // Redesenha os objetos sem destaque
// }


    /* TO DO */
    /**
     * Initializes the selection pool with various drawing objects.
     */
    initObjects() {
       
    }

    /* TO DO */
    /**
     * Draws all objects in the selection pool on the canvas.
     * @param {CanvasRenderingContext2D} cnv_sel - The canvas context to draw the selection pool on.
     */
    drawObjsel(cnv_sel) {

    }

    /* TO DO */
    /**
     * Inserts an image object into the drawing pool based on the provided image path.
     * @param {string} imgpath - The path to the image file.
     */
    insertImage(imgpath) {

    }

    /* TO DO */
    /**
     * Inserts a text object into the drawing pool based on the provided text and canvas dimensions.
     * @param {string} text - The text to be inserted.
     * @param {HTMLCanvasElement} cnv - The canvas element.
     */
    insertText(text, cnv) {

    }


    highlight(cnv) {
        let hilight;
        if (this.selectedItem == null) return null;
        else if (this.selectedItem.name == "P") {
            hilight = new Rect(
                293,
                45,
                this.selectedItem.w + 14,
                this.selectedItem.h + 10,
                "orange",
                true
            );
            hilight.draw(cnv);
        } else {
            console.log("selectedItem errado");
            hilight = this.makeObj(this.selectedItem.posx + 2, this.selectedItem.posy + 2, this.selectedItem.r, this.selectedItem.hs, this.selectedItem.vs, "black"); 
            hilight.draw(cnv);
        }
    }
    
    makeObj(x, y, r, hs, vs, color) {
        let item;

        switch (this.selectedItem.name) {
            case "R":
                item = new Rect(x, y, this.selectedItem.w, this.selectedItem.h, color);
                break;
            case "O":
                item = new Oval(x, y, 25, 1, 1, color);
                break;
            case "H":
                item = new Heart(x, y, this.selectedItem.drx * 4, color);
                break;
            case "B":
                item = new Bear(x, y, r, hs, vs, color);
                break;
            case "G":
                item = new Ghost(x, y, 32, 1, 1, color);
                break;
            case "E":
                item = new Estrela(x, y, 50, 1, 1, color);
                break;
            case "T":
                item = new Text(x, y, this.selectedItem.text, color);
                break;
            default:
                throw new TypeError("Cannot clone this type of object");
        }
        console.log(this.selectedItem.color + "asdsa");
        return item;
    }




    changeColorLastObject(newColor) {
        if (this.shpinDrawing.stuff.length !== 0) {
            // Acessa o último objeto
            const lastObject = this.shpinDrawing.stuff[this.shpinDrawing.stuff.length - 1];
            
            // Atualiza a cor do objeto
            lastObject.color = newColor;
    
            // Confirma a mudança no console
            console.log(`Changed color of the last object to ${newColor}`);
        } else {
            alert('No objects in the pool to change color');
        }
    }
    
    changeLastObjectColor(newColor) {
        console.log("entrou");
        if (this.shpinDrawing.stuff.length > 0) {
            const lastObject = this.shpinDrawing.stuff[this.shpinDrawing.stuff.length - 1];
            lastObject.color = newColor; // Atualiza a cor
            console.log(`Cor do último objeto alterada para: ${newColor}`);
        } else {
            console.log("Nenhum objeto disponível para alterar a cor.");
        }
    }



    changeLastObjectSize(newSize) {
        console.log("Entrou no método de alteração de tamanho");
        if (this.shpinDrawing.stuff.length > 0) {
            const lastObject = this.shpinDrawing.stuff[this.shpinDrawing.stuff.length - 1];
            lastObject.hs = newSize; 
            lastObject.vs = newSize; 
            console.log(`Tamanho do último objeto alterado para: ${newSize}`);
        } else {
            console.log("Nenhum objeto disponível para alterar o tamanho.");
        }
    }
    

}


























/**
 * Represents a pool of drawing objects.
 * @class
 */
class Pool {
    /**
     * Creates a new pool object with a specified maximum size.
     * @constructor
     * @param {number} maxSize - The maximum size of the pool.
     */
    constructor(maxSize) {
        // Maximum size of the pool.
        this.size = maxSize;
        // Array to store drawing objects.
        this.stuff = [];
    }

    /**
     * Inserts an object into the pool if it's not full.
     * @param {Object} obj - The object to be inserted into the pool.
     */
    insert(obj) {
        // Insert an object into the pool if it's not full.
        if (this.stuff.length < this.size) {
            this.stuff.push(obj);
        } else {
            // Display an alert if the pool is full.
            alert('The pool is full: there isn\'t more memory space to include objects');
            /* Consider alternative actions when the pool is full, such as removing the oldest object or expanding the pool size. */
        }
    }

    /**
     * Removes the last object from the pool if it's not empty. Displays an alert if there are no objects to delete.
     */
    remove() {
        // Remove the last object from the pool if it's not empty.
        if (this.stuff.length !== 0) {
            this.stuff.pop();
        } else {
            // Display an alert if there are no objects to delete.
            alert('There are no objects in the pool to delete');
            /* Consider alternative actions when attempting to remove an object from an empty pool, such as ignoring the request or prompting the user for additional input. */
        }
    }


    
}

/**
 * FotoPrint module.
 * @module FotoPrint
 */
export { FotoPrint };