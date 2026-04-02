const data = []



export default defineEventHandler(async (event) => {
    if(event.method === 'POST') {
        const body = await readBody(event)
        data.push(body)
        return data
    }
})