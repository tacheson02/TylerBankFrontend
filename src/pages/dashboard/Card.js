import React from 'react'
import {useDispatch, useSelector} from "react-redux";
import {fetchCard} from "../../features/card/cardSlice";

const dispatch = useDispatch()
const status = useSelector(fetchCardStatus)
const enableSpinner = useSelector(enableSpinner)
const userCard = useSelect(fetchCard)

const Card = () => {
  return (
    <div>
      
    </div>
  )
}

export default Card
