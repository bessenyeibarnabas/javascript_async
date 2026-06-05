class Vendor{
    /**
     * @type {Array}
     */
    #itemList;
    #noItemCallback;
    #itemCallback;

    set noItemCallback(value){
        this.#noItemCallback = value
    }
    set ItemCallback(value){
        this.#itemCallback = value;
    }

    constructor(itemList){
        this.#itemList = itemList;
    }

    sellSomething(){
        if(this.#itemList.length === 0){
            this.#noItemCallback("Nincs eladni való termék");
        }else{
            this.#itemCallback(this.#itemList.pop());
        }
    }

    sellSomethingPromis(){
        return new Promise((resolve, reject) =>{
            setTimeout(() => {
                if(this.#itemList.length === 0){
                    reject("no szolga");
                }else{
                    this.#itemCallback(this.#itemList.pop());
                }
            })
        })
    }
}

class Client{
    #vendor;

    /**
     * 
     * @param {Vendor} vendor 
     */
    constructor(vendor){
        this.#vendor = vendor;
        this.#vendor.noItemCallback = (message) =>{
            console.log("A kliens nem vett semmit mert: " + message);
        }
        this.#vendor.ItemCallback = (item) =>{
            console.log("A kilens vett egy: " + item);
        }
    }

    buyFromSeller(){
        this.#vendor.sellSomething();
    }

    buyFromSellerPromise(){
        this.#vendor.sellSomethingPromis()
        .then((item) => {
            console.log(item);
        }).catch((reason) => {
            console.log(reason);
        }).finally(() =>{
            console.log("vége");
        })
    }
}

const vendor = new Vendor(["alma"]);
const client = new Client(vendor);
//client.buyFromSeller();
client.buyFromSellerPromise();


