
/**
 * Generic JSON parser which can store records in the form of HashMap
 */
export default class JsonParse {
    
    private async parser <T> (jsonString : JSON){
        try{
            const jsonValue: T = JSON.parse(JSON.stringify(jsonString));
            return jsonValue;
       }catch{
           return undefined;
       }
    }

    async getJsonMap(jsonString : JSON, dataKey : any){
            const hashMap : Map<string, any> = new Map();

            const jsonObject = JSON.parse(JSON.stringify(jsonString));
            if (jsonObject[dataKey]) {
                hashMap.set(dataKey, jsonObject[dataKey]);
            }
            return hashMap;
    }
}