export default class BeeDispatcher {
    public dispatch(event: string, payload: object): void {
        console.log(`dispatcher ${event} with ${payload}`)
    }
}
