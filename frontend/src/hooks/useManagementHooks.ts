

import { manageInitialState, manageReducer } from "@/reducers/manageReducer"
import { useReducer } from "react"

export const useManagementReducer = ()=>{
    const [state, dispatch] = useReducer(manageReducer, manageInitialState)
    return {state, dispatch}
}