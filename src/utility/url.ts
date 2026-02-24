class urlFactory{

    uri = ""

    getURI(chain:string){
        if(chain.toLowerCase() == "ethereum"){
            this.uri = "https://rpc.ankr.com/eth";
        }
        else if(chain.toLowerCase() == "bsc"){
            this.uri = "https://data-seed-prebsc-2-s2.binance.org:8545";
        }
        return this.uri;
    }
}


export default urlFactory

