import fs from "fs/promises"
import {CONFIG_DIR, HOME_DIR} from "./constant.js"
import path from "path"
import axios from "axios"

// Return the content of the settings file (create if it does not exists)

export async function getSettingsFile() {
    
    // exsure the config dir exists
    try {
        await fs.access(CONFIG_DIR)
    } catch (error) {
        await fs.mkdir(CONFIG_DIR,{recursive:true})
    }

    const settingsFilePath=path.join(CONFIG_DIR, "settings.json")

    try {
        await fs.access(settingsFilePath)
        const content=await fs.readFile(settingsFilePath, "utf-8")
        return JSON.parse(content)  
    } catch (error) {
        await fs.writeFile(settingsFilePath,JSON.stringify({}))
        return {}
    }
}

// save api key to the setting file

export async function saveApiKey(apiKey){
    const settingsFilePath= path.join(CONFIG_DIR, "settings.json")

    const settingContent =await getSettingsFile()
    await fs.writeFile(settingsFilePath,JSON.stringify({
        ...settingContent,
        apiKey
    }))
}

// get api key from settings file

export async function getApiKey(){
    const settings=await getSettingsFile()
    const apiKey= settings.apiKey || null

    if(!apiKey){
        return {
            error:"Api key not found in settings file"
        }
    }

    try {
        const response = await axios.get("https://api.groq.com/openai/v1/models",{
        headers:{
            "Authorization":`Bearer ${apiKey}`
        }
    })
    return {
        apiKey
    }

    } catch (error) {
        return {
            error:"Invalid API Key"
        }
    }
}
