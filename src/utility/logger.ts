class logger{


    private static enabled:boolean =  true;
    

    static log(data:any){
        if(logger.enabled){
            console.log(JSON.stringify(data));
        }
    }
    static logData(data:any){
        if(logger.enabled){
            console.log(data);
        }
    }

}

export default logger