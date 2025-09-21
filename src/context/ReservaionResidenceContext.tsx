'use client'
import {createContext, ReactNode, useState} from 'react'

type ReservationResidenceContextPtroviderProps={
    children: ReactNode
}
export type Reservation={
    id:number
    residence:number
    check_in:string
    check_out:string

}
const ReservationResidenceContext = createContext({})
export function ReservationResidenceContextPtrovider({children}:ReservationResidenceContextPtroviderProps){

    return(
        <ReservationResidenceContext.Provider value={{}}>
            {children}
        </ReservationResidenceContext.Provider>
    )
}