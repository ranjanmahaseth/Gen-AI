import { getSettingsFile, saveApiKey, getApiKey } from "./utils/file.utils.js"
import rl from "./utils/readlines.js"
import initGraph from "./ai/graph/graph.js"
async function main(){
    const settings=await getSettingsFile()
    if(!settings.apiKey){
        const apiKey=await rl.question("please enter your api key : ")
        await saveApiKey(apiKey)
    }

    const response=await getApiKey()

    if(response.error){
        console.error("Invalid Or Expired Api Key")
        
        const apiKey=await rl.question("please enter your api key : ")
        await saveApiKey(apiKey)
        return main()
    }

    const apiKey=response.apiKey

    await initGraph()
    
    rl.close()
}
export default main