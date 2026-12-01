import {ChatGroq} from "@langchain/groq"
import dotenv from "dotenv"
import readline from "readline/promises"
import {tool, createAgent} from "langchain"
import * as z from "zod"
dotenv.config()

const events=[]
const createEventTool=tool(
    async function ({date,title,description}){
        console.log("Creating Event:", {date, title, description})
        events.push({
            date,
            title,
            description
        })
        return "Created event"
    },
    {
        name:"create_event",
        description:"Create a new events with date, title and description",
        schema:z.object({
            date:z.string(),
            title:z.string(),
            description:z.string()
        })  
    }
)

const getEventTool=tool(
    async function (){
        console.log("Retriving Events:", events)
        return events
    },
    {
        name:"get_events",
        description:"Get all events",
        schema:z.object({})
    }
)

const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const agent=createAgent({
    model,
    tools:[createEventTool, getEventTool]
})

while(true){
    const userInput = await rl.question("Enter your Prompt : ")

    const stream=await agent.stream({
        messages:[{
            role:"user",
            content:userInput
        }]
    },{
        streamMode:"messages"
    })

    for await(const [chunk] of stream){
        process.stdout.write(chunk.content)
    }
    process.stdout.write("\n")
}
