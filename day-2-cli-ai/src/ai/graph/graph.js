import {StateGraph, START, END} from "@langchain/langgraph"
import { LLMNode } from "./node.js"
import * as z from "zod"
import rl from "../../utils/readlines.js"
import {HumanMessage} from "langchain"


const stateFormat=z.object({
    
    messages:z.array(z.any())
    
})

const graph= new StateGraph(stateFormat)
.addNode("LLMNode",LLMNode)
.addEdge(START,"LLMNode")
.addEdge("LLMNode",END)
.compile()

export default async function initGraph(){
    
    let messages =[]
    while(true){
        const userInput= await rl.question("[User] : ")

        if(userInput.toLowerCase()==="/bye"){
            break
        }

        messages.push(new HumanMessage(userInput))
        const response= await graph.invoke({
            messages
        })
        messages=response.messages
    }
}