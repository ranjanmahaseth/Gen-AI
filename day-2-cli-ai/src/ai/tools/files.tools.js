import {tool} from "langchain"
import * as z from "zod"
import fs from "fs/promises"

// create/update multiple files once (create one if not existed)

export const upsertFilesTool=tool(
    async function({files}){
        await promise.all(files.map(async file =>{
          return await fs.writeFile(file.path,file.content)
        }))
        return "Files created/updated successfully"
    },
    {
        name:"upsertFiles",
        description:"Create/update multiple files at once ( create one if not existed)",
        input:z.object({
            files:z.array(
                z.object({
                    path:z.string().describe("Absolute Path of the file to created/updated"),
                    content:z.string().describe("Content of the file to be created/updated")
                })
            )
        })
    }
)