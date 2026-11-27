import { writable } from "svelte/store" //There's 2 types of stores, writable and readable. Readable is read only

function fridgeMessagesCustomStore() {
    const promt = [
        {message: "Write your message below"}
        ]

    const {subscribe, set, update} = writable()

    return {
        subscribe,
        set,
        update,
        wipe: () => set(promt)
    }
}

export const fridgeMessages = fridgeMessagesCustomStore()

/*
export const fridgeMessages = writable([
    { name: "", message: "Write your message below" }
])
    */