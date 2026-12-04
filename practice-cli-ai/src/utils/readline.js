import { createInterface } from "readline"
import rl from "readline/promises"

const rl=createInterface({
    input:process.stdin,
    output:process.stdout
})

export default rl