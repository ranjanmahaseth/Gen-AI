import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
import rl from "readline/promises"
import {tool, createAgent} from "langchain" 
import * as z from "zod"

dotenv.config()

const event= []
const createEventTool=tool(
    async function({date, title,description}){
        console.log("Creating Event:", {date, title, description})
        event.push({
            date,
            title,
            description
        })
        return "Event created"
    },
    {
        name:"create_event",
        description:"Creates a new event with a date, title and description",
        schema:z.object({
            date:z.string(),
            title:z.string(),
            description:z.string()
        })      
    }
)

const getEventTool=tool(
    async function({}){
        
        
        console.log("Retriving Events:", event)

        return event
    },
    {
        name:"get_events",
        description:"Get all events",
        schema:z.object({})
    }
)


const readline = rl.createInterface({
    input: process.stdin,
    output: process.stdout
})


const model= new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})

const agent=createAgent({
    model,
    tools:[createEventTool, getEventTool],
})

while (true) {
    const userInput = await rl.question("Enter your prompt: ")

    const stream = await agent.stream({
        messages: [{
            role: "user",
            content: userInput
        }]
    }, {
        streamMode: "messages"
    })

    for await (const [chunk, metadata] of stream) {
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n")
}

// const messages= []

// while(true){
//     const userInput= await readline.question("Enter your prompt: ")

//     messages.push({
//         role:"user",
//         content:userInput
//     })
//     const stream=await model.stream(messages)
    
//     let aiMessage=""
//     for await (const chunk of stream){
//         aiMessage += chunk.content
//         process.stdout.write(chunk.content)
//     }
    
//     messages.push({
//         role:"assistant",
//         content:aiMessage
//     })
//     process.stdout.write("\n")
// }
